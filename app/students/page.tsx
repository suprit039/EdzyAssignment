"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useStudents } from "@/context/StudentContext";
import { StudentListItem } from "@/components/StudentListItem";
import { SkeletonListItem } from "@/components/Loader";
import { ErrorMessage } from "@/components/ErrorMessage";
import { EmptyState } from "@/components/EmptyState";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, UserPlus } from "lucide-react";

export default function StudentsPage() {
  const { state, fetchStudents } = useStudents();
  const { students, loading, error } = state;
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground text-balance">Students</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {loading ? "Loading…" : `${students.length} registered student${students.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <Link href="/create-student">
          <Button size="sm" className="flex-shrink-0">
            <UserPlus className="mr-1.5 h-4 w-4" />
            New Student
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name…"
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonListItem key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorMessage message={error} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No students found"
          description={query ? `No results for "${query}"` : "Add a student to get started."}
          action={
            !query ? (
              <Link href="/create-student">
                <Button size="sm">
                  <UserPlus className="mr-1.5 h-4 w-4" />
                  Add Student
                </Button>
              </Link>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setQuery("")}>
                Clear search
              </Button>
            )
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((student) => (
            <StudentListItem key={student.id} student={student} />
          ))}
        </div>
      )}
    </main>
  );
}
