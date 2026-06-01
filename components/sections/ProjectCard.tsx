"use client";
import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import type { Project } from "./projectData";

function BrowserFrame({
  src, alt, url, onLoad,
}: {
  src: string; alt: string; url: string;
  onLoad: (e: React.SyntheticEvent<HTMLImageElement>) => void;
}) {
  const displayUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="w-full rounded-xl overflow-hidden border border-neutral-700 shadow-2xl">
      <div className="bg-neutral-900 border-b border-neutral-700 px-4 py-2.5 flex items-center gap-3">
        <div className="flex gap-1.5 shrink-0">
          <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="bg-neutral-800 rounded border border-neutral-700 px-2.5 py-[3px] text-[11px] text-neutral-500 truncate">
            {displayUrl}
          </div>
        </div>
      </div>
      <Image src={src} alt={alt} width={1200} height={800} className="w-full h-auto" onLoad={onLoad} />
    </div>
  );
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mobileImages, setMobileImages] = useState<Set<string>>(
    () => new Set(project.mobileImages ?? [])
  );
  const slideRef = useRef<HTMLDivElement>(null);

  const handleLoad = (src: string) => (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalHeight > naturalWidth) {
      setMobileImages((prev) => new Set(prev).add(src));
    }
  };

  const handleSlideScroll = useCallback(() => {
    const el = slideRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    setCurrentIndex(i);
  }, []);

  const scrollToSlide = (index: number) => {
    const el = slideRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    scrollToSlide(Math.max(0, currentIndex - 1));
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    scrollToSlide(Math.min(project.images.length - 1, currentIndex + 1));
  };

  return (
    <div className="rounded-3xl overflow-hidden bg-neutral-900 shadow-xl">
      {/* Swipeable image strip */}
      <div className="relative bg-neutral-800 group">
        <div
          ref={slideRef}
          onScroll={handleSlideScroll}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
        >
          {project.images.map((src, i) => (
            <div key={src} className="snap-center shrink-0 w-full p-5">
              {mobileImages.has(src) ? (
                <div className="flex justify-center py-4">
                  <Image
                    src={src}
                    alt={`${project.title} — screenshot ${i + 1}`}
                    width={400}
                    height={800}
                    className="w-[35%] h-auto rounded-xl shadow-2xl"
                    onLoad={handleLoad(src)}
                  />
                </div>
              ) : (
                <BrowserFrame
                  src={src}
                  alt={`${project.title} — screenshot ${i + 1}`}
                  url={project.url}
                  onLoad={handleLoad(src)}
                />
              )}
            </div>
          ))}
        </div>

        {/* Arrow buttons — desktop hover only */}
        {project.images.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-neutral-700/90 text-neutral-200 opacity-0 shadow-md transition-opacity group-hover:opacity-100 hover:bg-neutral-700"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-neutral-700/90 text-neutral-200 opacity-0 shadow-md transition-opacity group-hover:opacity-100 hover:bg-neutral-700"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {/* Dot indicators */}
      {project.images.length > 1 && (
        <div className="flex justify-center gap-1.5 py-3 bg-neutral-800">
          {project.images.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToSlide(i)}
              aria-label={`Go to image ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? "w-5 bg-white"
                  : "w-1.5 bg-neutral-600/70 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>
      )}

      {/* Text content */}
      <div className="p-7">
        <span className="inline-flex rounded-full border border-neutral-700 bg-neutral-800 px-3 py-1 text-xs font-medium text-neutral-400">
          {project.tag}
        </span>
        <h3 className="mt-3 text-xl font-bold tracking-tight text-white leading-snug">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
          {project.desc}
        </p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          Visit site <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
