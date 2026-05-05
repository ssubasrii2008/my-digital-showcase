export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 lg:px-10 border-t border-border/60 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.3em] opacity-60 mb-8">
          (04) Let's build something
        </p>
        <h2 className="font-display text-5xl md:text-8xl leading-[0.95] text-balance">
          Have a project <br />
          in mind? <em className="text-accent not-italic">Say hello.</em>
        </h2>
        <div className="mt-16 grid md:grid-cols-2 gap-12 items-end">
          <div className="space-y-6">
            <a
              href="mailto:hello@suba.studio"
              className="group flex items-center gap-4 text-2xl md:text-3xl font-display"
            >
              <span className="link-underline">hello@suba.studio</span>
              <span className="transition-transform group-hover:translate-x-2">→</span>
            </a>
            <p className="opacity-70 max-w-md">
              Available for select engagements starting Q3. Typical projects run 6–12 weeks.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end font-mono text-sm">
            {["GitHub", "Read.cv", "LinkedIn", "Are.na"].map((s) => (
              <a key={s} href="#" className="link-underline opacity-80 hover:opacity-100">
                {s} ↗
              </a>
            ))}
          </div>
        </div>
        <footer className="mt-32 pt-8 border-t border-primary-foreground/10 flex flex-wrap justify-between gap-4 text-xs font-mono opacity-60">
          <span>© 2026 Suba Studio. Built with care.</span>
          <span>Stockholm ⟶ Anywhere</span>
        </footer>
      </div>
    </section>
  );
}
