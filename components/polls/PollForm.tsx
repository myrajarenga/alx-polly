"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function PollForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [options, setOptions] = useState<string[]>(["", ""]);

  const updateOption = (index: number, value: string) => {
    setOptions((prev) => prev.map((opt, i) => (i === index ? value : opt)));
  };

  const addOption = () => setOptions((prev) => [...prev, ""]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { title, description, options: options.filter(Boolean) };
    const res = await fetch("/api/polls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      window.location.href = "/polls";
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Tabs defaultValue="info">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="info">Basic Info</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="info" className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Poll Title</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter a question or title" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide more context about your poll" />
          </div>
          <div className="space-y-2">
            <Label>Poll Options</Label>
            <div className="space-y-2">
              {options.map((opt, i) => (
                <Input key={i} value={opt} onChange={(e) => updateOption(i, e.target.value)} placeholder={`Option ${i + 1}`} />
              ))}
            </div>
            <Button type="button" variant="secondary" onClick={addOption}>Add Option</Button>
          </div>
        </TabsContent>
        <TabsContent value="settings" className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <input id="multi" type="checkbox" className="size-4" />
            <Label htmlFor="multi">Allow users to select multiple options</Label>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <input id="auth" type="checkbox" defaultChecked className="size-4" />
            <Label htmlFor="auth">Require users to be logged in to vote</Label>
          </div>
          <div className="grid gap-2">
            <Label>Poll End Date (Optional)</Label>
            <Input type="datetime-local" />
          </div>
        </TabsContent>
      </Tabs>
      <div className="flex justify-end">
        <Button type="submit">Create Poll</Button>
      </div>
    </form>
  );
}


