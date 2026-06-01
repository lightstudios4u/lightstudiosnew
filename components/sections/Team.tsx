"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const members = [
  {
    name: "Lola Dolinsky",
    role: "Software Engineer | UI/UX",
    photo: "/team_photos/lola.jpeg",
  },
  {
    name: "Jonathan Licht",
    role: "Web Developer | UI/UX | Digital Media",
    photo: "/team_photos/jon.jpeg",
  },
];

export function Team() {
  return (
    <section id="team" className="bg-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-500 mb-3">
            The team
          </p>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Who we are
          </h2>
        </motion.div>

        <div className="mt-10 flex flex-wrap justify-center gap-12">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative h-32 w-32 rounded-full overflow-hidden ring-2 ring-neutral-700">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-base font-semibold text-white">{m.name}</p>
              <p className="mt-1 text-sm text-neutral-400">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
