import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getDb,
  getFullWeddingPayload,
  extractYouTubeId,
  detectLocalAudioFile,
} from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PHOTOS_DIR = path.join(PUBLIC_DIR, 'assets', 'photos');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '15mb' }));

// Initialize SQLite DB on boot
getDb();

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'ankan-piu-wedding-api', database: 'sqlite' });
});

// Unified bootstrap payload from SQLite (settings + ceremonies + chapters + photos + audio)
app.get('/api/wedding', (_req, res) => {
  res.json(getFullWeddingPayload());
});

// Update wedding settings (couple names, wedding date, portrait, YouTube URL)
app.put('/api/wedding/settings', (req, res) => {
  const db = getDb();
  const current = db.prepare('SELECT * FROM wedding_settings WHERE id = 1').get();
  const b = req.body || {};

  const nextYoutubeUrl = typeof b.youtubeUrl === 'string' && b.youtubeUrl.trim()
    ? b.youtubeUrl.trim()
    : current.youtube_url;
  const parsedYtId = extractYouTubeId(b.youtubeId || nextYoutubeUrl) || current.youtube_id;

  db.prepare(`
    UPDATE wedding_settings
    SET groom_en = ?, bride_en = ?, groom_bn = ?, bride_bn = ?,
        groom_father_en = ?, groom_mother_en = ?, groom_sister_en = ?, groom_address_en = ?,
        groom_father_bn = ?, groom_mother_bn = ?, groom_sister_bn = ?, groom_address_bn = ?,
        bride_father_en = ?, bride_mother_en = ?, bride_address_en = ?,
        bride_father_bn = ?, bride_mother_bn = ?, bride_address_bn = ?,
        wedding_date_iso = ?, date_display_en = ?, date_display_bn = ?,
        hero_portrait = ?, youtube_id = ?, youtube_url = ?, updated_at = ?
    WHERE id = 1
  `).run(
    b.groomEn?.trim() || current.groom_en,
    b.brideEn?.trim() || current.bride_en,
    b.groomBn?.trim() || current.groom_bn,
    b.brideBn?.trim() || current.bride_bn,
    b.groomFatherEn?.trim() || current.groom_father_en,
    b.groomMotherEn?.trim() || current.groom_mother_en,
    b.groomSisterEn?.trim() || current.groom_sister_en,
    b.groomAddressEn?.trim() || current.groom_address_en,
    b.groomFatherBn?.trim() || current.groom_father_bn,
    b.groomMotherBn?.trim() || current.groom_mother_bn,
    b.groomSisterBn?.trim() || current.groom_sister_bn,
    b.groomAddressBn?.trim() || current.groom_address_bn,
    b.brideFatherEn?.trim() || current.bride_father_en,
    b.brideMotherEn?.trim() || current.bride_mother_en,
    b.brideAddressEn?.trim() || current.bride_address_en,
    b.brideFatherBn?.trim() || current.bride_father_bn,
    b.brideMotherBn?.trim() || current.bride_mother_bn,
    b.brideAddressBn?.trim() || current.bride_address_bn,
    b.weddingDateISO?.trim() || current.wedding_date_iso,
    b.dateDisplayEn?.trim() || current.date_display_en,
    b.dateDisplayBn?.trim() || current.date_display_bn,
    b.heroPortrait?.trim() || current.hero_portrait,
    parsedYtId,
    nextYoutubeUrl,
    new Date().toISOString()
  );

  res.json(getFullWeddingPayload());
});

// Database overview stats
app.get('/api/stats', (_req, res) => {
  const db = getDb();
  const rsvpTotals = db.prepare(`
    SELECT
      COUNT(*) AS totalRsvps,
      COALESCE(SUM(CASE WHEN attending = 'yes' THEN 1 ELSE 0 END), 0) AS attendingResponses,
      COALESCE(SUM(CASE WHEN attending = 'yes' THEN guests ELSE 0 END), 0) AS totalGuests
    FROM rsvps
  `).get();
  const photoCount = db.prepare('SELECT COUNT(*) AS cnt FROM photos').get().cnt;
  const ceremonyCount = db.prepare('SELECT COUNT(*) AS cnt FROM ceremonies').get().cnt;

  res.json({
    ...rsvpTotals,
    totalPhotos: photoCount,
    totalCeremonies: ceremonyCount,
  });
});

