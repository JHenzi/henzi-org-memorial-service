"use client";

import { useState, useTransition } from "react";
import { Heart, Link2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MemorialActionsClient({
  slug,
  exportUrl,
  qrImageUrl,
  initialCount
}: {
  slug: string;
  exportUrl?: string;
  qrImageUrl: string;
  initialCount: number;
}) {
  const [count, setCount] = useState(initialCount);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setMessage("Memorial link copied.");
  }

  async function share() {
    if (navigator.share) {
      await navigator.share({
        title: document.title,
        url: window.location.href
      });
      return;
    }

    await copyLink();
  }

  function lightCandle() {
    startTransition(async () => {
      const response = await fetch(`/api/memorials/${slug}/candle`, {
        method: "POST"
      });

      const payload = (await response.json()) as { count?: number; error?: string };
      if (!response.ok) {
        setMessage(payload.error || "We couldn't add a candle right now.");
        return;
      }

      setCount(payload.count ?? count);
      setMessage("A candle was added.");
    });
  }

  return (
    <section className="rounded-[28px] border border-brandBlue/10 bg-[var(--glass-bg)] p-5 shadow-card">
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => void share()} type="button" variant="secondary">
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
        <Button onClick={() => void copyLink()} type="button" variant="secondary">
          <Link2 className="mr-2 h-4 w-4" />
          Copy link
        </Button>
        <Button asChild type="button" variant="secondary">
          <a href={qrImageUrl}>Download QR</a>
        </Button>
        {exportUrl ? (
          <Button asChild type="button" variant="secondary">
            <a href={exportUrl}>Export memorial</a>
          </Button>
        ) : null}
        <Button disabled={isPending} onClick={lightCandle} type="button">
          <Heart className="mr-2 h-4 w-4" />
          Light a candle · {count}
        </Button>
      </div>
      {message ? <p className="mt-3 text-sm text-warmGray">{message}</p> : null}
    </section>
  );
}
