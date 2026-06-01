"use client";
import { useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { projectData } from "./projectData";
import { ProjectCard } from "./ProjectCard";

export function Work() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleScroll = useCallback(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const el = scrollRef.current;
      if (!el) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      // children are [spacer, card0, ..., cardN, spacer] — skip first and last
      let closest = 0;
      let minDist = Infinity;
      Array.from(el.children).slice(1, -1).forEach((child, i) => {
        const c = child as HTMLElement;
        const cardCenter = c.offsetLeft + c.offsetWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActiveIndex(closest);
    }, 40);
  }, []);

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    // offset by 1 to skip the leading spacer
    const card = el.children[index + 1] as HTMLElement;
    card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section id="work" className="py-24 overflow-hidden">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-6xl px-6 mb-14"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-3">
          Our work
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95]">
          Recent projects
        </h2>
        <p className="mt-4 max-w-lg text-neutral-400 text-base leading-relaxed">
          A selection of what we&apos;ve built — web apps, brand identities, and
          conversion-focused sites.
        </p>
      </motion.div>

      {/* Carousel */}
      <div className="relative">
        {/* Edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-neutral-950 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-neutral-950 to-transparent z-10" />

        {/* Nav arrows */}
        <button
          onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
          disabled={activeIndex === 0}
          aria-label="Previous project"
          className="absolute left-4 top-[45%] -translate-y-1/2 z-20 grid h-11 w-11 place-items-center rounded-full bg-neutral-800 border border-neutral-700 shadow-lg text-neutral-300 hover:bg-neutral-700 disabled:opacity-25 transition-all duration-200"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => scrollToIndex(Math.min(projectData.length - 1, activeIndex + 1))}
          disabled={activeIndex === projectData.length - 1}
          aria-label="Next project"
          className="absolute right-4 top-[45%] -translate-y-1/2 z-20 grid h-11 w-11 place-items-center rounded-full bg-neutral-800 border border-neutral-700 shadow-lg text-neutral-300 hover:bg-neutral-700 disabled:opacity-25 transition-all duration-200"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Scroll track */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8 pt-2"
        >
          <div className="shrink-0 w-[7.5vw] md:w-[21vw]" aria-hidden="true" />
          {projectData.map((p, i) => (
            <motion.div
              key={p.title}
              animate={{
                opacity: i === activeIndex ? 1 : 0.45,
                scale: i === activeIndex ? 1 : 0.96,
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="snap-center shrink-0 w-[85vw] md:w-[58vw] max-w-[680px]"
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
          <div className="shrink-0 w-[7.5vw] md:w-[21vw]" aria-hidden="true" />
        </div>
      </div>

      {/* Dot indicators */}
      <div className="mt-4 flex justify-center gap-2">
        {projectData.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to project ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex
                ? "w-8 bg-white"
                : "w-1.5 bg-neutral-700 hover:bg-neutral-500"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
