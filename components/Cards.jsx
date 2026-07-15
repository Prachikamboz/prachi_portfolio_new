"use client";

const cards = [
  {
    num: "01",
    title: "UI / UX Design",
    desc: "Converting Figma designs into pixel-perfect, accessible interfaces with clean, modern layout systems.",
    icon: "✦",
  },
  {
    num: "02",
    title: "React & Next.js Development",
    desc: "Scalable apps with the App Router, SSR/SSG/ISR, and reusable, well-typed component architecture.",
    icon: "⬡",
  },
  {
    num: "03",
    title: "REST API Integration",
    desc: "Connecting frontends to live data with proper loading states, error handling, and smooth feedback.",
    icon: "⇄",
  },
  {
    num: "04",
    title: "Performance Optimization",
    desc: "Faster UIs using React.memo, lazy loading, code splitting, and Core Web Vitals best practices.",
    icon: "◎",
  },
];

export default function CardsSection() {
  return (
    <section className="bg-white dark:bg-black py-24 mb-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500 mb-3">
            How I can help
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            What I Do
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="
                group relative
                bg-zinc-50 dark:bg-zinc-900/50
                backdrop-blur-md
                border border-zinc-200 dark:border-white/10
                rounded-2xl p-7
                transition-all duration-300
                hover:-translate-y-2
                hover:border-lime-400/40 dark:hover:border-white/20
                hover:shadow-xl hover:shadow-zinc-200/50 dark:hover:shadow-none
              "
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl text-lime-500 dark:text-lime-400">
                  {card.icon}
                </span>
                <span className="text-[10px] font-black text-zinc-300 dark:text-zinc-700 tracking-widest">
                  {card.num}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-white">
                {card.title}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
