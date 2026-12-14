# Sync setup (Supabase)

Korean Journey syncs progress between devices through one free Supabase
project. Sign-in is by a code sent to your email, so there is no password.

## 1. Create the project
1. Sign up at supabase.com and create a new project (Free plan). Any name and
   region (Singapore is closest to Indonesia). Save the database password it
   asks for somewhere safe; the app never needs it.

## 2. Create the table
Open **SQL Editor**, paste this, and press **Run**:

```sql
create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  state jsonb not null,
  rev bigint not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

create policy "read own progress" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own progress" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own progress" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update on public.progress to authenticated;
```

Each account can only read and change its own row.

## 3. Send a code instead of a link
**Authentication → Emails → Templates**. In both **Magic link or OTP** and
**Confirm sign up**, replace the body with:

```html
<h2>Kode masuk Korean Journey</h2>
<p>Ketik kode ini di aplikasi: <b>{{ .Token }}</b></p>
```

## 4. Copy two values into the app
**Project Settings → API Keys** (or the **Connect** button): copy the
**Project URL** and the **publishable key** (`sb_publishable_…`, or the older
`anon` key). Put them in `src/core/syncConfig.ts`. Both are meant to be public;
never put the `service_role`/secret key there.

## Notes
- Free projects pause after about a week with no activity. Studying most days
  keeps it awake. If it pauses, the app says so; open the Supabase dashboard
  and press **Resume project**. Nothing is lost.
- The built-in email sender only sends a few emails per hour, which is enough
  to sign in on each device once.
