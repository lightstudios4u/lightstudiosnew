"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Code2,
  Layers,
  Monitor,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/**
 * Slick project demo page
 * - Project selector
 * - Screenshot gallery (placeholder blocks you can swap with <Image />)
 * - Per-screenshot descriptions
 * - Tech stack chips + “what we did” bullets
 *
 * NOTE: If you want to use next/image, swap the placeholder <div> with <Image ... />
 */

type Screenshot = {
  id: string;
  title: string;
  description: string;
  alt: string;
  // Put a URL here when you have real screenshots:
  src?: string;
};

type Project = {
  id: string;
  name: string;
  category: string;
  short: string;
  highlights: string[];
  technologies: {
    label: string;
    group: "Frontend" | "Backend" | "Infra" | "Security" | "Design";
  }[];
  screenshots: Screenshot[];
};

const PROJECTS: Project[] = [
  {
    id: "skylight-safetynet",
    name: "Skylight Safety Net",
    category: "Web App",
    short:
      "A clean, reliable web app for field workflows — scanning, tracking, and status updates.",
    highlights: [
      "Mobile-first UI for crews in the field",
      "Predictable state + offline-friendly patterns",
      "Clear error handling and “no surprises” flows",
      "Tight component system for speed + consistency",
    ],
    technologies: [
      { label: "Next.js (App Router)", group: "Frontend" },
      { label: "React", group: "Frontend" },
      { label: "TypeScript", group: "Frontend" },
      { label: "Tailwind CSS", group: "Design" },
      { label: "Zustand", group: "Frontend" },
      { label: "API Routes", group: "Backend" },
      { label: "Auth (Bearer / Session)", group: "Security" },
      { label: "Vercel", group: "Infra" },
    ],
    screenshots: [
      {
        id: "ss-1",
        title: "Project Selector",
        description:
          "Quick entry point for crews — choose location, confirm worker, and start the session.",
        alt: "Project selector screen",
      },
      {
        id: "ss-2",
        title: "Scan + Status",
        description:
          "Fast scanning flow with status card and immediate action panel — designed for one-handed use.",
        alt: "Scan and status screen",
      },
      {
        id: "ss-3",
        title: "Details + Audit Trail",
        description:
          "More details modal to reduce clutter while still surfacing critical info and history on demand.",
        alt: "Details modal screen",
      },
    ],
  },
  {
    id: "light-studios-site",
    name: "Light Studios Marketing Site",
    category: "Brand + Web",
    short:
      "A modern studio site built for clarity, credibility, and conversions — without the fluff.",
    highlights: [
      "Hero messaging and CTA architecture",
      "Responsive layout + accessible components",
      "Fast load + clean typography system",
      "Easy-to-edit sections for future growth",
    ],
    technologies: [
      { label: "Next.js", group: "Frontend" },
      { label: "Tailwind CSS", group: "Design" },
      { label: "shadcn/ui", group: "Design" },
      { label: "Framer Motion", group: "Frontend" },
      { label: "Vercel", group: "Infra" },
    ],
    screenshots: [
      {
        id: "ss-a",
        title: "Landing Hero",
        description:
          "Focused headline + proof points that speak to small-business pain without sounding salesy.",
        alt: "Landing hero screenshot",
      },
      {
        id: "ss-b",
        title: "Services Grid",
        description:
          "Small set of services with clear outcomes — avoids overwhelming the visitor.",
        alt: "Services grid screenshot",
      },
      {
        id: "ss-c",
        title: "Contact CTA",
        description:
          "Simple contact form and frictionless CTA to get leads moving quickly.",
        alt: "Contact CTA screenshot",
      },
    ],
  },
];

function groupTech(project: Project) {
  const groups: Record<string, string[]> = {};
  for (const t of project.technologies) {
    groups[t.group] ??= [];
    groups[t.group].push(t.label);
  }
  return groups;
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border bg-white px-3 py-1 text-xs text-neutral-700 shadow-sm">
      {children}
    </span>
  );
}

function TechChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border bg-white px-3 py-1 text-xs text-neutral-700">
      <Code2 className="mr-1.5 h-3.5 w-3.5 text-emerald-600" />
      {label}
    </span>
  );
}

