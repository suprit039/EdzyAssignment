"use client";

import { useEffect, useState } from "react";
import { useSnacks } from "@/context/SnackContext";
import { SnackCard } from "@/components/SnackCard";
import { OrderModal } from "@/components/OrderModal";
import { Loader, SkeletonCard } from "@/components/Loader";
import { ErrorMessage } from "@/components/ErrorMessage";
import { EmptyState } from "@/components/EmptyState";
import type { Snack } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Mains", "Sides", "Drinks", "Snacks"];

export default function SnacksPage() {
  const { state, fetchSnacks, setSearch, setCategory } = useSnacks();
  const { snacks, loading, error, searchQuery, selectedCategory } = state;

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSnack, setSelectedSnack] = useState<Snack | null>(null);

  useEffect(() => {
    fetchSnacks();
  }, []);

  function handleOrder(snack: Snack) {
    setSelectedSnack(snack);
    setModalOpen(true);
  }

  // Filter
  const filtered = snacks.filter((s) => {
    const matchCat = selectedCategory === "All" || s.category === selectedCategory;
    const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground text-balance">Snacks Menu</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse available items and place an order.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search snacks…"
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={selectedCategory === cat ? "default" : "outline"}
              onClick={() => setCategory(cat)}
              className="rounded-full"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorMessage message={error} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No snacks found"
          description={
            searchQuery
              ? `No results for "${searchQuery}"`
              : "No items in this category yet."
          }
          action={
            <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setCategory("All"); }}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((snack) => (
            <SnackCard key={snack.id} snack={snack} onOrder={handleOrder} />
          ))}
        </div>
      )}

      {/* Order Modal */}
      <OrderModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedSnack(null); }}
        preSelectedSnack={selectedSnack}
      />
    </main>
  );
}
