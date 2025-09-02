"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/polls", label: "Polls" },
  { href: "/polls/new", label: "New Poll" },
];

export function NavBar() {
  const pathname = usePathname();
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
    fetch("/api/auth/session").then((r) => r.json()).then((j) => setUserId(j.userId ?? null)).catch(() => setUserId(null));
  }, []);

  return (
    <header className="border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-5xl w-full p-3 flex items-center justify-between gap-3">
        <Link href="/" className="font-semibold">alx-polly</Link>
        <nav className="flex items-center gap-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Button key={link.href} asChild variant={isActive ? "default" : "ghost"}>
                <Link href={link.href}>{link.label}</Link>
              </Button>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          {userId ? (
            <>
              <span className="text-sm text-muted-foreground">Signed in</span>
              <Button
                variant="outline"
                onClick={async () => {
                  await fetch("/api/auth/session", { method: "DELETE" });
                  window.location.reload();
                }}
              >Sign out</Button>
            </>
          ) : (
            <>
              <Button asChild variant="outline">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Sign up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

 
