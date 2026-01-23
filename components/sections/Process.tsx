"use client";
import { Card, CardContent } from "@/components/ui/card";

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
        How we work
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-neutral-600">
        We keep it straightforward: clarify the goal, ship clean work, iterate
        with feedback.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-4">
        {[
          {
            step: "01",
            title: "Discovery",
            desc: "We align on goals, users, and what 'done' means.",
          },
          {
            step: "02",
            title: "Design",
            desc: "Wireframes → visuals. Clear hierarchy and message.",
          },
          {
            step: "03",
            title: "Build",
            desc: "Fast implementation with clean components and QA.",
          },
          {
            step: "04",
            title: "Launch",
            desc: "Deploy, measure, and refine based on real usage.",
          },
        ].map((p) => (
          <Card key={p.step} className="rounded-3xl">
            <CardContent className="p-6">
              <div className="text-xs font-semibold text-emerald-700">
                {p.step}
              </div>
              <div className="mt-2 text-base font-semibold">{p.title}</div>
              <div className="mt-2 text-sm text-neutral-600">{p.desc}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
