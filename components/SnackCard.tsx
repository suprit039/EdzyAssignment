"use client";

import type { Snack } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, TrendingUp } from "lucide-react";

interface SnackCardProps {
  snack: Snack;
  onOrder: (snack: Snack) => void;
}

export function SnackCard({ snack, onOrder }: SnackCardProps) {
  return (
    <article className="group flex flex-col rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
      {/* Emoji */}
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-muted text-3xl">
        {snack.emoji}
      </div>

      {/* Category badge */}
      <Badge variant="secondary" className="mb-2 w-fit text-xs">
        {snack.category}
      </Badge>

      {/* Name */}
      <h3 className="font-semibold text-card-foreground text-balance leading-tight">{snack.name}</h3>

      {/* Price */}
      <p className="mt-1 text-xl font-bold text-primary">
        ${snack.price.toFixed(2)}
      </p>

      {/* Orders count */}
      <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
        <TrendingUp className="h-3 w-3" />
        <span>{snack.ordersCount} orders</span>
      </div>

      {/* Order button */}
      <Button
        size="sm"
        className="mt-4"
        onClick={() => onOrder(snack)}
      >
        <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
        Order
      </Button>
    </article>
  );
}
