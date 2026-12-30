import type { ReactNode } from "react";

/** "https://example.com/app/" becomes "example.com/app". */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function BrowserBar({ url, children }: { url: string; children?: ReactNode }) {
  return (
    <div className="flex min-h-9 items-center gap-3 border-b border-line bg-raised px-3">
      <span aria-hidden className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-copper" />
        <span className="size-2.5 rounded-full bg-teal" />
        <span className="size-2.5 rounded-full border border-line" />
      </span>
      <span className="min-w-0 flex-1 truncate text-sm text-muted">{displayUrl(url)}</span>
      {children}
    </div>
  );
}
