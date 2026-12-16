-- Optional PostgreSQL / Supabase schema matching server/schema.sql
-- Paste into Supabase SQL Editor if migrating from local SQLite (server/data/wedding.db).

CREATE TABLE IF NOT EXISTS wedding_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  groom_en TEXT NOT NULL,
  bride_en TEXT NOT NULL,
  groom_bn TEXT NOT NULL,
  bride_bn TEXT NOT NULL,
  groom_father_en TEXT NOT NULL DEFAULT 'Sanat Pal',
  groom_mother_en TEXT NOT NULL DEFAULT 'Jharna Pal',
  groom_sister_en TEXT NOT NULL DEFAULT 'Barsha Pal',
  groom_address_en TEXT NOT NULL DEFAULT 'Shyampur, Parshyampur, Hooghly',
  groom_father_bn TEXT NOT NULL DEFAULT 'সনৎ পাল',
  groom_mother_bn TEXT NOT NULL DEFAULT 'ঝর্ণা পাল',
  groom_sister_bn TEXT NOT NULL DEFAULT 'বর্ষা পাল',
  groom_address_bn TEXT NOT NULL DEFAULT 'শ্যামপুর, পারশ্যামপুর, হুগলি',
  bride_father_en TEXT NOT NULL DEFAULT 'Rabin Manna',
  bride_mother_en TEXT NOT NULL DEFAULT 'Mousumi Manna',
  bride_address_en TEXT NOT NULL DEFAULT 'Boroldangi, Parshyampur, Hooghly',
  bride_father_bn TEXT NOT NULL DEFAULT 'রবীন মান্না',
  bride_mother_bn TEXT NOT NULL DEFAULT 'মৌসুমী মান্না',
  bride_address_bn TEXT NOT NULL DEFAULT 'বড়লডাঙ্গি, পারশ্যামপুর, হুগলি',
  wedding_date_iso TIMESTAMPTZ NOT NULL,
  date_display_en TEXT NOT NULL,
  date_display_bn TEXT NOT NULL,
  hero_portrait TEXT NOT NULL,
  youtube_id TEXT NOT NULL,
  youtube_url TEXT NOT NULL,
  local_audio_src TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ceremonies (
  id TEXT PRIMARY KEY,
  icon TEXT NOT NULL DEFAULT 'sparkles',
  accent TEXT NOT NULL,
  map_url TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  tag_en TEXT NOT NULL,
  tag_bn TEXT NOT NULL,
  date_en TEXT NOT NULL,
  date_bn TEXT NOT NULL,
  time_en TEXT NOT NULL,
  time_bn TEXT NOT NULL,
  venue_en TEXT NOT NULL,
  venue_bn TEXT NOT NULL,
  dress_en TEXT NOT NULL,
  dress_bn TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_bn TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS journey_chapters (
  year TEXT PRIMARY KEY,
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  date_label_en TEXT NOT NULL,
  date_label_bn TEXT NOT NULL,
  caption_en TEXT NOT NULL,
  caption_bn TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS photos (
  id TEXT PRIMARY KEY,
  year TEXT NOT NULL REFERENCES journey_chapters(year) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  src TEXT NOT NULL,
  caption_en TEXT DEFAULT '',
  caption_bn TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rsvps (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  contact TEXT DEFAULT '',
  attending TEXT NOT NULL CHECK (attending IN ('yes', 'no')),
  guests INTEGER NOT NULL DEFAULT 1,
  events_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  message TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
