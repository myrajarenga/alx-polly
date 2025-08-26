import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PollCard } from "@/components/polls/PollCard";

export default function PollsListPage() {
  const samplePolls = [
    { id: "1", title: "Favorite frontend framework?", description: "React, Vue, Svelte, or Angular?" },
    { id: "2", title: "Tabs or spaces?", description: "Choose wisely." },
  ];

  return (
    <div className="mx-auto w-full max-w-3xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Polls</h1>
        <Button asChild>
          <Link href="/polls/new">New Poll</Link>
        </Button>
      </div>
      <div className="grid gap-4">
        {samplePolls.map((poll) => (
          <PollCard key={poll.id} poll={poll} />
        ))}
      </div>
    </div>
  );
}


