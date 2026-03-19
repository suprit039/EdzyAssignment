"use client";

import React, { createContext, useContext, useReducer, useCallback } from "react";
import type { Student, CreateStudentInput } from "@/types";
import { getStudents, getStudentById, createStudent } from "@/services/api";

// ─── State & Actions ──────────────────────────────────────────────────────────

interface StudentState {
  students: Student[];
  currentStudent: Student | null;
  loading: boolean;
  error: string | null;
}

type StudentAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Student[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "FETCH_ONE_START" }
  | { type: "FETCH_ONE_SUCCESS"; payload: Student }
  | { type: "FETCH_ONE_ERROR"; payload: string }
  | { type: "ADD_STUDENT"; payload: Student }
  | { type: "UPDATE_STUDENT_SPENT"; payload: { studentId: string; amount: number } };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function studentReducer(state: StudentState, action: StudentAction): StudentState {
  switch (action.type) {
    case "FETCH_START":
    case "FETCH_ONE_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, students: action.payload };
    case "FETCH_ERROR":
    case "FETCH_ONE_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "FETCH_ONE_SUCCESS":
      return { ...state, loading: false, currentStudent: action.payload };
    case "ADD_STUDENT":
      return { ...state, students: [...state.students, action.payload] };
    case "UPDATE_STUDENT_SPENT":
      return {
        ...state,
        students: state.students.map((s) =>
          s.id === action.payload.studentId
            ? { ...s, totalSpent: parseFloat((s.totalSpent + action.payload.amount).toFixed(2)) }
            : s
        ),
        currentStudent:
          state.currentStudent?.id === action.payload.studentId
            ? {
                ...state.currentStudent,
                totalSpent: parseFloat((state.currentStudent.totalSpent + action.payload.amount).toFixed(2)),
              }
            : state.currentStudent,
      };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface StudentContextValue {
  state: StudentState;
  fetchStudents: () => Promise<void>;
  fetchStudentById: (id: string) => Promise<void>;
  addStudent: (input: CreateStudentInput) => Promise<Student>;
  updateStudentSpent: (studentId: string, amount: number) => void;
}

const StudentContext = createContext<StudentContextValue | undefined>(undefined);

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(studentReducer, {
    students: [],
    currentStudent: null,
    loading: false,
    error: null,
  });

  const fetchStudents = useCallback(async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const data = await getStudents();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (err) {
      dispatch({ type: "FETCH_ERROR", payload: (err as Error).message });
    }
  }, []);

  const fetchStudentById = useCallback(async (id: string) => {
    dispatch({ type: "FETCH_ONE_START" });
    try {
      const data = await getStudentById(id);
      dispatch({ type: "FETCH_ONE_SUCCESS", payload: data });
    } catch (err) {
      dispatch({ type: "FETCH_ONE_ERROR", payload: (err as Error).message });
    }
  }, []);

  const addStudent = useCallback(async (input: CreateStudentInput): Promise<Student> => {
    const student = await createStudent(input);
    dispatch({ type: "ADD_STUDENT", payload: student });
    return student;
  }, []);

  const updateStudentSpent = useCallback((studentId: string, amount: number) => {
    dispatch({ type: "UPDATE_STUDENT_SPENT", payload: { studentId, amount } });
  }, []);

  return (
    <StudentContext.Provider value={{ state, fetchStudents, fetchStudentById, addStudent, updateStudentSpent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudents must be used within StudentProvider");
  return ctx;
}
