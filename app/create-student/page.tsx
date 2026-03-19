"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, UserPlus, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStudents } from "@/context/StudentContext";

const schema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be under 60 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name may only contain letters, spaces, hyphens, or apostrophes"),
});

type FormValues = z.infer<typeof schema>;

export default function CreateStudentPage() {
  const router = useRouter();
  const { addStudent } = useStudents();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "" },
  });

  const nameVal = watch("name");
  const previewCode = nameVal.length >= 2
    ? `${nameVal.slice(0, 3).toUpperCase().padEnd(3, "X")}-XXXX`
    : "";

  async function onSubmit(values: FormValues) {
    try {
      const student = await addStudent({ name: values.name });
      toast.success(`Student "${student.name}" created! Code: ${student.referralCode}`);
      reset();
      router.push(`/students/${student.id}`);
    } catch {
      toast.error("Failed to create student. Please try again.");
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-8 sm:px-6">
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

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Register New Student</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A unique referral code will be auto-generated.
        </p>
      </div>

      {/* Form card */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="flex flex-col gap-5">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Full Name <span className="text-destructive">*</span></Label>
            <Input
              id="name"
              placeholder="e.g. Alice Johnson"
              autoComplete="name"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Referral code preview */}
          {previewCode && (
            <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2.5 text-sm">
              <span className="text-muted-foreground">Referral code preview</span>
              <span className="font-mono font-semibold text-foreground tracking-wider">
                {previewCode}
              </span>
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="mt-1">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating…
              </>
            ) : (
              <>
                <UserPlus className="mr-2 h-4 w-4" />
                Create Student
              </>
            )}
          </Button>
        </div>
      </form>
    </main>
  );
}
