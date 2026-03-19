"use client";

import { ThemeProvider } from "next-themes";
import { SnackProvider } from "./SnackContext";
import { StudentProvider } from "./StudentContext";
import { OrderProvider } from "./OrderContext";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SnackProvider>
        <StudentProvider>
          <OrderProvider>
            {children}
            <Toaster position="top-right" richColors />
          </OrderProvider>
        </StudentProvider>
      </SnackProvider>
    </ThemeProvider>
  );
}
