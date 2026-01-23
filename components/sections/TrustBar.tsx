"use client";
import { Zap, BarChart3, ShieldCheck } from "lucide-react";

export function TrustBar() {
  return (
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
  );
}
