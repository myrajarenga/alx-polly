import type { Poll } from "@/lib/types";

// Naive in-memory store. Replace with DB later.
const polls: Poll[] = [
  {
    id: "1",
    title: "Favorite Programming Language",
    description: "What programming language do you prefer to use?",
    options: [
      { id: "js", label: "JavaScript", votes: 0 },
      { id: "py", label: "Python", votes: 0 },
      { id: "java", label: "Java", votes: 0 },
      { id: "cs", label: "C#", votes: 0 },
      { id: "go", label: "Go", votes: 0 },
    ],
  },
];

export const store = {
  list(): Poll[] {
    return polls;
  },
  get(id: string): Poll | undefined {
    return polls.find((p) => p.id === id);
  },
  create(input: { title: string; description?: string; options: string[] }): Poll {
    const created: Poll = {
      id: String(polls.length + 1),
      title: input.title,
      description: input.description,
      options: input.options.map((label, idx) => ({ id: String(idx + 1), label, votes: 0 })),
    };
    polls.push(created);
    return created;
  },
  update(id: string, input: { title?: string; description?: string; options?: string[] }): Poll | undefined {
    const poll = polls.find((p) => p.id === id);
    if (!poll) return undefined;
    if (typeof input.title === "string") poll.title = input.title;
    if (typeof input.description === "string") poll.description = input.description;
    if (Array.isArray(input.options)) {
      poll.options = input.options.map((label, idx) => ({ id: String(idx + 1), label, votes: 0 }));
    }
    return poll;
  },
  delete(id: string): boolean {
    const idx = polls.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    polls.splice(idx, 1);
    return true;
  },
  vote(pollId: string, optionId: string): Poll | undefined {
    const poll = polls.find((p) => p.id === pollId);
    if (!poll) return undefined;
    const option = poll.options.find((o) => o.id === optionId);
    if (!option) return undefined;
    option.votes += 1;
    return poll;
  },
};


