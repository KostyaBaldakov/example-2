/*
  # Create leads table for safari landing page

  1. New Tables
    - `leads`
      - `id` (uuid, primary key)
      - `name` (text, required) - visitor name
      - `email` (text) - email address
      - `phone` (text) - phone number
      - `source` (text) - which form submitted (hero, pricing, final_cta, sticky)
      - `message` (text) - optional message
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `leads` table
    - Allow anonymous inserts (public form submissions)
    - Only authenticated users (admins) can select
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text DEFAULT '',
  phone text DEFAULT '',
  source text DEFAULT 'unknown',
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);
