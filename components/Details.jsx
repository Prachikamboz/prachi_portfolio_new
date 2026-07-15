"use client";

import { useState, useRef, useEffect } from "react";
import Explore from "./Explore";

import Image from "next/image";
export default function Details() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) setIsVisible(true);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="details"
      ref={sectionRef}
      className={`
        relative w-full
        bg-white dark:bg-black text-zinc-900 dark:text-white
        py-20 px-6 sm:px-10 md:px-14 lg:px-24 xl:px-32
        transition-all duration-700 ease-out
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
        {/* Left Block */}
        <div className="flex flex-col gap-6 md:w-1/2">
          <p className="text-sm font-black tracking-widest text-lime-500 dark:text-lime-400 uppercase">
            A little about me
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Nice to meet you. I am{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-lime-400 via-emerald-500 to-lime-500 italic font-playfair">
              Prachi
            </span>
          </h1>

          <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-300 leading-relaxed">
            Frontend Developer with 1 year of hands-on experience building and
            shipping live production platforms. Skilled in React.js, Next.js,
            TypeScript, and Tailwind CSS with practical exposure to REST API
            integration, SSR/SSG, and performance optimization. Focused on
            clean, maintainable component architecture.
          </p>

          {/* Stats */}
          <div className="flex gap-8 pt-2">
            {[
              ["1+", "Year Exp."],

              ["8.7", "CGPA"],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="text-3xl font-black text-lime-400">{num}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://linkedin.com/in/prachi-kamboj-041239309"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2 text-xs font-bold
                px-4 py-2 rounded-lg
                border border-zinc-200 dark:border-zinc-800
                text-zinc-600 dark:text-zinc-400
                hover:border-lime-400/60 hover:text-lime-500 dark:hover:text-lime-400
                transition-all duration-200
              "
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/prachikamboz"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2 text-xs font-bold
                px-4 py-2 rounded-lg
                border border-zinc-200 dark:border-zinc-800
                text-zinc-600 dark:text-zinc-400
                hover:border-lime-400/60 hover:text-lime-500 dark:hover:text-lime-400
                transition-all duration-200
              "
            >
              GitHub ↗
            </a>
            <a
              href="mailto:prachikamboz8@gmail.com"
              className="
                flex items-center gap-2 text-xs font-bold
                px-4 py-2 rounded-lg
                bg-zinc-900 dark:bg-lime-400
                text-white dark:text-black
                hover:opacity-90
                transition-all duration-200
              "
            >
              prachikamboz8@gmail.com
            </a>
          </div>
        </div>

        {/* Right Image */}
        {/* Swap this placeholder for a real photo by adding an <img src="/profile.jpg" /> once one is in /public */}
        <div className="md:w-1/2 flex justify-center">
          <div
            className="
      relative w-[240px] sm:w-[300px] md:w-[380px] lg:w-[420px]
      aspect-[4/5] rounded-2xl overflow-hidden
      ring-1 ring-zinc-200 dark:ring-zinc-800
      shadow-2xl shadow-zinc-200/50 dark:shadow-none
    "
          >
            <Image
              src="/images/pk.jpeg"
              alt="Prachi Kamboj"
              fill
              className="object-cover"
              priority
            />

            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
              Available for Work
            </div>
          </div>
        </div>
      </div>

    
    </section>
  );
}
