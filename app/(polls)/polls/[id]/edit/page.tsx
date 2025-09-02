import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditPollPage({ params }: PageProps) {
  const { id } = await params;
  // guard
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { cookies } = require("next/headers");
  const cookieStore = cookies();
  const userId = cookieStore.get("userId")?.value;
  if (!userId) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { redirect } = require("next/navigation");
    redirect("/login");
  }
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { store } = require("@/lib/store");
  const poll = store.get(id);
  if (!poll) return notFound();

  async function updatePoll(formData: FormData) {
    "use server";
    const title = String(formData.get("title") || "");
    const description = String(formData.get("description") || "");
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/polls/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
  }

  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <Card>
        <CardHeader>
          <CardTitle>Edit Poll</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updatePoll} className="space-y-4">
            <div className="grid gap-2">
              <label htmlFor="title" className="text-sm">Title</label>
              <Input id="title" name="title" defaultValue={poll.title} />
            </div>
            <div className="grid gap-2">
              <label htmlFor="description" className="text-sm">Description</label>
              <Input id="description" name="description" defaultValue={poll.description || ""} />
            </div>
            <Button type="submit" onClick={async (e) => {
              e.preventDefault();
              const form = e.currentTarget.form as HTMLFormElement;
              const data = new FormData(form);
              await fetch(`/api/polls/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: String(data.get("title")||""), description: String(data.get("description")||"") }) });
              window.location.href = `/polls/${id}`;
            }}>Save</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


