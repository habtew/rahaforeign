/*
  # Create team members table

  1. New Tables
    - `team_members`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `role` (text, required)
      - `image_url` (text, required)
      - `email` (text, required)
      - `whatsapp` (text, required)
      - `bio` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `team_members` table
    - Add policy for public read access
    - Add policy for authenticated users to manage team members
*/

CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  image_url text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  bio text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Allow public read access to team members
CREATE POLICY "Allow public read access to team members"
  ON team_members
  FOR SELECT
  TO public
  USING (true);

-- Allow authenticated users to insert team members
CREATE POLICY "Allow authenticated users to insert team members"
  ON team_members
  FOR INSERT
  TO authenticated
  USING (true);

-- Allow authenticated users to update team members
CREATE POLICY "Allow authenticated users to update team members"
  ON team_members
  FOR UPDATE
  TO authenticated
  USING (true);

-- Allow authenticated users to delete team members
CREATE POLICY "Allow authenticated users to delete team members"
  ON team_members
  FOR DELETE
  TO authenticated
  USING (true);

-- Create storage bucket for team member images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('team-images', 'team-images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public access to team images
CREATE POLICY "Allow public access to team images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'team-images');

-- Allow authenticated users to upload team images
CREATE POLICY "Allow authenticated users to upload team images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'team-images');

-- Allow authenticated users to delete team images
CREATE POLICY "Allow authenticated users to delete team images"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'team-images');