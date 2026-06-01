"use client";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-neutral-800 bg-gradient-to-b from-neutral-950 to-neutral-900"
    >
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 rounded-3xl border border-neutral-800 bg-neutral-900 p-8 shadow-sm md:grid-cols-2 md:p-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Ready to build something clean?
            </h2>
            <p className="mt-3 text-sm text-neutral-400">
              Tell us what you're working on. We'll reply with next steps and
              a simple estimate.
            </p>

            <div className="mt-6 space-y-2 text-sm text-neutral-300">
              {[
                "Project scope + timeline",
                "Budget range (so we don't waste time)",
                "Any examples you like",
              ].map((t) => (
                <div key={t} className="flex items-start gap-2">
                  <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-900/40 text-emerald-400">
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
                  alert("Form submitted (wire this up to your backend).");
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <input
                    className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 outline-none focus:ring-2 focus:ring-emerald-700"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input
                    type="email"
                    className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 outline-none focus:ring-2 focus:ring-emerald-700"
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">
                    What are we building?
                  </label>
                  <textarea
                    className="mt-1 min-h-[120px] w-full rounded-xl border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 outline-none focus:ring-2 focus:ring-emerald-700"
                    placeholder="A new website, a redesign, a landing page, a small web app…"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500"
                  size="lg"
                >
                  Send message
                </Button>

                <p className="text-center text-xs text-neutral-500">
                  Or email us at{" "}
                  <span className="font-medium text-neutral-300">
                    hello@lightstudios.co
                  </span>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-neutral-800 pt-6 text-xs text-neutral-500 md:flex-row">
          <div>
            © {new Date().getFullYear()} Light Studios. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a className="hover:text-neutral-300 transition-colors" href="#services">Services</a>
            <a className="hover:text-neutral-300 transition-colors" href="#process">Process</a>
            <a className="hover:text-neutral-300 transition-colors" href="#contact">Contact</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
