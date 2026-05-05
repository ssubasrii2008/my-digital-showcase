import type { Project } from "@/server/projects.functions";

export function Projects({ projects, error }: { projects: Project[]; error: string | null }) {
  return (
    <section id="work" className="py-32 px-6 lg:px-10 border-t border-border/60">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <p className="md:col-span-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            (03) Selected Work
          </p>
          <h2 className="md:col-span-8 font-display text-4xl md:text-6xl leading-[1.05] text-balance">
            Recent things I've <em className="text-accent not-italic">built</em> & shipped.
          </h2>
        </div>

        {error && (
          <p className="text-sm text-destructive font-mono">{error}</p>
        )}

        <div className="space-y-24">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className={`grid md:grid-cols-12 gap-8 items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="md:col-span-7 group relative overflow-hidden rounded-2xl bg-secondary aspect-[4/3] shadow-soft">
                {p.image_url && (
                  <img
                    src={p.image_url}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                {p.featured && (
                  <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest bg-background/90 backdrop-blur px-3 py-1.5 rounded-full">
                    ✦ Featured
                  </span>
                )}
              </div>
              <div className="md:col-span-5 space-y-5">
                <p className="font-mono text-xs text-muted-foreground">
                  Project · {String(p.sort_order).padStart(2, "0")}
                </p>
                <h3 className="font-display text-3xl md:text-4xl leading-tight">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-6 pt-3 text-sm">
                  {p.live_url && (
                    <a href={p.live_url} target="_blank" rel="noreferrer" className="link-underline text-accent font-medium">
                      Live site ↗
                    </a>
                  )}
                  {p.repo_url && (
                    <a href={p.repo_url} target="_blank" rel="noreferrer" className="link-underline">
                      Source ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
