# Netzwerk neu A2 — Interaktive Ausgabe

Standalone web app for **Netzwerk neu A2** (Kapitel 1–12 and Plattform 1–4, ready for offline use or GitHub Pages hosting with Supabase cross-device account sync).

## Folder Layout (Ready to Push as Repo Root)

- `index.html` — Start page: plan of the day, progress, chapter list, "Meine Liste", search over all chapters and Plattformen
- `Heute.html` — Today's Karteikarten of all chapters in one session, result of the day
- `Kapitel N v2.html`, `Plattform N.html` — Digital Edition (book pages, every exercise solvable on the page); `Kapitel N.html` — classic view
- `shared/today.js` + `.css` — Course order (`UNITS`), daily plan, tour bar that leads from exercise to exercise
- `shared/grammar-links.js` — Which exercise and test question belongs to which grammar rule
- `shared/chapters_meta.js` — Search index, generated from the chapter data
- `shared/cloud_config.js`, `shared/cloud_sync.js` — Supabase Authentication + Cross-Device Sync module
- `assets/` — Chapter illustrations (60 images) & `assets/audio/` (21 Klett MP3 audio tracks)
- `.nojekyll` + `.gitignore` — Static GitHub Pages configuration (deploy directly from branch `main /`)

---

## 1. Enable Cross-Device Account Login & Sync (Supabase Free Tier)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase dashboard and run:

```sql
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

grant select, insert, update, delete on public.user_progress to authenticated;

drop policy if exists "Users manage their own progress" on public.user_progress;

create policy "Users manage their own progress"
  on public.user_progress
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

3. Optional for instant sign-up without email verification during personal testing:
   - In Supabase **Authentication -> Providers -> Email**, turn off **Confirm email** (or leave it on to require email confirmation).
4. Copy your **Project URL** (`https://xxxx.supabase.co`) and **Anon Public Key** from **Project Settings -> API**:
   - Paste them into `shared/cloud_config.js` before uploading to GitHub (so every device you open already has the connection ready), **OR**
   - Enter them directly in the browser under **Cloud-Sync -> Supabase-Verbindung einrichten**.

### How devices are merged

- Every exercise, word, card and list entry is merged on its own; the older device doesn't overwrite the newer one. If both changed the same exercise, a solved result wins.
- Results of the chapter tests are synced. The plan of the day stays on the device.
- Several accounts on one device stay separate: signing out saves the account's progress and removes it from the device.
- Progress made without an account is only added to an account after the question "Ist das Ihr Lernstand?".

---

## 2. Publish to GitHub Pages

Upload all files inside `Netzwerk Interactive/` as the root of a GitHub repository (branch `main`):

1. On GitHub, create a new repository (e.g. `netzwerk-neu-a2`).
2. Upload the contents of `Netzwerk Interactive/` (including `.nojekyll`, all `*.html` files, `shared/`, `assets/`).
3. In your repository on GitHub, open **Settings -> Pages -> Build and deployment -> Source** and select **Deploy from a branch -> main / (root)**.
4. Open the generated `https://<username>.github.io/<repo>/` URL on your phone, tablet, or PC, click **Anmelden / Konto erstellen**, and your solved exercises, notes, flags, homework, SRS flashcards, and Can-Do checkboxes sync automatically across all devices.
