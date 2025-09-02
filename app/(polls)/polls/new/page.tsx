import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PollForm } from "@/components/polls/PollForm";

export default function NewPollPage() {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { cookies } = require("next/headers");
  // server guard
  // @ts-expect-error next server fn
  const cookieStore = cookies();
  const userId = cookieStore.get("userId")?.value;
  if (!userId) {
    // @ts-expect-error redirect available in RSC
    const { redirect } = require("next/navigation");
    redirect("/login");
  }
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


