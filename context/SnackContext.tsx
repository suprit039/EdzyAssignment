"use client";

import React, { createContext, useContext, useReducer, useCallback } from "react";
import type { Snack } from "@/types";
import { getSnacks } from "@/services/api";

// ─── State & Actions ──────────────────────────────────────────────────────────

interface SnackState {
  snacks: Snack[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  selectedCategory: string;
}

type SnackAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Snack[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "INCREMENT_ORDER_COUNT"; payload: { snackId: string; quantity: number } }
  | { type: "SET_SEARCH"; payload: string }
  | { type: "SET_CATEGORY"; payload: string };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function snackReducer(state: SnackState, action: SnackAction): SnackState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, snacks: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "INCREMENT_ORDER_COUNT":
      return {
        ...state,
        snacks: state.snacks.map((s) =>
          s.id === action.payload.snackId
            ? { ...s, ordersCount: s.ordersCount + action.payload.quantity }
            : s
        ),
      };
    case "SET_SEARCH":
      return { ...state, searchQuery: action.payload };
    case "SET_CATEGORY":
      return { ...state, selectedCategory: action.payload };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface SnackContextValue {
  state: SnackState;
  fetchSnacks: () => Promise<void>;
  incrementOrderCount: (snackId: string, quantity: number) => void;
  setSearch: (q: string) => void;
  setCategory: (cat: string) => void;
}

const SnackContext = createContext<SnackContextValue | undefined>(undefined);

export function SnackProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(snackReducer, {
    snacks: [],
    loading: false,
    error: null,
    searchQuery: "",
    selectedCategory: "All",
  });

  const fetchSnacks = useCallback(async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const data = await getSnacks();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (err) {
      dispatch({ type: "FETCH_ERROR", payload: (err as Error).message });
    }
  }, []);

  const incrementOrderCount = useCallback((snackId: string, quantity: number) => {
    dispatch({ type: "INCREMENT_ORDER_COUNT", payload: { snackId, quantity } });
  }, []);

  const setSearch = useCallback((q: string) => dispatch({ type: "SET_SEARCH", payload: q }), []);
  const setCategory = useCallback((cat: string) => dispatch({ type: "SET_CATEGORY", payload: cat }), []);

  return (
    <SnackContext.Provider value={{ state, fetchSnacks, incrementOrderCount, setSearch, setCategory }}>
      {children}
    </SnackContext.Provider>
  );
}

export function useSnacks() {
  const ctx = useContext(SnackContext);
  if (!ctx) throw new Error("useSnacks must be used within SnackProvider");
  return ctx;
}
