import { createServerFn } from "@tanstack/react-start";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image_url: string | null;
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
  sort_order: number;
};

export const getProjects = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabaseAdmin
    .from("projects")
    .select("id,title,description,tech,image_url,live_url,repo_url,featured,sort_order")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("getProjects error:", error);
    return { projects: [] as Project[], error: "Failed to load projects" };
  }
  return { projects: (data ?? []) as Project[], error: null };
});
