-- Create the instruments table
CREATE TABLE IF NOT EXISTS instruments (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Insert some sample data into the table
INSERT INTO instruments (name)
VALUES
  ('violin'),
  ('viola'),
  ('cello'),
  ('guitar'),
  ('piano'),
  ('drums')
ON CONFLICT DO NOTHING;

-- Enable Row Level Security
ALTER TABLE instruments ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY IF NOT EXISTS "public can read instruments"
ON public.instruments
FOR SELECT TO anon
USING (true);

-- Create policy to allow authenticated users to insert
CREATE POLICY IF NOT EXISTS "authenticated can insert instruments"
ON public.instruments
FOR INSERT TO authenticated
WITH CHECK (true);

-- Create policy to allow authenticated users to update their own records
CREATE POLICY IF NOT EXISTS "authenticated can update instruments"
ON public.instruments
FOR UPDATE TO authenticated
USING (true)
WITH CHECK (true);

-- Create policy to allow authenticated users to delete
CREATE POLICY IF NOT EXISTS "authenticated can delete instruments"
ON public.instruments
FOR DELETE TO authenticated
USING (true);