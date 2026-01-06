"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Sparkles,
  Globe,
  Palette,
  BarChart3,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            {/* Simple bulb mark */}
            <div className="grid h-9 w-9 place-items-center rounded-xl border bg-white shadow-sm">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-emerald-600"
              >
                <path
                  d="M9 21h6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M10 17h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 3a7 7 0 0 0-4 12c.8.6 1.3 1.5 1.5 2.5h5c.2-1 .7-1.9 1.5-2.5A7 7 0 0 0 12 3Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Light <span className="text-neutral-500">Studios</span>
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-neutral-600 md:flex">
            <a href="#work" className="hover:text-neutral-900">
              Work
            </a>
            <a href="#services" className="hover:text-neutral-900">
              Services
            </a>
            <a href="#process" className="hover:text-neutral-900">
              Process
            </a>
            <a href="#contact" className="hover:text-neutral-900">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden md:inline-flex" asChild>
              <a href="#contact">Let’s talk</a>
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <a href="#contact" className="flex items-center gap-2">
                Get a quote <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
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

      {/* Trust bar */}
      <section className="border-y bg-neutral-50">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
          {[
            {
              title: "Built for small teams",
              desc: "We move fast and keep scope sane.",
              icon: <Zap className="h-5 w-5 text-emerald-600" />,
            },
            {
              title: "Design that sells",
              desc: "Clarity, hierarchy, and a real CTA.",
              icon: <BarChart3 className="h-5 w-5 text-emerald-600" />,
            },
            {
              title: "Careful craft",
              desc: "Responsive, accessible, and polished.",
              icon: <ShieldCheck className="h-5 w-5 text-emerald-600" />,
            },
          ].map((x) => (
            <div
              key={x.title}
              className="flex gap-3 rounded-2xl bg-white p-5 shadow-sm"
            >
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50">
                {x.icon}
              </div>
              <div>
                <div className="text-sm font-semibold">{x.title}</div>
                <div className="mt-1 text-sm text-neutral-600">{x.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Recent work
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-600">
              A few examples of what we build. Swap these cards with your real
              projects when you’re ready.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              tag: "Web App",
              title: "Skylight Safety Net",
              desc: "A clean, reliable web app for field workflows and tracking.",
            },
            {
              tag: "Brand + Site",
              title: "Local Service Business",
              desc: "Simple funnel, strong copy, and a crisp identity system.",
            },
            {
              tag: "Landing Page",
              title: "SaaS MVP Launch",
              desc: "Fast build, clear messaging, and conversion-focused layout.",
            },
          ].map((p) => (
            <Card key={p.title} className="rounded-3xl">
              <CardContent className="p-6">
                <div className="inline-flex rounded-full border bg-white px-3 py-1 text-xs text-neutral-600">
                  {p.tag}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{p.desc}</p>
                <div className="mt-5 h-32 rounded-2xl border bg-gradient-to-br from-neutral-50 to-emerald-50" />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            What we do
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600">
            A small, sharp set of services that cover most “we need to look
            legit online” situations.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Web design + development",
                desc: "Marketing sites, landing pages, and web apps. Responsive and fast.",
                icon: <Globe className="h-5 w-5 text-emerald-600" />,
              },
              {
                title: "Brand identity",
                desc: "Logo, type, color, and guidelines so everything looks consistent.",
                icon: <Palette className="h-5 w-5 text-emerald-600" />,
              },
              {
                title: "Content + growth basics",
                desc: "Lightweight SEO, social templates, and simple analytics setup.",
                icon: <BarChart3 className="h-5 w-5 text-emerald-600" />,
              },
            ].map((s) => (
              <Card key={s.title} className="rounded-3xl">
                <CardContent className="p-6">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50">
                    {s.icon}
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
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
              desc: "We align on goals, users, and what “done” means.",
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

      {/* CTA / Contact */}
      <section
        id="contact"
        className="border-t bg-gradient-to-b from-white to-neutral-50"
      >
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-8 rounded-3xl border bg-white p-8 shadow-sm md:grid-cols-2 md:p-10">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Ready to build something clean?
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Tell us what you’re working on. We’ll reply with next steps and
                a simple estimate.
              </p>

              <div className="mt-6 space-y-2 text-sm text-neutral-700">
                {[
                  "Project scope + timeline",
                  "Budget range (so we don’t waste time)",
                  "Any examples you like",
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

            <Card className="rounded-3xl">
              <CardContent className="p-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    // Hook this into your email/CRM later
                    alert("Form submitted (wire this up to your backend).");
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <input
                      className="mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <input
                      type="email"
                      className="mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      What are we building?
                    </label>
                    <textarea
                      className="mt-1 min-h-[120px] w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                      placeholder="A new website, a redesign, a landing page, a small web app…"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700"
                    size="lg"
                  >
                    Send message
                  </Button>

                  <p className="text-center text-xs text-neutral-500">
                    Or email us at{" "}
                    <span className="font-medium text-neutral-700">
                      hello@lightstudios.co
                    </span>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

          <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs text-neutral-500 md:flex-row">
            <div>
              © {new Date().getFullYear()} Light Studios. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <a className="hover:text-neutral-800" href="#services">
                Services
              </a>
              <a className="hover:text-neutral-800" href="#process">
                Process
              </a>
              <a className="hover:text-neutral-800" href="#contact">
                Contact
              </a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
