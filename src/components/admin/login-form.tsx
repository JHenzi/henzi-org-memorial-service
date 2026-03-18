"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { AppBrand } from "@/components/app-brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="space-y-5 rounded-[32px] border border-brandBlue/10 bg-[var(--glass-bg)] p-8 shadow-card"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setError("");

        startTransition(async () => {
          const response = await fetch("/api/admin/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              email: form.get("email"),
              password: form.get("password")
            })
          });

          if (!response.ok) {
            const payload = (await response.json()) as { error?: string };
            setError(payload.error || "Unable to sign in.");
            return;
          }

          router.push("/admin/submissions");
          router.refresh();
        });
      }}
    >
      <div>
        <AppBrand compact subtitle="Private access for the memorial moderation team." />
        <p className="text-sm uppercase tracking-[0.3em] text-warmGray">Admin sign in</p>
        <h1 className="mt-2 font-display text-4xl text-brandBlue">Review submissions</h1>
        <p className="mt-3 text-sm text-warmGray">
          Admin access is limited to the memorial moderation team.
        </p>
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" required />
      </div>
      {error ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
      <Button className="w-full" disabled={isPending} type="submit">
        {isPending ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
        Sign in
      </Button>
    </form>
  );
}