function ScreenshotTile({
  shot,
  active,
  onClick,
}: {
  shot: Screenshot;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "group w-full text-left",
        "rounded-2xl border bg-white p-4 shadow-sm transition",
        active ? "ring-2 ring-emerald-200" : "hover:shadow-md",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">{shot.title}</div>
          <div className="mt-1 text-sm text-neutral-600">
            {shot.description}
          </div>
        </div>
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
          <Monitor className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border bg-gradient-to-br from-neutral-50 to-emerald-50">
        {/* Replace this block with a real <Image /> when you have screenshot URLs */}
        <div className="relative h-36 w-full">
          <div className="absolute inset-0 opacity-70" />
          <div className="absolute left-3 top-3 rounded-lg border bg-white/80 px-2 py-1 text-[11px] text-neutral-600 backdrop-blur">
            Screenshot placeholder
          </div>
          <div className="absolute bottom-3 left-3 text-xs text-neutral-600">
            {shot.alt}
          </div>
        </div>
      </div>
    </button>
  );
}

export default function ProjectDemoPage() {
  const [projectId, setProjectId] = useState(PROJECTS[0].id);
  const project = useMemo(
    () => PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0],
    [projectId]
  );

  const [activeShotId, setActiveShotId] = useState(project.screenshots[0].id);

  // When project changes, reset active screenshot to first
  React.useEffect(() => {
    setActiveShotId(project.screenshots[0].id);
  }, [project.id]);

  const activeShot =
    project.screenshots.find((s) => s.id === activeShotId) ??
    project.screenshots[0];
  const techGroups = useMemo(() => groupTech(project), [project]);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl border bg-white shadow-sm">
              <Sparkles className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">
                Light Studios
              </div>
              <div className="text-xs text-neutral-500">Project demos</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <Link href="/" className="flex items-center gap-2">
                Back to site <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Top section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />
          <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-sky-200/35 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Badge>
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-600" />
                Select a project demo
              </Badge>

              <motion.h1
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl"
              >
                See the work — screens, decisions, and stack.
              </motion.h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
                Pick a project to view curated screenshots with context, what we
                built, and the technologies used. Clean, practical, and easy to
                scan.
              </p>
            </div>

            {/* Project selector */}
            <div className="w-full max-w-md">
              <label className="text-xs font-medium text-neutral-600">
                Project
              </label>
              <div className="mt-2 rounded-2xl border bg-white p-2 shadow-sm">
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                >
                  {PROJECTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-6 md:grid-cols-12">
          {/* Left: project overview */}
          <div className="md:col-span-5">
            <Card className="rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex rounded-full border bg-white px-3 py-1 text-xs text-neutral-600">
                      {project.category}
                    </div>
                    <h2 className="mt-3 text-xl font-semibold">
                      {project.name}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600">
                      {project.short}
                    </p>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Layers className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  {project.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2 text-sm text-neutral-700"
                    >
                      <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border bg-neutral-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    What this page is for
                  </div>
                  <p className="mt-2 text-sm text-neutral-600">
                    A demo should be fast to understand: show the interface,
                    explain the problem it solves, and prove you can ship.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Tech stack */}
            <Card className="mt-6 rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">
                      Technologies used
                    </div>
                    <div className="mt-1 text-xs text-neutral-500">
                      Grouped by layer
                    </div>
                  </div>
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Server className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-4 space-y-4">
                  {Object.entries(techGroups).map(([group, items]) => (
                    <div key={group}>
                      <div className="text-xs font-medium text-neutral-600">
                        {group}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {items.map((label) => (
                          <TechChip key={label} label={label} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: screenshots */}
          <div className="md:col-span-7">
            {/* Featured screenshot */}
            <Card className="rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-neutral-500">
                      Featured screen
                    </div>
                    <div className="mt-1 text-lg font-semibold">
                      {activeShot.title}
                    </div>
                    <p className="mt-2 text-sm text-neutral-600">
                      {activeShot.description}
                    </p>
                  </div>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Request full walkthrough{" "}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>

                <div className="mt-5 overflow-hidden rounded-2xl border bg-gradient-to-br from-neutral-50 to-emerald-50">
                  {/* Replace with next/image when you have src */}
                  <div className="relative h-64 w-full md:h-80">
                    <div className="absolute left-4 top-4 rounded-xl border bg-white/80 px-3 py-1.5 text-xs text-neutral-600 backdrop-blur">
                      Featured screenshot placeholder
                    </div>
                    <div className="absolute bottom-4 left-4 text-sm font-medium text-neutral-700">
                      {activeShot.alt}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Screenshot list */}
            <div className="mt-6 grid gap-4">
              {project.screenshots.map((shot) => (
                <ScreenshotTile
                  key={shot.id}
                  shot={shot}
                  active={shot.id === activeShotId}
                  onClick={() => setActiveShotId(shot.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
