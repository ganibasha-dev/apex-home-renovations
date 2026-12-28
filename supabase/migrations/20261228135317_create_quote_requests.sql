/*
# Create quote_requests table

1. Plain-English explanation
- This table stores quote requests submitted through the "Get a Free Quote" form on the Apex Home Renovations website. Each row is one potential customer's inquiry.

2. New Tables
- `quote_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - customer's full name
  - `email` (text, not null) - customer's email address
  - `phone` (text, not null) - customer's phone number
  - `project_type` (text, not null) - the kind of renovation requested (kitchen, bathroom, exterior, other)
  - `budget` (text, nullable) - the customer's rough budget range
  - `message` (text, nullable) - free-form details about the project
  - `created_at` (timestamptz, defaults to now) - when the request was submitted

3. Modified Tables
- None.

4. Security changes
- Row Level Security is ENABLED on `quote_requests`.
- The website has no sign-in, so the browser runs as the `anon` role. Visitors may INSERT new quote requests, but there is deliberately NO select/update/delete policy: visitors can never read, change, or remove anyone's submissions.
- INSERT privilege is granted only to `anon` and `authenticated` (the roles the website can run as), only on the columns the form submits. `service_role` gets full access for any future back-office tooling.

5. Important notes
- No `user_id` column: this is a single-tenant, no-auth site form, per the bolt-database guidance.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  project_type text NOT NULL,
  budget text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, phone, project_type, budget, message) ON quote_requests TO anon, authenticated;
GRANT SELECT, DELETE ON quote_requests TO service_role;

DROP POLICY IF EXISTS "Anyone can submit a quote request" ON quote_requests;
CREATE POLICY "Anyone can submit a quote request"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
