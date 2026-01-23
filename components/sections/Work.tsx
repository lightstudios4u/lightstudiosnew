"use client";
import { projectData } from "./projectData";
import { ProjectCard } from "./ProjectCard";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Recent work
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600">
            A few examples of what we build. Swap these cards with your real
            projects when you're ready.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projectData.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}
