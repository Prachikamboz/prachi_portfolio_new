"use client";

import { useEffect, useRef, useState } from "react";

const experiences = [
  {
    role: "Frontend Developer",
    company: "Begawn IT Pvt Ltd",
    period: "June 2025 — Present",
    type: "Full-time",
    bullets: [
      "Built and shipped production-grade React.js and Next.js web applications as core frontend engineer.",
      "Developed reusable UI components, reducing code duplication and improving development speed.",
      "Integrated REST APIs with async rendering, loading states, and error handling.",
      "Improved page performance using React.memo, useMemo, useCallback, and code splitting.",
      "Delivered consistent cross-browser, mobile-first responsive design across all platforms.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Hoping Mind",
    period: "March 2025 — May 2025",
    type: "Internship",
    bullets: [
      "Built responsive React.js UI components using ES6+ and component-based architecture.",
      "Practised Git version control — feature branching, pull requests, and team code collaboration.",
    ],
  },
];

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="
        bg-white dark:bg-black text-zinc-900 dark:text-white
        py-24 px-6 transition-colors duration-300
      "
    >
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500 mb-3">
            Career
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Work{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-lime-400 via-emerald-500 to-lime-500">
              EXPERIENCE
            </span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-zinc-100 dark:bg-zinc-900" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className={`
                  pl-8 relative
                  transition-all duration-700 ease-out
                  ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
                `}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Dot */}
                <div className="
                  absolute left-[-5px] top-1.5
                  w-[11px] h-[11px] rounded-full
                  bg-[#ccff00] shadow-[0_0_8px_#ccff00]
                " />

                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-black">{exp.role}</h3>
                    <p className="text-sm font-semibold text-lime-500 dark:text-lime-400">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="
                      text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full
                      bg-zinc-100 dark:bg-zinc-900
                      border border-zinc-200 dark:border-zinc-800
                      text-zinc-500 dark:text-zinc-400
                    ">
                      {exp.type}
                    </span>
                    <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">{exp.period}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2">
                  {exp.bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-zinc-500 dark:text-zinc-400 items-start">
                      <span className="mt-2 w-1 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
