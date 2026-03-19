"use client";

import { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { OrderForm } from "@/components/OrderForm";
import type { Snack } from "@/types";

interface OrderModalProps {
  open: boolean;
  onClose: () => void;
  preSelectedSnack?: Snack | null;
  preSelectedStudentId?: string;
}

export function OrderModal({ open, onClose, preSelectedSnack, preSelectedStudentId }: OrderModalProps) {
  // Close on ESC is handled by Radix Dialog
  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Place an Order</DialogTitle>
          <DialogDescription>
            {preSelectedSnack
              ? `Order "${preSelectedSnack.name}" for a student.`
              : "Select a snack and student to place an order."}
          </DialogDescription>
        </DialogHeader>
        <OrderForm
          preSelectedSnack={preSelectedSnack}
          preSelectedStudentId={preSelectedStudentId}
          onSuccess={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}
