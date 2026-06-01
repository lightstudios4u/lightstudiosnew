"use client";
import { Globe, Palette, BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Services() {
  return (
    <section id="services" className="bg-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          What we do
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-neutral-400">
          A small, sharp set of services that cover most "we need to look
          legit online" situations.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Web design + development",
              desc: "Marketing sites, landing pages, and web apps. Responsive and fast.",
              icon: <Globe className="h-5 w-5 text-emerald-500" />,
            },
            {
              title: "Brand identity",
              desc: "Logo, type, color, and guidelines so everything looks consistent.",
              icon: <Palette className="h-5 w-5 text-emerald-500" />,
            },
            {
              title: "Content + growth basics",
              desc: "Lightweight SEO, social templates, and simple analytics setup.",
              icon: <BarChart3 className="h-5 w-5 text-emerald-500" />,
            },
          ].map((s) => (
            <Card key={s.title} className="rounded-3xl">
              <CardContent className="p-6">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-900/40">
                  {s.icon}
                </div>
                <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
