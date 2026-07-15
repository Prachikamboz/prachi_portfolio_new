"use client";

import { useState, useEffect, useCallback } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";

const projectsData = [
  {
    title: "Gymuzzi",
    shortTitle: "Gymuzzi",
    link: "https://gymuzzi.com",
    tag: "Gym Discovery Platform",
    featured: true,
    description:
      "A gym search and discovery platform where users find and filter gyms by location, category, and amenities, powered by real-time API data loaded via Next.js SSR.",
    bullets: [
      "Responsive, mobile-first UI with gym cards, filters, loading and error states.",
      "Dynamic routing per gym with data-fetching logic kept separate from UI.",
      "Next.js SSR for fast loads and strong search visibility.",
      "Reusable component architecture shared across pages.",
    ],
    stack: ["React.js", "Next.js", "Tailwind CSS", "REST APIs", "SSR/SSG"],
    gradient: "from-lime-400 via-emerald-500 to-teal-500",
    glow: "#a3e635",
    image: "/images/gym.png",
  },
  {
    title: "Gymuzzi — Admin Dashboard",
    shortTitle: "Gymuzzi Admin",
    link: "https://admin.gymuzzi.com",
    tag: "Admin Panel · Data Visualization",
    description:
      "An admin panel to manage gym listings, trainer approvals, user accounts, subscription plans, and revenue data in one place, built fully in TypeScript.",
    bullets: [
      "Data tables with pagination, sorting, and search across large lists.",
      "Chart components tracking subscription growth and revenue trends.",
      "TypeScript throughout for typed API responses, forms, and props.",
      "Consistent, scalable layout shared with the main Gymuzzi platform.",
    ],
    stack: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs", "Data Visualization"],
    gradient: "from-sky-400 via-blue-500 to-indigo-500",
    glow: "#38bdf8",
  },
  {
    title: "Picklezone",
    shortTitle: "Picklezone",
    link: "https://picklezone.com",
    tag: "Sports Discovery & Booking",
    description:
      "A sports platform where users search pickleball courts, check live availability, and book slots through a step-by-step booking flow.",
    bullets: [
      "Reusable court cards, slot pickers, and confirmation screens.",
      "Real-time slot availability via booking API integration.",
      "Consistent booking experience across desktop and mobile.",
      "Built for a smooth, low-friction checkout flow.",
    ],
    stack: ["React.js", "Next.js", "Tailwind CSS", "REST APIs", "Booking Flow"],
    gradient: "from-orange-400 via-amber-500 to-yellow-500",
    glow: "#fb923c",
    image: "/images/pickle.png",
  },
  {
    title: "Astrology Platform",
    shortTitle: "Astrology App",
    link: null,
    tag: "Horoscope & Birth Chart App",
    description:
      "Full frontend for an astrology platform — horoscope pages, birth chart displays, zodiac detail views, and daily reading sections — built from Figma designs.",
    bullets: [
      "Clean, mobile-friendly layout with smooth transitions.",
      "REST APIs power zodiac content, predictions, and birth chart data.",
      "Reusable zodiac cards, reading panels, and filter components.",
      "Pixel-accurate translation from Figma to production UI.",
    ],
    stack: ["React.js", "Tailwind CSS", "Figma", "REST APIs", "Component Architecture"],
    gradient: "from-fuchsia-400 via-purple-500 to-violet-500",
    glow: "#c084fc",
    image: "/images/astrology.png",
  },
  {
    title: "Begawn",
    shortTitle: "Begawn",
    link: "https://begawn.com",
    tag: "Business Platform",
    description:
      "Production business platform for the company itself — resolved UI issues and cross-browser bugs, connected REST APIs, and built reusable components used across the whole site.",
    bullets: [
      "Cross-browser fixes for consistent rendering on Chrome, Firefox, and Safari.",
      "REST API integration with proper loading and error states.",
      "Responsive design fixes across all screen sizes.",
      "Reusable components maintained and reused across other Begawn projects.",
    ],
    stack: ["React.js", "Tailwind CSS", "REST APIs", "JavaScript ES6+"],
    gradient: "from-rose-400 via-red-500 to-orange-600",
    glow: "#fb7185",
    image: "/images/begawn.png",
  },
  {
    title: "Begawn Academy",
    shortTitle: "Begawn Academy",
    link: "https://academy.begawn.com",
    tag: "Course Platform",
    description:
      "Course listing platform where users browse and view course details, built as a companion site to Begawn with its own dynamic content and filtering.",
    bullets: [
      "Course listing pages powered by dynamic REST API data.",
      "Reusable course card and filter components.",
      "Responsive and clean across mobile and desktop.",
      "Component architecture built for easy scalability as new courses are added.",
    ],
    stack: ["React.js", "Tailwind CSS", "REST APIs", "Component Architecture"],
    gradient: "from-cyan-400 via-teal-500 to-emerald-600",
    glow: "#22d3ee",
    image: "/images/academy.png",
  },
  {
    title: "Hammer",
    shortTitle: "Hammer",
    link: "https://hammer.pe",
    tag: "Web Application",
    description:
      "Full web app built with Next.js and TypeScript from scratch. SSR and SSG keep page loads fast and search rankings strong, with lazy loading to keep heavier pages snappy.",
    bullets: [
      "SSR + SSG combination for fast loads and better search visibility.",
      "TypeScript throughout to catch errors early and keep the codebase clean.",
      "Lazy loading prevents slow first-load on heavier pages.",
      "Scalable folder structure built for easy feature additions.",
    ],
    stack: ["Next.js", "TypeScript", "SSR/SSG", "Performance Optimization"],
    gradient: "from-violet-400 via-indigo-500 to-blue-600",
    glow: "#818cf8",
    image: "/images/hammer.png",
  },
];

