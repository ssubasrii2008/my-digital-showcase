export function Hero() {
  return (
    <section className="relative pt-40 pb-32 px-6 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className="reveal font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">
          ✦ Portfolio · 2026 Edition
        </p>
        <h1 className="reveal reveal-delay-1 font-display text-[clamp(3rem,10vw,9rem)] leading-[0.95] text-balance">
          Designing <em className="text-accent not-italic">software</em>
          <br />
          that feels <span className="italic font-light">inevitable.</span>
        </h1>
        <div className="reveal reveal-delay-2 mt-12 grid md:grid-cols-12 gap-8 items-end">
          <p className="md:col-span-6 md:col-start-7 text-lg text-muted-foreground leading-relaxed text-balance">
            I'm Suba — a full-stack engineer building thoughtful web products at the
            intersection of design systems, data, and craft. Currently exploring
            interfaces for ambient computing.
          </p>
        </div>
        <div className="reveal reveal-delay-3 mt-16 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-all shadow-soft"
          >
            View selected work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-border text-sm font-medium hover:border-accent hover:text-accent transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="mt-32 border-y border-border/60 py-6 overflow-hidden">
        <div className="marquee flex whitespace-nowrap gap-16 font-display text-3xl md:text-5xl">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-16 items-center shrink-0">
              <span>Full-Stack Engineering</span>
              <span className="text-accent">✦</span>
              <span className="italic font-light">Design Systems</span>
              <span className="text-accent">✦</span>
              <span>Product Strategy</span>
              <span className="text-accent">✦</span>
              <span className="italic font-light">Interface Craft</span>
              <span className="text-accent">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
