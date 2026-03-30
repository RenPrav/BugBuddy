
CREATE TABLE public.bugs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  technology TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'Medium',
  status TEXT NOT NULL DEFAULT 'Open',
  solution TEXT,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  deadline DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.bugs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all select" ON public.bugs FOR SELECT USING (true);
CREATE POLICY "Allow all insert" ON public.bugs FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all update" ON public.bugs FOR UPDATE USING (true);
CREATE POLICY "Allow all delete" ON public.bugs FOR DELETE USING (true);
