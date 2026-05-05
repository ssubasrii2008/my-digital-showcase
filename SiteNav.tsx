import { Link } from "@tanstack/react-router";

export function SiteNav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-xl tracking-tight">
          Suba<span className="text-accent">.</span>
        </Link>
        <div className="hidden md:flex items-center gap-10 text-sm">
          <a href="#work" className="link-underline">Work</a>
          <a href="#about" className="link-underline">About</a>
          <a href="#skills" className="link-underline">Skills</a>
          <a href="#contact" className="link-underline">Contact</a>
        </div>
        <a
          href="#contact"
          className="hidden sm:inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-accent transition-colors"
        >
          Let's talk →
        </a>
      </nav>
    </header>
  );
}
