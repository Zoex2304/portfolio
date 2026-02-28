/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";

// --- YouTube IFrame API types ---
declare global {
  interface Window {
    YT: {
      Player: new (
        element: HTMLElement,
        config: {
          videoId: string;
          width?: string | number;
          height?: string | number;
          playerVars?: Record<string, string | number>;
          events?: {
            onStateChange?: (event: { data: number; target: { seekTo: (s: number, a: boolean) => void; playVideo: () => void } }) => void;
          };
        }
      ) => { destroy: () => void };
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

let ytApiState: "unloaded" | "loading" | "loaded" = "unloaded";
const ytReadyCallbacks: Array<() => void> = [];

function ensureYouTubeAPI(callback: () => void) {
  if (ytApiState === "loaded") { callback(); return; }
  ytReadyCallbacks.push(callback);
  if (ytApiState === "unloaded") {
    ytApiState = "loading";
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = () => {
      ytApiState = "loaded";
      ytReadyCallbacks.forEach((cb) => cb());
      ytReadyCallbacks.length = 0;
    };
  }
}

function parseYouTubeEmbed(url: string): { videoId: string; start: number; end: number } | null {
  const m = url.match(/youtube\.com\/embed\/([^?]+)\?start=(\d+)&end=(\d+)/);
  if (!m) return null;
  return { videoId: m[1], start: parseInt(m[2]), end: parseInt(m[3]) };
}

function YouTubeLoopPlayer({ videoId, start, end }: { videoId: string; start: number; end: number }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    let dead = false;

    ensureYouTubeAPI(() => {
      if (dead || !wrapperRef.current) return;
      const target = document.createElement("div");
      wrapperRef.current.appendChild(target);
      playerRef.current = new window.YT.Player(target, {
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          start,
          end,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          fs: 0,
          disablekb: 1,
          iv_load_policy: 3,
        },
        events: {
          onStateChange: (e) => {
            // state 0 = ENDED — seek back to start and replay
            if (e.data === 0) {
              e.target.seekTo(start, true);
              e.target.playVideo();
            }
          },
        },
      });
    });

    return () => {
      dead = true;
      try { playerRef.current?.destroy(); } catch (_) { /* ignore */ }
      playerRef.current = null;
    };
  }, [videoId, start, end]);

  return (
    <div
      ref={wrapperRef}
      className="w-full h-48 bg-muted overflow-hidden [&_iframe]:w-full [&_iframe]:h-full [&_iframe]:border-0"
    />
  );
}

// --- Static image fallback ---
function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);
  if (!src || imageError) return <div className="w-full h-48 bg-muted" />;
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-48 object-cover"
      onError={() => setImageError(true)}
    />
  );
}

// --- Props ---
interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  const ytVideo = video ? parseYouTubeEmbed(video) : null;

  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 cursor-pointer hover:ring-muted transition-all duration-200",
        className
      )}
    >
      {/* Video / thumbnail area */}
      <div className="relative shrink-0">
        {ytVideo ? (
          <YouTubeLoopPlayer {...ytVideo} />
        ) : (
          <Link href={href || "#"} target="_blank" rel="noopener noreferrer" className="block">
            {video ? (
              <video
                src={video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-48 object-cover"
              />
            ) : image ? (
              <ProjectImage src={image} alt={title} />
            ) : (
              <div className="w-full h-48 bg-muted" />
            )}
          </Link>
        )}

        {/* Link badges overlaid on video */}
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-1 max-w-[90%] justify-end">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1 text-[10px] bg-black/80 text-white hover:bg-black backdrop-blur-sm"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-1">
          <div className="flex flex-col gap-0.5 min-w-0">
            <h3 className="font-semibold text-sm leading-tight truncate">{title}</h3>
            <time className="text-[10px] text-muted-foreground">{dates}</time>
          </div>
          <Link
            href={href || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none shrink-0"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
        <div className="text-[11px] flex-1 leading-relaxed text-muted-foreground line-clamp-3">
          <Markdown
            components={{
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              ),
            }}
          >
            {description}
          </Markdown>
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto pt-1">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[9px] font-medium border border-border h-5 px-1.5"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
