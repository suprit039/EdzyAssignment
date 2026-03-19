"use client";

import React, { createContext, useContext, useReducer, useCallback } from "react";
import type { Order, CreateOrderInput } from "@/types";
import { createOrder, getOrdersByStudent } from "@/services/api";

// ─── State & Actions ──────────────────────────────────────────────────────────

interface OrderState {
  orders: Order[];
  loading: boolean;
  error: string | null;
}

type OrderAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Order[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "ADD_ORDER"; payload: Order };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, orders: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "ADD_ORDER":
      return { ...state, orders: [...state.orders, action.payload] };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface OrderContextValue {
  state: OrderState;
  placeOrder: (input: CreateOrderInput) => Promise<Order>;
  fetchOrdersByStudent: (studentId: string) => Promise<void>;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, {
    orders: [],
    loading: false,
    error: null,
  });

  const placeOrder = useCallback(async (input: CreateOrderInput): Promise<Order> => {
    const order = await createOrder(input);
    dispatch({ type: "ADD_ORDER", payload: order });
    return order;
  }, []);

  const fetchOrdersByStudent = useCallback(async (studentId: string) => {
    dispatch({ type: "FETCH_START" });
    try {
      const data = await getOrdersByStudent(studentId);
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (err) {
      dispatch({ type: "FETCH_ERROR", payload: (err as Error).message });
    }
  }, []);

  return (
    <OrderContext.Provider value={{ state, placeOrder, fetchOrdersByStudent }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrders must be used within OrderProvider");
  return ctx;
}
