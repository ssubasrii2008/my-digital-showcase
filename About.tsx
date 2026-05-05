export function About() {
  return (
    <section id="about" className="py-32 px-6 lg:px-10 border-t border-border/60">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            (01) About
          </p>
        </div>
        <div className="md:col-span-8 space-y-8">
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-balance">
            Six years of shipping. Still in love with the <em className="text-accent not-italic">first render.</em>
          </h2>
          <div className="grid sm:grid-cols-2 gap-8 text-muted-foreground leading-relaxed">
            <p>
              I started as a designer who learned to code because the handoff was
              always lossy. Today I build the whole stack — from Postgres schemas
              to keyframes — for teams who care about the seams.
            </p>
            <p>
              Previously: founding engineer at <span className="text-foreground">Mercator</span>,
              senior IC at <span className="text-foreground">Ginkgo Labs</span>, and
              independent consulting for editorial publications and climate-tech startups.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/60">
            {[
              { num: "47", label: "Shipped products" },
              { num: "6yr", label: "Building for the web" },
              { num: "12", label: "Open-source releases" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl md:text-5xl text-accent">{s.num}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
