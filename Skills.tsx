const groups = [
  {
    title: "Frontend",
    items: ["React / TanStack", "TypeScript", "Tailwind / CSS", "Framer Motion", "Three.js"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Python / FastAPI", "PostgreSQL", "Redis", "tRPC / GraphQL"],
  },
  {
    title: "Infra & Craft",
    items: ["Cloudflare Workers", "Docker", "Figma → Code", "Design Systems", "Accessibility"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-32 px-6 lg:px-10 border-t border-border/60 bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <p className="md:col-span-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            (02) Capabilities
          </p>
          <h2 className="md:col-span-8 font-display text-4xl md:text-6xl leading-[1.05] text-balance">
            A toolkit refined by <em className="text-accent not-italic">shipping</em>, not by trends.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {groups.map((g) => (
            <div key={g.title} className="bg-background p-8 md:p-10">
              <h3 className="font-display text-2xl mb-6">{g.title}</h3>
              <ul className="space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-sm">
                    <span className="text-accent">✦</span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
