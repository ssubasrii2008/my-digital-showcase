
CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  tech TEXT[] NOT NULL DEFAULT '{}',
  image_url TEXT,
  live_url TEXT,
  repo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Projects are viewable by everyone"
  ON public.projects FOR SELECT
  USING (true);

INSERT INTO public.projects (title, description, tech, image_url, live_url, repo_url, sort_order, featured) VALUES
('Northwind Analytics', 'A real-time analytics dashboard for e-commerce operators with custom KPIs, cohort analysis, and exportable reports.', ARRAY['React','TypeScript','PostgreSQL','D3'], 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80', 'https://example.com', 'https://github.com', 1, true),
('Atlas CMS', 'Headless content platform with branching workflows, localization, and a visual schema builder used by editorial teams.', ARRAY['Node.js','GraphQL','MongoDB','Next.js'], 'https://images.unsplash.com/photo-1481487196290-c152efe083f5?w=1200&q=80', 'https://example.com', 'https://github.com', 2, true),
('Lumen Notes', 'Markdown-first note-taking app with bi-directional links, full-text search and offline-first sync.', ARRAY['React','Rust','SQLite'], 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=1200&q=80', 'https://example.com', 'https://github.com', 3, false),
('Field Kit', 'Mobile companion for landscape architects: GPS site mapping, plant database, and on-site quote generation.', ARRAY['React Native','Expo','Supabase'], 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80', 'https://example.com', 'https://github.com', 4, false);
