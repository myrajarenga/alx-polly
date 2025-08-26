import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Poll = {
  id: string;
  title: string;
  description?: string;
};

export function PollCard({ poll }: { poll: Poll }) {
  return (
    <Link href={`/polls/${poll.id}`} className="block">
      <Card className="hover:bg-muted/30 transition-colors">
        <CardHeader>
          <CardTitle className="text-base">{poll.title}</CardTitle>
          {poll.description ? (
            <CardDescription>{poll.description}</CardDescription>
          ) : null}
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">View details and vote</p>
        </CardContent>
      </Card>
    </Link>
  );
}


