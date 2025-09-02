"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function DeleteButton({ pollId }: { pollId: string }) {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={loading}
      onClick={async () => {
        if (!confirm("Delete this poll?")) return;
        setLoading(true);
        await fetch(`/api/polls/${pollId}`, { method: "DELETE" });
        window.location.href = "/polls";
      }}
    >
      {loading ? "Deleting..." : "Delete"}
    </Button>
  );
}


