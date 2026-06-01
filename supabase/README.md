# Supabase Setup Guide

This guide walks you through creating a Supabase project, running the database migrations, and connecting the app.

---

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign in (or create a free account).
2. Click **New project**.
3. Fill in:
   - **Organization** — select or create one.
   - **Project name** — e.g. `car-rental-morocco`.
   - **Database password** — choose a strong password and save it somewhere safe.
   - **Region** — pick the region closest to your users (e.g. `eu-west-1` for Morocco/Europe).
4. Click **Create new project** and wait ~2 minutes for provisioning.

---

## 2. Run the Migrations

Open the **SQL Editor** in your Supabase dashboard (left sidebar → SQL Editor → New query) and run each migration file **in order**:

### Step 1 — Create tables

Copy and paste the contents of `migrations/001_create_tables.sql` into the SQL editor and click **Run**.

This creates the four core tables:
- `profiles` — user accounts linked to Supabase Auth
- `cars` — rental car inventory
- `reservations` — booking records
- `notifications` — per-user event notifications

### Step 2 — Create the sign-up trigger

Copy and paste the contents of `migrations/002_create_trigger.sql` and click **Run**.

This installs a database trigger that automatically creates a `profiles` row whenever a new user signs up via Supabase Auth.

### Step 3 — Create the updated_at trigger

Copy and paste the contents of `migrations/003_create_updated_at_trigger.sql` and click **Run**.

This installs a trigger that keeps the `cars.updated_at` column current on every update.

### Step 4 — Configure Row-Level Security (RLS) policies

Copy and paste the contents of `migrations/004_rls_policies.sql` and click **Run**.

This enables RLS on all four tables and creates the access policies that enforce data isolation:
- **profiles** — users can read their own profile; admins can read and update all profiles.
- **cars** — public read for everyone (including guests); insert/update/delete restricted to admins.
- **reservations** — clients can read and insert their own; clients can cancel their own pending reservations; admins can read and update all.
- **notifications** — users can read and mark-as-read their own; service role inserts via triggers.

> **Important:** Run this migration after the tables and triggers are in place (steps 1–3). RLS policies reference the `profiles` table for admin checks, so the table must exist first.

---

## 3. (Optional) Load Sample Data

To populate the database with 5 sample cars for development and testing, run `seed.sql` in the SQL editor.

> **Note:** Do not run the seed file in production.

---

## 4. Get Your Project URL and Anon Key

1. In the Supabase dashboard, go to **Project Settings** (gear icon) → **API**.
2. Copy the following values:
   - **Project URL** — looks like `https://xxxxxxxxxxxxxxxxxxxx.supabase.co`
   - **anon / public key** — a long JWT string starting with `eyJ...`

---

## 5. Update the .env File

Open `car-rental-morocco/.env` (or copy `.env.example` to `.env`) and fill in the values:

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

> **Security note:** The anon key is safe to expose in the browser — it is a public key. Row-Level Security (RLS) policies on each table enforce data access rules server-side. Never put your `service_role` key in the frontend.

---

## 6. Enable Email Auth

1. In the Supabase dashboard, go to **Authentication** → **Providers**.
2. Ensure **Email** is enabled (it is by default).
3. For development, you may want to disable **Confirm email** under **Authentication** → **Settings** → **Email Auth** so you can sign up without email confirmation.

---

## 7. Create the car-images Storage Bucket

Car images are stored in a Supabase Storage bucket called `car-images`.

**Create the bucket via the Supabase dashboard:**

1. In the Supabase dashboard, click **Storage** in the left sidebar.
2. Click **New bucket**.
3. Set the **Name** to: `car-images`
4. Toggle **Public bucket** to **ON** — this allows car images to be publicly readable without authentication.
5. Click **Create bucket**.

> **Why public?** Car images are displayed to all visitors (including guests). Making the bucket public avoids the need to generate signed URLs for every image request.

**Apply the storage access policies:**

After creating the bucket, run migration 005 in the SQL Editor:

### Step 5 — Configure Storage policies

Copy and paste the contents of `migrations/005_storage_policies.sql` into the SQL editor and click **Run**.

This creates four storage policies on the `car-images` bucket:
- **Public read** — anyone (including unauthenticated guests) can view car images.
- **Admin-only upload** — only authenticated users with `role = 'admin'` can upload new images.
- **Admin-only update** — only authenticated admins can replace existing images.
- **Admin-only delete** — only authenticated admins can delete images.

> **Note:** Run this migration after migration 004 (RLS policies), since the storage policies reference the `profiles` table for admin role checks.

---

## 8. Next Steps

After completing the above:

- Run the app: `npm run dev` inside the `car-rental-morocco/` directory.
