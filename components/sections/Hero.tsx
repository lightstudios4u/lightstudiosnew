"use client";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden text-center px-4 py-24">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle, #6b7280 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute -left-60 -top-60 h-[600px] w-[600px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-sky-500/8 blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[300px] w-[900px] rounded-full bg-emerald-500/8 blur-[80px]" />
      </div>

      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900/80 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-neutral-400 shadow-sm"
      >
        <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
        Brand, web &amp; growth — built for small businesses
      </motion.div>

      {/* Main headline */}
      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.08 }}
        className="mt-7 text-[clamp(3rem,10vw,7rem)] font-black tracking-tighter leading-[0.88] max-w-4xl"
      >
        Websites that{" "}
        <span className="text-emerald-500">convert</span>.{" "}
        <br className="hidden sm:block" />
        Brands that{" "}
        <span className="text-emerald-500">stick</span>.
      </motion.h1>

      {/* Subhead */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="mt-8 max-w-lg text-lg leading-relaxed text-neutral-400"
      >
        Light Studios helps small businesses look legit online — clean design,
        compelling branding, and content that actually moves the needle.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3 }}
        className="mt-10 flex flex-col sm:flex-row gap-4 items-center"
      >
        <Button
          className="bg-emerald-600 hover:bg-emerald-500 h-12 px-8 text-base rounded-full"
          asChild
        >
          <a href="#contact" className="flex items-center gap-2">
            Start a project <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
        <Button
          variant="outline"
          className="h-12 px-8 text-base rounded-full border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:text-white"
          asChild
        >
          <a href="#work">See our work</a>
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.42 }}
        className="mt-20 flex flex-wrap items-center justify-center gap-10"
      >
        {[
          { value: "5+", label: "Projects delivered" },
          { value: "100%", label: "Client satisfaction" },
          { value: "2–4 wk", label: "Avg. turnaround" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-3xl font-black text-white tracking-tighter">
              {stat.value}
            </div>
            <div className="text-xs text-neutral-500 mt-1 font-medium uppercase tracking-wide">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-neutral-600 font-medium">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="h-5 w-[2px] rounded-full bg-neutral-700"
        />
      </motion.div>
    </section>
  );
}
