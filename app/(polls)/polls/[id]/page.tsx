import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type PageProps = {
  params: { id: string };
};

export default function PollDetailPage({ params }: PageProps) {
  const { id } = params;
  if (!id) return notFound();

  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <Card>
        <CardHeader>
          <CardTitle>Poll #{id}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">This is a placeholder poll detail page.</p>
          <div className="flex gap-2">
            <Button variant="default">Vote A</Button>
            <Button variant="secondary">Vote B</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


