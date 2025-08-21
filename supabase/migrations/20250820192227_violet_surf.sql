/*
  # Create slideshow images storage and management

  1. Storage
    - Create bucket for slideshow images
    - Set up RLS policies for admin access

  2. Database
    - Use existing photos table for image metadata
    - Add RLS policies for admin operations

  3. Security
    - Only authenticated users can upload/delete images
    - Public read access for displaying images
*/

-- Create storage bucket for slideshow images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('slideshow-images', 'slideshow-images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to slideshow images
CREATE POLICY "Public read access for slideshow images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'slideshow-images');

-- Allow authenticated users to upload slideshow images
CREATE POLICY "Authenticated users can upload slideshow images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'slideshow-images');

-- Allow authenticated users to delete slideshow images
CREATE POLICY "Authenticated users can delete slideshow images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'slideshow-images');

-- Update RLS policies for photos table to allow admin operations
CREATE POLICY "Authenticated users can insert photos"
ON photos FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can delete photos"
ON photos FOR DELETE
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can update photos"
ON photos FOR UPDATE
TO authenticated
USING (true);