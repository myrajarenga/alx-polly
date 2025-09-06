import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AuthForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md p-4">
      <Card>
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Access your account to create and vote on polls.</CardDescription>
        </CardHeader>
        <CardContent>
          <AuthForm mode="login" />
          <p className="mt-4 text-sm text-muted-foreground">
            Don&apos;t have an account? {""}
            <Link className="underline" href="/register">Sign up</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}