// Ceremonies CRUD
app.get('/api/ceremonies', (_req, res) => {
  res.json({ ceremonies: getFullWeddingPayload().ceremonies });
});

app.put('/api/ceremonies/:id', (req, res) => {
  const db = getDb();
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM ceremonies WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Ceremony not found.' });
  }
  const b = req.body || {};

  db.prepare(`
    UPDATE ceremonies
    SET name_en = ?, name_bn = ?, tag_en = ?, tag_bn = ?,
        date_en = ?, date_bn = ?, time_en = ?, time_bn = ?,
        venue_en = ?, venue_bn = ?, dress_en = ?, dress_bn = ?,
        description_en = ?, description_bn = ?, map_url = ?, icon = ?
    WHERE id = ?
  `).run(
    b.nameEn ?? existing.name_en,
    b.nameBn ?? existing.name_bn,
    b.tagEn ?? existing.tag_en,
    b.tagBn ?? existing.tag_bn,
    b.dateEn ?? existing.date_en,
    b.dateBn ?? existing.date_bn,
    b.timeEn ?? existing.time_en,
    b.timeBn ?? existing.time_bn,
    b.venueEn ?? existing.venue_en,
    b.venueBn ?? existing.venue_bn,
    b.dressEn ?? existing.dress_en,
    b.dressBn ?? existing.dress_bn,
    b.descriptionEn ?? existing.description_en,
    b.descriptionBn ?? existing.description_bn,
    b.mapUrl ?? existing.map_url,
    b.icon ?? existing.icon,
    id
  );

  res.json({ ceremonies: getFullWeddingPayload().ceremonies });
});

// Gallery & Chapters CRUD
app.get('/api/gallery', (_req, res) => {
  const payload = getFullWeddingPayload();
  const photosMap = {};
  for (const ch of payload.chapters) {
    photosMap[ch.year] = ch.photos;
  }
  res.json({
    years: payload.chapters.map((c) => c.year),
    chapters: payload.chapters,
    photos: photosMap,
  });
});

app.put('/api/gallery/chapters/:year', (req, res) => {
  const db = getDb();
  const { year } = req.params;
  const existing = db.prepare('SELECT * FROM journey_chapters WHERE year = ?').get(year);
  if (!existing) {
    return res.status(404).json({ error: 'Chapter year not found.' });
  }
  const b = req.body || {};

  db.prepare(`
    UPDATE journey_chapters
    SET title_en = ?, title_bn = ?, date_label_en = ?, date_label_bn = ?,
        caption_en = ?, caption_bn = ?
    WHERE year = ?
  `).run(
    b.titleEn ?? existing.title_en,
    b.titleBn ?? existing.title_bn,
    b.dateLabelEn ?? existing.date_label_en,
    b.dateLabelBn ?? existing.date_label_bn,
    b.captionEn ?? existing.caption_en,
    b.captionBn ?? existing.caption_bn,
    year
  );

  res.json({ chapters: getFullWeddingPayload().chapters });
});

