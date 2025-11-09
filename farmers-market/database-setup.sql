-- Database Setup Instructions for Lokal Harvest Farmers Market
-- Run these SQL commands in your Supabase SQL Editor

-- ============================================
-- 1. Ensure Application table has status column
-- ============================================
-- If the column doesn't exist, add it:
ALTER TABLE "Application" 
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';

-- Update existing records to have pending status
UPDATE "Application" 
SET status = 'pending' 
WHERE status IS NULL;

-- ============================================
-- 2. Ensure Farmers table exists with proper structure
-- ============================================
-- If the Farmers table doesn't have these columns, add them:
ALTER TABLE "Farmers" 
ADD COLUMN IF NOT EXISTS name TEXT;

ALTER TABLE "Farmers" 
ADD COLUMN IF NOT EXISTS image_url TEXT;

ALTER TABLE "Farmers" 
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- For future: Add sales tracking column (not implemented yet)
-- ALTER TABLE "Farmers" 
-- ADD COLUMN IF NOT EXISTS sales_total DECIMAL DEFAULT 0;

-- ============================================
-- 3. Row Level Security Policies
-- ============================================

-- Application table policies (already set up, but here for reference)
ALTER TABLE "Application" ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert applications
CREATE POLICY IF NOT EXISTS "Enable insert for anonymous users" ON "Application"
FOR INSERT 
TO anon, authenticated
WITH CHECK (true);

-- Allow authenticated users (admins) to read all applications
CREATE POLICY IF NOT EXISTS "Enable read for authenticated users" ON "Application"
FOR SELECT 
TO authenticated
USING (true);

-- Allow authenticated users (admins) to update applications
CREATE POLICY IF NOT EXISTS "Enable update for authenticated users" ON "Application"
FOR UPDATE
TO authenticated
USING (true);

-- Farmers table policies
ALTER TABLE "Farmers" ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read approved farmers
CREATE POLICY IF NOT EXISTS "Enable read for all users" ON "Farmers"
FOR SELECT 
TO anon, authenticated
USING (true);

-- Only authenticated users (admins) can insert farmers
CREATE POLICY IF NOT EXISTS "Enable insert for authenticated users" ON "Farmers"
FOR INSERT
TO authenticated
WITH CHECK (true);

-- ============================================
-- 4. Storage bucket policies
-- ============================================
-- Make sure the supplier_images bucket allows public uploads and reads

-- Allow anyone to upload images
CREATE POLICY IF NOT EXISTS "Allow public uploads" ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'supplier_images');

-- Allow anyone to read images
CREATE POLICY IF NOT EXISTS "Allow public reads" ON storage.objects
FOR SELECT
USING (bucket_id = 'supplier_images');

-- ============================================
-- 5. Create an admin user (Important!)
-- ============================================
-- Go to Authentication > Users in Supabase Dashboard
-- Click "Add User" and create an admin account
-- Example:
--   Email: admin@lokalharvest.com
--   Password: (choose a strong password)

-- ============================================
-- DONE! Your database is now configured.
-- ============================================

-- Next steps:
-- 1. Create an admin user in Supabase Auth
-- 2. Test the farmer application form at /apply
-- 3. Login to admin dashboard at /admin/login
-- 4. Approve farmers and they will appear on homepage!
