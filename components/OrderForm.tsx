"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSnacks } from "@/context/SnackContext";
import { useStudents } from "@/context/StudentContext";
import { useOrders } from "@/context/OrderContext";
import type { Snack } from "@/types";

const schema = z.object({
  studentId: z.string().min(1, "Please select a student"),
  snackId: z.string().min(1, "Please select a snack"),
  quantity: z.coerce.number().int().min(1).max(5),
});

type FormValues = z.infer<typeof schema>;

interface OrderFormProps {
  preSelectedSnack?: Snack | null;
  preSelectedStudentId?: string;
  onSuccess?: () => void;
}

export function OrderForm({ preSelectedSnack, preSelectedStudentId, onSuccess }: OrderFormProps) {
  const { state: snackState, fetchSnacks, incrementOrderCount } = useSnacks();
  const { state: studentState, fetchStudents, updateStudentSpent } = useStudents();
  const { placeOrder } = useOrders();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      studentId: preSelectedStudentId ?? "",
      snackId: preSelectedSnack?.id ?? "",
      quantity: 1,
    },
  });

  // Ensure data is loaded
  useEffect(() => {
    if (snackState.snacks.length === 0) fetchSnacks();
    if (studentState.students.length === 0) fetchStudents();
  }, []);

  // Set defaults when props arrive
  useEffect(() => {
    if (preSelectedSnack) setValue("snackId", preSelectedSnack.id);
  }, [preSelectedSnack]);

  useEffect(() => {
    if (preSelectedStudentId) setValue("studentId", preSelectedStudentId);
  }, [preSelectedStudentId]);

  const watchedSnackId = watch("snackId");
  const watchedQty = watch("quantity");
  const selectedSnack =
    snackState.snacks.find((s) => s.id === watchedSnackId) ?? preSelectedSnack;
  const total = selectedSnack ? selectedSnack.price * watchedQty : 0;

  async function onSubmit(values: FormValues) {
    try {
      const order = await placeOrder({
        studentId: values.studentId,
        snackId: values.snackId,
        quantity: values.quantity,
      });
      // Optimistic updates to context
      incrementOrderCount(values.snackId, values.quantity);
      updateStudentSpent(values.studentId, order.payableAmount);
      toast.success(`Order placed! Total: $${order.payableAmount.toFixed(2)}`);
      reset();
      onSuccess?.();
    } catch (err) {
      toast.error("Failed to place order. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {/* Snack */}
      {!preSelectedSnack ? (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="snack-select">Snack</Label>
          <Select onValueChange={(v) => setValue("snackId", v)} defaultValue="">
            <SelectTrigger id="snack-select">
              <SelectValue placeholder="Select a snack…" />
            </SelectTrigger>
            <SelectContent>
              {snackState.snacks.map((snack) => (
                <SelectItem key={snack.id} value={snack.id}>
                  {snack.emoji} {snack.name} — ${snack.price.toFixed(2)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.snackId && <p className="text-xs text-destructive">{errors.snackId.message}</p>}
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-muted px-3 py-2.5">
          <span className="text-2xl">{preSelectedSnack.emoji}</span>
          <div>
            <p className="font-medium text-sm text-foreground">{preSelectedSnack.name}</p>
            <p className="text-xs text-muted-foreground">${preSelectedSnack.price.toFixed(2)} each</p>
          </div>
        </div>
      )}

      {/* Student */}
      {!preSelectedStudentId ? (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="student-select">Student</Label>
          <Select onValueChange={(v) => setValue("studentId", v)} defaultValue="">
            <SelectTrigger id="student-select">
              <SelectValue placeholder="Select a student…" />
            </SelectTrigger>
            <SelectContent>
              {studentState.students.map((student) => (
                <SelectItem key={student.id} value={student.id}>
                  {student.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.studentId && <p className="text-xs text-destructive">{errors.studentId.message}</p>}
        </div>
      ) : null}

      {/* Quantity */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="qty-select">Quantity</Label>
        <Select
          onValueChange={(v) => setValue("quantity", parseInt(v))}
          defaultValue="1"
        >
          <SelectTrigger id="qty-select">
            <SelectValue placeholder="Qty" />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5].map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Total preview */}
      {total > 0 && (
        <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-sm">
          <span className="text-muted-foreground">Total</span>
          <span className="font-bold text-foreground">${total.toFixed(2)}</span>
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} className="mt-1">
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Placing order…
          </>
        ) : (
          "Confirm Order"
        )}
      </Button>
    </form>
  );
}
