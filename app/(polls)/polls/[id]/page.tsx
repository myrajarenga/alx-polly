import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VoteForm } from "@/components/polls/VoteForm";
import { DeleteButton } from "@/components/polls/DeleteButton";

type PageProps = { params: Promise<{ id: string }> };

export default async function PollDetailPage({ params }: PageProps) {
  const { id } = await params;
  if (!id) return notFound();
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { store } = require("@/lib/store");
  const poll = store.get(id);
  if (!poll) return notFound();

  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <div className="mb-3">
        <Link href="/polls" className="text-sm text-muted-foreground hover:underline">← Back to Polls</Link>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{poll.title}</CardTitle>
          <CardAction className="flex gap-2">
            <Button size="sm" variant="outline" asChild>
              <Link href={`/polls/${id}/edit`}>Edit Poll</Link>
            </Button>
            <DeleteButton pollId={id} />
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-4">
          <VoteForm poll={poll} />
          <div className="text-xs text-muted-foreground flex items-center justify-between">
            <span>Created by John Doe</span>
            <span>Created on 10/15/2023</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


