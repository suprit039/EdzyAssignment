"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStudents } from "@/context/StudentContext";
import { useOrders } from "@/context/OrderContext";
import { Loader } from "@/components/Loader";
import { ErrorMessage } from "@/components/ErrorMessage";
import { EmptyState } from "@/components/EmptyState";
import { OrderModal } from "@/components/OrderModal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft, Tag, Wallet, ShoppingBag, Plus } from "lucide-react";

export default function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { state: studentState, fetchStudentById } = useStudents();
  const { state: orderState, fetchOrdersByStudent } = useOrders();
  const [modalOpen, setModalOpen] = useState(false);

  const { currentStudent: student, loading: studentLoading, error: studentError } = studentState;
  const { orders, loading: ordersLoading } = orderState;

  useEffect(() => {
    if (id) {
      fetchStudentById(id);
      fetchOrdersByStudent(id);
    }
  }, [id]);

  const studentOrders = orders.filter((o) => o.studentId === id);

  if (studentLoading) return <Loader />;
  if (studentError) return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <ErrorMessage message={studentError} />
    </main>
  );
  if (!student) return null;

  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Back */}
      <Button
        variant="ghost"
        size="sm"
        className="mb-6 -ml-1 gap-1.5 text-muted-foreground"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {/* Profile card */}
      <div className="mb-8 flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center">
        <Avatar className="h-16 w-16">
          <AvatarFallback className="bg-primary/10 text-primary font-bold text-xl">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-foreground text-balance">{student.name}</h1>

          <div className="mt-2 flex flex-wrap gap-3">
            <span className="flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground">
              <Tag className="h-3 w-3" />
              {student.referralCode}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-border bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Wallet className="h-3 w-3" />
              ${student.totalSpent.toFixed(2)} total spent
            </span>
          </div>
        </div>

        <Button onClick={() => setModalOpen(true)} className="flex-shrink-0">
          <Plus className="mr-1.5 h-4 w-4" />
          Place Order
        </Button>
      </div>

      {/* Order history */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Order History
          <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
            {studentOrders.length}
          </span>
        </h2>

        {ordersLoading ? (
          <Loader text="Loading orders…" />
        ) : studentOrders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="This student has not placed any orders."
            action={
              <Button size="sm" onClick={() => setModalOpen(true)}>
                <ShoppingBag className="mr-1.5 h-4 w-4" />
                Place First Order
              </Button>
            }
          />
        ) : (
          <div className="rounded-xl border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Snack</TableHead>
                  <TableHead className="text-center">Qty</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="hidden sm:table-cell text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentOrders
                  .slice()
                  .reverse()
                  .map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.snackName}</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="secondary">{order.quantity}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold text-primary">
                        ${order.payableAmount.toFixed(2)}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-right text-xs text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Order Modal */}
      <OrderModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        preSelectedStudentId={id}
      />
    </main>
  );
}
