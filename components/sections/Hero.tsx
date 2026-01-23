"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Sparkles,
  Globe,
  Palette,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs text-neutral-700 shadow-sm"
            >
              <Sparkles className="h-4 w-4 text-emerald-600" />
              Brand, web, and growth for small businesses
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
            >
              We build modern websites and brands that{" "}
              <span className="text-emerald-700">convert</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600"
            >
              Light Studios helps small businesses look legit online: clean
              web design, compelling branding, and social content that
              actually moves the needle.
            </motion.p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                className="bg-emerald-600 hover:bg-emerald-700"
                size="lg"
                asChild
              >
                <a href="#contact" className="flex items-center gap-2">
                  Start a project <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#work">See examples</a>
              </Button>
            </div>

            <div className="mt-6 grid gap-2 text-sm text-neutral-600">
              {[
                "Fast, responsive, and accessible builds",
                "Brand direction + identity systems",
                "Copy, SEO basics, and launch support",
              ].map((t) => (
                <div key={t} className="flex items-start gap-2">
                  <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero mock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="relative"
          >
            <div className="rounded-3xl border bg-white p-4 shadow-xl">
              <div className="flex items-center justify-between rounded-2xl border bg-neutral-50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-300" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-300" />
                </div>
                <div className="text-xs text-neutral-500">
                  lightstudios.co
                </div>
              </div>

              <div className="mt-4 grid gap-4">
                <Card className="rounded-2xl">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-xs text-neutral-500">
                          Launch snapshot
                        </div>
                        <div className="mt-1 text-lg font-semibold">
                          A site that looks premium and loads fast
                        </div>
                        <div className="mt-2 text-sm text-neutral-600">
                          Mobile-first layout, crisp messaging, and a simple
                          funnel.
                        </div>
                      </div>
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                        <Zap className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                      {[
                        { label: "Speed", value: "A" },
                        { label: "Clarity", value: "A+" },
                        { label: "SEO", value: "B+" },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border bg-white p-3"
                        >
                          <div className="text-xs text-neutral-500">
                            {m.label}
                          </div>
                          <div className="mt-1 text-xl font-semibold">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card className="rounded-2xl">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Globe className="h-4 w-4 text-emerald-600" />
                        Web design
                      </div>
                      <p className="mt-2 text-sm text-neutral-600">
                        Sleek, modern pages that make people trust you in 5
                        seconds.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="rounded-2xl">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Palette className="h-4 w-4 text-emerald-600" />
                        Branding
                      </div>
                      <p className="mt-2 text-sm text-neutral-600">
                        Logos, type, color, and a system your business can
                        grow with.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-3xl border bg-white/70 p-4 shadow-lg backdrop-blur md:block">
              <div className="flex items-center gap-2 text-sm font-medium">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Practical + measurable
              </div>
              <div className="mt-1 text-xs text-neutral-600">
                Clear deliverables. No mystery meat.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
