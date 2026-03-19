"use client";

import Link from "next/link";
import type { Student } from "@/types";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tag, Wallet, ArrowRight } from "lucide-react";

interface StudentListItemProps {
  student: Student;
}

export function StudentListItem({ student }: StudentListItemProps) {
  const initials = student.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3.5 shadow-sm transition-all hover:shadow-md">
      {/* Avatar */}
      <Avatar className="h-11 w-11 flex-shrink-0">
        <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
          {initials}
        </AvatarFallback>
      </Avatar>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-card-foreground truncate">{student.name}</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Tag className="h-3 w-3" />
            {student.referralCode}
          </span>
          <span className="flex items-center gap-1 font-medium text-foreground">
            <Wallet className="h-3 w-3 text-primary" />
            ${student.totalSpent.toFixed(2)} spent
          </span>
        </div>
      </div>

      {/* Action */}
      <Link href={`/students/${student.id}`}>
        <Button variant="ghost" size="sm" className="flex-shrink-0 gap-1">
          View
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </Link>
    </article>
  );
}
