import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function AppBrand({
  subtitle,
  compact = false,
  className
}: {
  subtitle?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      className={cn("inline-flex items-center gap-4 text-stone-800", compact && "gap-3", className)}
      href="/"
    >
      <Image
        alt="Memorial Service"
        className="h-auto"
        height={compact ? 56 : 78}
        priority
        src="/MemorialLogo.png"
        width={compact ? 80 : 112}
      />
      <span className="min-w-0">
        <span className={cn("block font-display leading-none", compact ? "text-2xl" : "text-3xl")}>
          Memorial Service
        </span>
        {subtitle ? (
          <span className="mt-2 block text-sm leading-6 text-stone-500">{subtitle}</span>
        ) : null}
      </span>
    </Link>
  );
}