// Upload a photo (base64 data URL) into /public/assets/photos/<year>/ and save in SQLite
app.post('/api/gallery/photos', (req, res) => {
  const db = getDb();
  const { year, filename, dataUrl, captionEn = '', captionBn = '' } = req.body || {};

  const chapter = db.prepare('SELECT year FROM journey_chapters WHERE year = ?').get(String(year));
  if (!chapter) {
    return res.status(400).json({ error: 'Valid year (2023, 2024, 2025, 2026) is required.' });
  }
  if (!dataUrl || typeof dataUrl !== 'string') {
    return res.status(400).json({ error: 'Image dataUrl is required.' });
  }

  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i);
  if (!match) {
    return res.status(400).json({ error: 'Only PNG, JPG, and WEBP base64 images are supported.' });
  }

  const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  const safeBase = (filename || `memory-${Date.now()}`)
    .replace(/\.[^/.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 40);
  const finalName = `${safeBase}-${Date.now().toString().slice(-5)}.${ext}`;
  const yearDir = path.join(PHOTOS_DIR, String(year));
  if (!fs.existsSync(yearDir)) {
    fs.mkdirSync(yearDir, { recursive: true });
  }

  const filePath = path.join(yearDir, finalName);
  fs.writeFileSync(filePath, Buffer.from(match[2], 'base64'));

  const id = `${year}-${finalName}`;
  const src = `/assets/photos/${year}/${encodeURIComponent(finalName)}`;
  const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS maxOrd FROM photos WHERE year = ?').get(String(year)).maxOrd;

  db.prepare(`
    INSERT INTO photos (id, year, filename, src, caption_en, caption_bn, sort_order, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, String(year), finalName, src, captionEn.trim(), captionBn.trim(), maxOrder + 1, new Date().toISOString());

  res.status(201).json({
    photo: { id, year: String(year), filename: finalName, src, captionEn, captionBn },
    chapters: getFullWeddingPayload().chapters,
  });
});

app.delete('/api/gallery/photos/:id', (req, res) => {
  const db = getDb();
  const { id } = req.params;
  const photo = db.prepare('SELECT * FROM photos WHERE id = ?').get(id);
  if (!photo) {
    return res.status(404).json({ error: 'Photo not found.' });
  }

  db.prepare('DELETE FROM photos WHERE id = ?').run(id);
  const diskPath = path.join(PHOTOS_DIR, photo.year, photo.filename);
  if (fs.existsSync(diskPath)) {
    try {
      fs.unlinkSync(diskPath);
    } catch {
      // ignore disk cleanup error
    }
  }

  res.json({ deleted: id, chapters: getFullWeddingPayload().chapters });
});

// Audio configuration endpoint
app.get('/api/audio', (_req, res) => {
  const payload = getFullWeddingPayload();
  const localFile = payload.audio.localSrc || detectLocalAudioFile();
  res.json({
    mode: localFile ? 'local' : 'youtube',
    localSrc: localFile,
    youtubeId: payload.settings.youtubeId,
    youtubeUrl: payload.settings.youtubeUrl,
  });
});

// RSVP & Blessings CRUD (SQLite)
app.get('/api/rsvp', (req, res) => {
  const db = getDb();
  const includeContact = req.query.admin === '1';
  const rows = db.prepare('SELECT * FROM rsvps ORDER BY created_at DESC').all();

  const rsvps = rows.map((row) => {
    let events = [];
    try {
      events = JSON.parse(row.events_json || '[]');
    } catch {
      events = [];
    }
    const base = {
      id: row.id,
      name: row.name,
      attending: row.attending,
      guests: row.guests,
      events,
      message: row.message,
      createdAt: row.created_at,
    };
    return includeContact ? { ...base, contact: row.contact } : base;
  });

  res.json({ rsvps });
});

app.post('/api/rsvp', (req, res) => {
  const db = getDb();
  const { name, contact = '', attending = 'yes', guests = 1, events = [], message = '' } = req.body || {};

  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Guest name is required.' });
  }

  const normalizedAttending = attending === 'no' ? 'no' : 'yes';
  const parsedGuests = normalizedAttending === 'yes' ? Math.min(Math.max(Number(guests) || 1, 1), 15) : 0;
  const validEvents = normalizedAttending === 'yes' && Array.isArray(events)
    ? events.filter((e) => typeof e === 'string' && e.length <= 40)
    : [];

  const entry = {
    id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim().slice(0, 100),
    contact: typeof contact === 'string' ? contact.trim().slice(0, 100) : '',
    attending: normalizedAttending,
    guests: parsedGuests,
    events: validEvents,
    message: typeof message === 'string' ? message.trim().slice(0, 600) : '',
    createdAt: new Date().toISOString(),
  };

  db.prepare(`
    INSERT INTO rsvps (id, name, contact, attending, guests, events_json, message, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    entry.id,
    entry.name,
    entry.contact,
    entry.attending,
    entry.guests,
    JSON.stringify(entry.events),
    entry.message,
    entry.createdAt
  );

  const { contact: _hidden, ...publicEntry } = entry;
  return res.status(201).json({ rsvp: publicEntry });
});

app.delete('/api/rsvp/:id', (req, res) => {
  const db = getDb();
  const { id } = req.params;
  const info = db.prepare('DELETE FROM rsvps WHERE id = ?').run(id);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'RSVP not found.' });
  }
  res.json({ deleted: id });
});

// Serve static assets from public and built dist in production
app.use(express.static(PUBLIC_DIR));
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Wedding server + SQLite DB running on http://localhost:${PORT}`);
});
