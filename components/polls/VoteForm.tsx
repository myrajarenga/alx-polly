"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { Poll } from "@/lib/types";

export function VoteForm({ poll }: { poll: Poll }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSubmitting(true);
    await fetch(`/api/polls/${poll.id}/vote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ optionId: selected }),
    });
    setSubmitting(false);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Label className="text-sm">Select an option</Label>
      <div className="grid gap-2">
        {poll.options.map((opt) => (
          <label key={opt.id} className="flex items-center gap-2 rounded border p-2 cursor-pointer">
            <input
              type="radio"
              name="option"
              value={opt.id}
              checked={selected === opt.id}
              onChange={() => setSelected(opt.id)}
            />
            <span className="flex-1">{opt.label}</span>
            <span className="text-xs text-muted-foreground">{opt.votes} votes</span>
          </label>
        ))}
      </div>
      <Button type="submit" disabled={!selected || submitting}>{submitting ? "Submitting..." : "Submit Vote"}</Button>
    </form>
  );
}


