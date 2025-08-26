import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PollForm } from "@/components/polls/PollForm";

export default function NewPollPage() {
  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <Card>
        <CardHeader>
          <CardTitle>Create a new poll</CardTitle>
          <CardDescription>Define your question and options, then publish.</CardDescription>
        </CardHeader>
        <CardContent>
          <PollForm />
        </CardContent>
      </Card>
    </div>
  );
}


