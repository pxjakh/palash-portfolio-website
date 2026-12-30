"use client";

import { BookOpen, ExternalLink, LoaderCircle, Maximize2, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { buttonPrimary } from "@/components/ui/button";
import type { ProductPreview } from "@/data/types";
import { BrowserBar } from "./BrowserBar";

const iconButton =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:text-copper-ink";

const labels = {
  app: { start: "Try it here", link: "Open live demo", title: "live demo" },
  video: { start: "Play the video demo", link: "Open live demo", title: "video demo" },
  article: { start: "Read it here", link: "Read the article", title: "full article" },
} as const;

/** How long to wait before suggesting the real site instead. */
const SLOW_AFTER_MS = 10_000;

/**
 * A screenshot in a browser frame. Pressing it loads the real product in place.
 * Nothing is requested from the other site until then. Phones are too narrow to
 * use an app inside a page, so there it opens in a new tab.
 */
export function ProductFrame({
  name,
  url,
  preview,
  sizes,
}: {
  name: string;
  url: string;
  preview: ProductPreview;
  sizes: string;
}) {
  const [state, setState] = useState<"idle" | "loading" | "slow" | "ready">("idle");
  const boxRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const text = labels[preview.embed.kind];
  const isVideo = preview.embed.kind === "video";
  const isArticle = preview.embed.kind === "article";
  const StartIcon = isArticle ? BookOpen : Play;
  const open = state !== "idle";

  useEffect(() => {
    if (state !== "loading") return;
    const timer = setTimeout(() => setState("slow"), SLOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    // The button that had focus is gone, so hand focus to what replaced it.
    if (open) frameRef.current?.focus({ preventScroll: true });
  }, [open]);

  return (
    <div
      ref={boxRef}
      className="flex flex-col overflow-hidden rounded-2xl border border-line bg-bg"
    >
      <BrowserBar url={url}>
        {open && (
          <button
            type="button"
            className={iconButton}
            aria-label={`Show ${name} full screen`}
            onClick={() => void boxRef.current?.requestFullscreen?.().catch(() => {})}
          >
            <Maximize2 aria-hidden className="size-4" />
          </button>
        )}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${name} in a new tab`}
          className={iconButton}
        >
          <ExternalLink aria-hidden className="size-4" />
        </a>
      </BrowserBar>
      <div
        className={`relative w-full grow ${open && !isVideo ? "h-[min(38rem,70vh)]" : "aspect-[16/10]"}`}
      >
        {state !== "ready" && (
          <Image
            src={preview.image}
            alt={preview.alt}
            fill
            sizes={sizes}
            className="object-cover object-top"
          />
        )}
        {open && (
          <iframe
            ref={frameRef}
            src={preview.embed.src}
            title={`${name} ${text.title}`}
            onLoad={() => setState("ready")}
            className={`absolute inset-0 size-full bg-white ${state === "ready" ? "" : "opacity-0"}`}
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads allow-presentation"
          />
        )}
        {!open && (
          <div className={`absolute inset-0 grid justify-items-center bg-black/35 ${isArticle ? "items-end pb-6" : "items-center"}`}>
            <button
              type="button"
              onClick={() => setState("loading")}
              className={`${buttonPrimary} ${isVideo ? "" : "max-md:hidden"}`}
            >
              <StartIcon aria-hidden className="size-4" />
              {text.start}
            </button>
            {!isVideo && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonPrimary} md:hidden`}
              >
                {text.link}
                <ExternalLink aria-hidden className="size-4" />
              </a>
            )}
          </div>
        )}
        <div
          role="status"
          className={
            state === "loading" || state === "slow"
              ? "absolute inset-0 grid place-content-center justify-items-center gap-3 bg-black/65 p-4 text-center text-white"
              : "sr-only"
          }
        >
          {(state === "loading" || state === "slow") && (
            <>
              <LoaderCircle
                aria-hidden
                className="size-7 animate-spin motion-reduce:animate-none"
              />
              <p>{state === "slow" ? `${name} is taking a while to load.` : `Loading ${name}`}</p>
              {state === "slow" && (
                <a href={url} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
                  {text.link}
                  <ExternalLink aria-hidden className="size-4" />
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
