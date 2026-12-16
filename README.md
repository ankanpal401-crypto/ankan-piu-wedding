# Ankan Pal & Piu Manna — শুভ বিবাহ (Bilingual Bengali Wedding Website)

An interactive, mobile-first, bilingual (**English & বাংলা**) wedding website crafted in a traditional **Bangali Biye** theme for **Ankan Pal & Piu Manna**.

---

## Features

- **3D Interactive Bengali Wedding Card (`InvitationCard`)**:
  - Ornate Benarasi crimson & zari gold gatefold invitation with hand-painted style **Alpona** corners, **Topor** wedding crest, **Prajapati** emblem, and **Mangal Ghat**.
  - Tapping the card unfolds it in 3D via Framer Motion and starts background wedding music inside the user gesture (autoplay-compliant on mobile & WhatsApp browsers).
- **Bilingual Switcher (`react-i18next`)**:
  - Seamless instant switching between **English** and **বাংলা** (`Noto Serif Bengali`, `Hind Siliguri`, `Playfair Display`, and `Cinzel` typography, including localized Bengali numerals `০–৯`).
- **Bangali Biye Aesthetic & Full-Page Animations**:
  - Ambient falling *Genda Phool* (marigold) & jasmine petals, golden zari scroll progress ribbon, swaying mango-leaf & marigold toran, and animated **Bangali Bor & Bou** artwork in the Hero & Host Dashboards.
- **Dedicated Milestone Sections & Year-by-Year Journey (2023–2026)**:
  - **Bride & Groom Families** (`Shyampur` & `Boroldangi`, `Parshyampur, Hooghly`) with Google Maps residence links.
  - **Making the First Promise**, **প্রথম ঘুরতে যাওয়া (First Outing)**, and **যেখানে তাকালে সমস্ত রাগ অভিমান দূর হয়ে যায়**.
  - **Our Journey (2023–2026)** chronological timeline gallery with year filters and full-screen lightbox.
- **Wedding Ceremonies & SQLite Database (`node:sqlite`)**:
  - Full Express + SQLite backend (`server/data/wedding.db` from `server/schema.sql`) storing settings, family info, ceremonies, chapters, photos, audio config, and guest RSVPs/blessings.
  - Includes a built-in **Host Database Manager** modal (`Manage Wedding Database` in the footer) and an optional PostgreSQL schema (`supabase/schema.sql`).

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS v4, Framer Motion, `react-i18next`, Lucide React
- **Backend & Database:** Node.js, Express, built-in `node:sqlite` (`DatabaseSync`)

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run in development (Vite :5173 + Express API :5000)
npm run dev

# 3. Or build & run production server on http://localhost:5000
npm run build
npm start
```

---

## Customization

- **Audio:** Defaults to the couple's YouTube Shorts track (`https://www.youtube.com/shorts/GfEnBA2dPPA`). Drop any `.mp3`, `.m4a`, `.wav`, or `.ogg` file into `public/assets/audio/` to switch automatically to local audio playback.
- **Photos:** Drop additional couple photos into `public/assets/photos/2023/`, `2024/`, `2025/`, or `2026/`, or upload directly via the **Host Database Manager** in the footer.
- **Wedding Details & Dates:** Edit directly in the **Host Database Manager** UI or in `src/data/weddingData.js` and `server/db.js`.
