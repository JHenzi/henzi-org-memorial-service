"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ModerationActions({
  submissionId,
  isPublished
}: {
  submissionId: string;
  isPublished: boolean;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function run(action: "approve" | "reject" | "unpublish" | "republish") {
    setError("");

    startTransition(async () => {
      const response = await fetch(`/api/admin/submissions/${submissionId}/${action}`, {
        method: "POST"
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        setError(payload.error || `Unable to ${action} this submission.`);
        return;
      }

      router.refresh();
    });
  }

  return (
    <div className="space-y-4 rounded-[28px] border border-line bg-white/75 p-5">
      <div className="flex flex-wrap gap-3">
        {!isPublished ? (
          <>
            <Button disabled={isPending} onClick={() => run("approve")} type="button">
              {isPending ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
              Approve and publish
            </Button>
            <Button disabled={isPending} onClick={() => run("reject")} type="button" variant="destructive">
              Reject
            </Button>
          </>
        ) : (
          <>
            <Button disabled={isPending} onClick={() => run("unpublish")} type="button" variant="destructive">
              Unpublish
            </Button>
            <Button disabled={isPending} onClick={() => run("republish")} type="button" variant="secondary">
              Republish
            </Button>
          </>
        )}
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}
