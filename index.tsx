import { createFileRoute } from "@tanstack/react-router";
import { getProjects } from "@/server/projects.functions";
import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  loader: () => getProjects(),
  head: () => ({
    meta: [
      { title: "Suba — Full-Stack Engineer & Product Designer" },
      {
        name: "description",
        content:
          "Portfolio of Suba, a full-stack engineer building thoughtful web products at the intersection of design systems, data, and craft.",
      },
      { property: "og:title", content: "Suba — Full-Stack Engineer & Product Designer" },
      {
        property: "og:description",
        content: "Selected work, capabilities and contact for Suba Studio.",
      },
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center p-8 text-center">
      <p className="font-mono text-sm text-destructive">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => <div>Not found</div>,
});

function Index() {
  const { projects, error } = Route.useLoaderData();
  return (
    <main className="min-h-screen">
      <SiteNav />
      <Hero />
      <About />
      <Skills />
      <Projects projects={projects} error={error} />
      <Contact />
    </main>
  );
}
