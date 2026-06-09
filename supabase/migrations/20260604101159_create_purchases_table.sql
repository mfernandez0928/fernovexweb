/*
  # Create purchases table for Apex Karat EA

  1. New Tables
    - `purchases`
      - `id` (uuid, primary key) - Unique purchase identifier
      - `full_name` (text) - Customer's full name
      - `email` (text) - Customer's email address
      - `password_hash` (text) - Hashed password (stored for account purposes)
      - `trading_account_1` (text) - First MT5 trading account number
      - `trading_account_2` (text) - Second MT5 trading account number (optional)
      - `trading_account_3` (text) - Third MT5 trading account number (optional)
      - `trading_account_4` (text) - Fourth MT5 trading account number (optional)
      - `product` (text) - Product name (e.g. "Apex Karat")
      - `price` (integer) - Price in PHP centavos (450000 = ₱4,500.00)
      - `payment_proof_url` (text) - URL to uploaded payment proof image/PDF
      - `status` (text) - Purchase status: "pending", "approved", or "rejected"
      - `created_at` (timestamptz) - Purchase date/time

  2. Security
    - Enable RLS on `purchases` table
    - Add policy for service role to insert (edge function creates purchases)
    - Add policy for service role to select (edge function reads purchases for admin)
    - No public read/write access - all access through edge functions with service role key

  3. Important Notes
    - Passwords are hashed before storage, never stored in plain text
    - Trading accounts are optional fields (accounts 2-4)
    - Status defaults to "pending" - manual approval required by MarkDev
    - The EA is NEVER automatically provided - all purchases require manual review
*/

CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  password_hash text NOT NULL,
  trading_account_1 text NOT NULL DEFAULT '',
  trading_account_2 text DEFAULT '',
  trading_account_3 text DEFAULT '',
  trading_account_4 text DEFAULT '',
  product text NOT NULL DEFAULT 'Apex Karat',
  price integer NOT NULL DEFAULT 450000,
  payment_proof_url text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role can insert purchases"
  ON purchases FOR INSERT
  TO service_role
  WITH CHECK (true);

CREATE POLICY "Service role can read purchases"
  ON purchases FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can update purchases"
  ON purchases FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_purchases_email ON purchases(email);
CREATE INDEX IF NOT EXISTS idx_purchases_status ON purchases(status);