/* Shows a real screenshot when project.image is set (and loads successfully).
   Falls back to a generated mockup otherwise, so nothing ever shows broken. */
function ProjectVisual({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showRealImage = Boolean(project.image) && !imgFailed;

  const initials = project.shortTitle
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="rounded-3xl p-2 md:p-3 bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-zinc-950">
        {/* browser chrome */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-zinc-100 dark:border-zinc-900">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <div className="ml-3 flex-1 text-[10px] font-medium text-zinc-400 dark:text-zinc-600 bg-zinc-50 dark:bg-zinc-900 rounded-full px-3 py-1 truncate">
            {project.link ? project.link.replace("https://", "") : "in development"}
          </div>
        </div>

        {showRealImage ? (
          <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-900">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
              onError={() => setImgFailed(true)}
            />
          </div>
        ) : (
          /* faux screen */
          <div className={`relative aspect-video bg-gradient-to-br ${project.gradient} overflow-hidden`}>
            <div className="absolute inset-0 opacity-[0.15] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:18px_18px]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white/90 font-black text-6xl md:text-7xl tracking-tighter drop-shadow-sm select-none">
                {initials}
              </span>
            </div>
            {/* faux UI chrome floating on top */}
            <div className="absolute left-4 right-4 bottom-4 flex gap-2">
              <div className="h-8 flex-1 rounded-lg bg-white/25 backdrop-blur-sm" />
              <div className="h-8 w-8 rounded-lg bg-white/25 backdrop-blur-sm" />
              <div className="h-8 w-8 rounded-lg bg-white/25 backdrop-blur-sm" />
            </div>
            <div className="absolute top-4 left-4 right-16 h-3 rounded-full bg-white/20" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [anim, setAnim] = useState(true);

  const project = projectsData[index];

  const go = useCallback((newIndex) => {
    setAnim(false);
    setTimeout(() => {
      setIndex((newIndex + projectsData.length) % projectsData.length);
      setAnim(true);
    }, 150);
  }, []);

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("projects");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) setIsVisible(true);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      id="projects"
      className="
        min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white
        font-inter selection:bg-lime-500/30 overflow-x-hidden
        py-16 md:py-20
        transition-colors duration-300
      "
    >
      {/* Header */}
      <header className="text-center mb-12 md:mb-16 px-4">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500 mb-3">
          Work I've shipped
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight">
          Project{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-lime-400 via-emerald-500 to-lime-500">
            SHOWCASE
          </span>
        </h1>
      </header>

      <div
        className={`
          max-w-6xl mx-auto px-4 md:px-8
          transition-all duration-700
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
        `}
      >
        {/* Project name switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 md:mb-14">
          {projectsData.map((p, i) => (
            <button
              key={p.title}
              onClick={() => go(i)}
              className={`
                text-[11px] font-bold uppercase tracking-wide px-4 py-2 rounded-full
                border transition-all duration-200
                ${
                  i === index
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-black border-zinc-900 dark:border-white"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:border-lime-400/60 hover:text-zinc-900 dark:hover:text-white"
                }
              `}
            >
              {p.featured && "★ "}{p.shortTitle}
            </button>
          ))}
        </div>

        {/* Slide */}
        <div
          className={`
            grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center
            transition-all duration-150
            ${anim ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}
          `}
        >
          {/* LEFT — details */}
          <div className="space-y-6 order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black text-zinc-300 dark:text-zinc-700 tracking-widest">
                {String(index + 1).padStart(2, "0")} / {String(projectsData.length).padStart(2, "0")}
              </span>
              <span className="inline-block text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-full px-3 py-1">
                {project.tag}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-black dark:text-black bg-lime-400 rounded-full px-3 py-1">
                  ★ Featured
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div
                className="h-1 w-6 rounded-full shrink-0"
                style={{ backgroundColor: project.glow, boxShadow: `0 0 10px ${project.glow}` }}
              />
              {project.link ? (
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-lime-500 dark:hover:text-lime-400 transition-colors duration-200"
                  >
                    {project.title}
                    <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6" />
                  </a>
                </h2>
              ) : (
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase">
                  {project.title}
                  <span className="ml-2 align-middle text-[10px] font-bold normal-case tracking-wide text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-full px-2 py-0.5">
                    Case study
                  </span>
                </h2>
              )}
            </div>

            <p className="font-medium text-sm sm:text-base text-zinc-500 dark:text-zinc-300 leading-relaxed">
              {project.description}
            </p>

            <ul className="space-y-3">
              {project.bullets.map((point, idx) => (
                <li key={idx} className="flex gap-3 text-xs sm:text-sm items-start text-zinc-500 dark:text-zinc-400">
                  <div
                    className="h-1.5 w-1.5 mt-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: project.glow }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="
                    text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full
                    bg-zinc-100 dark:bg-zinc-900
                    border border-zinc-200 dark:border-zinc-800
                    text-zinc-600 dark:text-zinc-400
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Arrow navigation */}
            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={prev}
                aria-label="Previous project"
                className="
                  w-11 h-11 flex items-center justify-center rounded-full
                  border border-zinc-200 dark:border-zinc-800
                  text-zinc-500 dark:text-zinc-400
                  hover:border-lime-400/60 hover:text-zinc-900 dark:hover:text-white
                  transition-all duration-200
                "
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                aria-label="Next project"
                className="
                  w-11 h-11 flex items-center justify-center rounded-full
                  bg-zinc-900 dark:bg-white text-white dark:text-black
                  hover:opacity-90 transition-all duration-200
                "
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-600 ml-1">
                Next: {projectsData[(index + 1) % projectsData.length].shortTitle}
              </span>
            </div>
          </div>

          {/* RIGHT — visual */}
          <div className="order-1 lg:order-2">
            <ProjectVisual project={project} />
          </div>
        </div>
      </div>
    </div>
  );
}