"use client";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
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
            <a href="#contact">Let's talk</a>
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
            <a href="#contact" className="flex items-center gap-2">
              Get a quote <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
