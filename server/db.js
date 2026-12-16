import { DatabaseSync } from 'node:sqlite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = process.env.DB_PATH ? path.resolve(process.env.DB_PATH) : path.join(DATA_DIR, 'wedding.db');
const DB_DIR = path.dirname(DB_PATH);
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');
const LEGACY_RSVP_FILE = path.join(DATA_DIR, 'rsvps.json');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PHOTOS_DIR = path.join(PUBLIC_DIR, 'assets', 'photos');
const AUDIO_DIR = path.join(PUBLIC_DIR, 'assets', 'audio');

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const AUDIO_EXTENSIONS = new Set(['.mp3', '.m4a', '.wav', '.ogg']);

let dbInstance = null;

export function getDb() {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');
  db.exec(schemaSql);

  migrateWeddingSettingsColumns(db);

  dbInstance = db;
  seedDatabase(db);
  syncPhotosFromDisk(db);
  return db;
}

function migrateWeddingSettingsColumns(db) {
  const existingCols = new Set(
    db.prepare('PRAGMA table_info(wedding_settings)').all().map((col) => col.name)
  );

  const additions = [
    ['groom_father_en', "TEXT NOT NULL DEFAULT 'Sanat Pal'"],
    ['groom_mother_en', "TEXT NOT NULL DEFAULT 'Jharna Pal'"],
    ['groom_sister_en', "TEXT NOT NULL DEFAULT 'Barsha Pal'"],
    ['groom_address_en', "TEXT NOT NULL DEFAULT 'Shyampur, Parshyampur, Hooghly'"],
    ['groom_father_bn', "TEXT NOT NULL DEFAULT 'সনৎ পাল'"],
    ['groom_mother_bn', "TEXT NOT NULL DEFAULT 'ঝর্ণা পাল'"],
    ['groom_sister_bn', "TEXT NOT NULL DEFAULT 'বর্ষা পাল'"],
    ['groom_address_bn', "TEXT NOT NULL DEFAULT 'শ্যামপুর, পারশ্যামপুর, হুগলি'"],
    ['bride_father_en', "TEXT NOT NULL DEFAULT 'Rabin Manna'"],
    ['bride_mother_en', "TEXT NOT NULL DEFAULT 'Mousumi Manna'"],
    ['bride_address_en', "TEXT NOT NULL DEFAULT 'Boroldangi, Parshyampur, Hooghly'"],
    ['bride_father_bn', "TEXT NOT NULL DEFAULT 'রবীন মান্না'"],
    ['bride_mother_bn', "TEXT NOT NULL DEFAULT 'মৌসুমী মান্না'"],
    ['bride_address_bn', "TEXT NOT NULL DEFAULT 'বড়লডাঙ্গি, পারশ্যামপুর, হুগলি'"],
  ];

  for (const [col, def] of additions) {
    if (!existingCols.has(col)) {
      db.exec(`ALTER TABLE wedding_settings ADD COLUMN ${col} ${def}`);
    }
  }
}

function seedDatabase(db) {
  const now = new Date().toISOString();

  // 1. Seed wedding_settings
  const settingsCount = db.prepare('SELECT COUNT(*) AS cnt FROM wedding_settings').get().cnt;
  if (settingsCount === 0) {
    db.prepare(`
      INSERT INTO wedding_settings (
        id, groom_en, bride_en, groom_bn, bride_bn,
        groom_father_en, groom_mother_en, groom_sister_en, groom_address_en,
        groom_father_bn, groom_mother_bn, groom_sister_bn, groom_address_bn,
        bride_father_en, bride_mother_en, bride_address_en,
        bride_father_bn, bride_mother_bn, bride_address_bn,
        wedding_date_iso, date_display_en, date_display_bn,
        hero_portrait, youtube_id, youtube_url, local_audio_src, updated_at
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'Ankan Pal',
      'Piu Manna',
      'অঙ্কন পাল',
      'পিউ মান্না',
      'Sanat Pal',
      'Jharna Pal',
      'Barsha Pal',
      'Shyampur, Parshyampur, Hooghly',
      'সনৎ পাল',
      'ঝর্ণা পাল',
      'বর্ষা পাল',
      'শ্যামপুর, পারশ্যামপুর, হুগলি',
      'Rabin Manna',
      'Mousumi Manna',
      'Boroldangi, Parshyampur, Hooghly',
      'রবীন মান্না',
      'মৌসুমী মান্না',
      'বড়লডাঙ্গি, পারশ্যামপুর, হুগলি',
      '2027-02-14T19:30:00+05:30',
      '14 February 2027 • Hooghly, West Bengal',
      '১৪ই ফেব্রুয়ারি, ২০২৭ • হুগলি, পশ্চিমবঙ্গ',
      '/assets/photos/2026/2.jpg',
      'GfEnBA2dPPA',
      'https://www.youtube.com/shorts/GfEnBA2dPPA',
      null,
      now
    );
  }

  // 2. Seed ceremonies
  const ceremoniesCount = db.prepare('SELECT COUNT(*) AS cnt FROM ceremonies').get().cnt;
  if (ceremoniesCount === 0) {
    const insertCeremony = db.prepare(`
      INSERT INTO ceremonies (
        id, icon, accent, map_url,
        name_en, name_bn, tag_en, tag_bn,
        date_en, date_bn, time_en, time_bn,
        venue_en, venue_bn, dress_en, dress_bn,
        description_en, description_bn, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedCeremonies = [
      [
        'gayeHolud',
        'sun',
        'from-amber-500/20 to-yellow-500/10 border-amber-400/40',
        'https://maps.google.com/?q=Parshyampur,+Hooghly,+West+Bengal',
        'Gaye Holud & Ashirbaad',
        'গায়ে হলুদ ও আশীর্বাদ',
        'গায়ে হলুদ ও আশীর্বাদ',
        'প্রভাতী মাঙ্গলিক পর্ব',
        'Saturday, 13 February 2027',
        'শনিবার, ১৩ই ফেব্রুয়ারি, ২০২৭',
        '10:30 AM Onwards',
        'সকাল ১০:৩০ টা থেকে',
        'Shyampur & Boroldangi Residence, Parshyampur, Hooghly',
        'শ্যামপুর ও বড়লডাঙ্গি আবাস প্রাঙ্গণ, পারশ্যামপুর, হুগলি',
        'Shades of Haldi Yellow, Marigold & White',
        'হলুদ, বাসন্তী ও সাদা ঐতিহ্যবাহী পোশাক',
        'Turmeric blessings, Shankha-Uludhwani, joyful songs, and festive morning warmth.',
        'হলুদের ছোঁয়া, শঙ্খধ্বনি, উলুধ্বনি এবং পরিবারের সবার আনন্দ-মুখর আশীর্বাদ।',
        1,
      ],
      [
        'biye',
        'flame',
        'from-rose-900/15 to-amber-500/10 border-[#D4AF37]/50',
        'https://maps.google.com/?q=Boroldangi,+Parshyampur,+Hooghly,+West+Bengal',
        'Shubho Bibaho (Wedding Ceremony)',
        'শুভ বিবাহ',
        'শুভ বিবাহ ও মালাবদল',
        'শুভদৃষ্টি, মালাবদল ও সিঁদুরদান',
        'Sunday, 14 February 2027',
        'রবিবার, ১৪ই ফেব্রুয়ারি, ২০২৭',
        '7:30 PM (Godhuli Lagna)',
        'সন্ধ্যা ৭:৩০ টা (গোধূলি লগ্ন)',
        'Boroldangi, Parshyampur, Hooghly, West Bengal',
        'বড়লডাঙ্গি, পারশ্যামপুর, হুগলি, পশ্চিমবঙ্গ',
        'Traditional Bengali Ethnic • Crimson & Gold',
        'বাঙালি ঐতিহ্যবাহী • লাল ও সোনালী',
        'Subho Drishti, Mala Badal, Saat Paak, and Sindoor Daan beneath the floral Chhadnatala.',
        'সানাইয়ের সুরে ছাঁদনাতলায় শুভদৃষ্টি, মালাবদল, সাতপাক এবং সিঁদুরদানের পবিত্র লগ্ন।',
        2,
      ],
      [
        'bouBhat',
        'sparkles',
        'from-amber-600/15 to-rose-800/10 border-[#D4AF37]/40',
        'https://maps.google.com/?q=Shyampur,+Parshyampur,+Hooghly,+West+Bengal',
        'Bou Bhat & Reception Feast',
        'বৌভাত ও প্রীতিভোজ',
        'বৌভাত ও প্রীতিভোজ',
        'নবদম্পতির অভ্যর্থনা',
        'Tuesday, 16 February 2027',
        'মঙ্গলবার, ১৬ই ফেব্রুয়ারি, ২০২৭',
        '7:00 PM Onwards',
        'সন্ধ্যা ৭:০০ টা থেকে',
        'Shyampur, Parshyampur, Hooghly, West Bengal',
        'শ্যামপুর, পারশ্যামপুর, হুগলি, পশ্চিমবঙ্গ',
        'Festive Silk, Banarasi & Indo-Western',
        'উৎসবের সিল্ক, বেনারসি ও ইন্দো-ওয়েস্টার্ন',
        'An evening of music, warm conversations, and a grand traditional Bengali feast celebrating the newlyweds.',
        'নবদম্পতিকে আশীর্বাদ, মিষ্টি আড্ডা এবং ঐতিহ্যবাহী বাঙালি ভোজের আনন্দময় সন্ধ্যা।',
        3,
      ],
    ];

    for (const row of seedCeremonies) {
      insertCeremony.run(...row);
    }
  }

  // 3. Seed journey_chapters (2023 - 2026)
  const chaptersCount = db.prepare('SELECT COUNT(*) AS cnt FROM journey_chapters').get().cnt;
  if (chaptersCount === 0) {
    const insertChapter = db.prepare(`
      INSERT INTO journey_chapters (
        year, title_en, title_bn, date_label_en, date_label_bn, caption_en, caption_bn, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedChapters = [
      [
        '2023',
        'Where Our Story Began',
        'যেখানে গল্পের শুরু',
        'October 18, 2023 • Bhawanipur, West Bengal',
        '১৮ই অক্টোবর, ২০২৩ • ভবানীপুর, পশ্চিমবঙ্গ',
        'An October afternoon in Bhawanipur, draped in festive crimson and shy smiles — the beginning of everything beautiful.',
        '২০২৩-এর অক্টোবরের এক দুপুরে ভবানীপুরে লাল শাড়ি আর লাজুক হাসিতে লেখা আমাদের প্রথম অধ্যায়।',
        1,
      ],
      [
        '2024',
        'Springtide & Promises',
        'বসন্ত ও প্রতিশ্রুতি',
        'February 14, 2024 • Saraswati Puja & Valentine’s Day',
        '১৪ই ফেব্রুয়ারি, ২০২৪ • সরস্বতী পুজো ও ভালোবাসা দিবস',
        'Saraswati Puja and Valentine’s Day entwined — golden sunlight, mehendi on her hands, and a bond growing deeper.',
        'সরস্বতী পুজো ও ভালোবাসা দিবসের সোনালী রোদ, হাতে মেহেন্দি আর আরও গভীর হওয়া এক অনুভূতি।',
        2,
      ],
      [
        '2025',
        'Draped in Celebration',
        'উৎসবের রঙে একসাথে',
        'February 3, 2025 • Spring Blooms',
        '৩রা ফেব্রুয়ারি, ২০২৫ • বসন্তের সাজে',
        'Another February of laughter, crimson silk, and quiet certainty that home was always wherever we stood together.',
        'আরেকটি ফেব্রুয়ারির হাসি, লাল বেনারসির সাজ আর নিশ্চিন্ত বিশ্বাস — পাশাপাশি থাকাই আমাদের আসল ঠিকানা।',
        3,
      ],
      [
        '2026',
        'Ready for Forever',
        'চিরদিনের পথে পাড়ি',
        'January 23, 2026 • Stepping Into Forever',
        '২৩শে জানুয়ারি, ২০২৬ • চিরদিনের পথে একসাথে',
        'Four years of growing side by side, turning a cherished love story into an eternal Bengali wedding tale.',
        'চার বছরের ভালোবাসা ও ভরসার পথ পেরিয়ে আজ আমরা একসাথে জীবনের নতুন অধ্যায় শুরু করতে চলেছি।',
        4,
      ],
    ];

    for (const row of seedChapters) {
      insertChapter.run(...row);
    }
  }

  // 4. Seed or migrate rsvps
  const rsvpCount = db.prepare('SELECT COUNT(*) AS cnt FROM rsvps').get().cnt;
  if (rsvpCount === 0) {
    let initialRsvps = [];
    if (fs.existsSync(LEGACY_RSVP_FILE)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(LEGACY_RSVP_FILE, 'utf8'));
        if (Array.isArray(parsed)) initialRsvps = parsed;
      } catch {
        initialRsvps = [];
      }
    }

    if (initialRsvps.length === 0) {
      initialRsvps = [
        {
          id: 'seed-1',
          name: 'Subhajit & Moumita',
          contact: '',
          attending: 'yes',
          guests: 2,
          events: ['gayeHolud', 'biye', 'bouBhat'],
          message:
            'Heartiest congratulations Ankan & Piu! Wishing you a lifetime of laughter, love, and togetherness.',
          createdAt: '2026-12-10T10:30:00.000Z',
        },
        {
          id: 'seed-2',
          name: 'সৌম্যজিৎ ও পরিবার',
          contact: '',
          attending: 'yes',
          guests: 3,
          events: ['biye', 'bouBhat'],
          message:
            'অঙ্কন ও পিউয়ের নতুন জীবনের পথচলা সুন্দর ও মঙ্গলময় হোক — অনেক অনেক শুভেচ্ছা ও ভালোবাসা!',
          createdAt: '2026-12-12T14:15:00.000Z',
        },
      ];
    }

    const insertRsvp = db.prepare(`
      INSERT OR IGNORE INTO rsvps (id, name, contact, attending, guests, events_json, message, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of initialRsvps) {
      insertRsvp.run(
        item.id || `seed-${Date.now()}`,
        item.name || 'Guest',
        item.contact || '',
        item.attending === 'no' ? 'no' : 'yes',
        Number(item.guests) || 0,
        JSON.stringify(Array.isArray(item.events) ? item.events : []),
        item.message || '',
        item.createdAt || now
      );
    }
  }
}

export function syncPhotosFromDisk(db) {
  const chapters = db.prepare('SELECT year FROM journey_chapters ORDER BY sort_order ASC').all();
  const insertPhoto = db.prepare(`
    INSERT OR IGNORE INTO photos (id, year, filename, src, caption_en, caption_bn, sort_order, created_at)
    VALUES (?, ?, ?, ?, '', '', ?, ?)
  `);

  const now = new Date().toISOString();
  for (const { year } of chapters) {
    const yearDir = path.join(PHOTOS_DIR, year);
    if (!fs.existsSync(yearDir)) continue;
    const files = fs
      .readdirSync(yearDir)
      .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    files.forEach((file, idx) => {
      const id = `${year}-${file}`;
      const src = `/assets/photos/${year}/${encodeURIComponent(file)}`;
      insertPhoto.run(id, year, file, src, idx + 1, now);
    });
  }

  // Remove first-promise photo from 2023 chapter if previously moved to its own section
  db.prepare("DELETE FROM photos WHERE id = '2023-2.jpg'").run();
}

export function detectLocalAudioFile() {
  if (!fs.existsSync(AUDIO_DIR)) return null;
  const files = fs
    .readdirSync(AUDIO_DIR)
    .filter((file) => AUDIO_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort();
  if (files.length === 0) return null;
  return `/assets/audio/${encodeURIComponent(files[0])}`;
}

export function getFullWeddingPayload() {
  const db = getDb();
  syncPhotosFromDisk(db);

  const settings = db.prepare('SELECT * FROM wedding_settings WHERE id = 1').get();
  const ceremonies = db.prepare('SELECT * FROM ceremonies ORDER BY sort_order ASC').all();
  const chapters = db.prepare('SELECT * FROM journey_chapters ORDER BY sort_order ASC').all();
  const photos = db.prepare('SELECT * FROM photos ORDER BY year ASC, sort_order ASC, created_at ASC').all();

  const localAudio = settings.local_audio_src || detectLocalAudioFile();

  const photosByYear = {};
  for (const ch of chapters) {
    photosByYear[ch.year] = [];
  }
  for (const p of photos) {
    if (!photosByYear[p.year]) photosByYear[p.year] = [];
    photosByYear[p.year].push({
      id: p.id,
      year: p.year,
      filename: p.filename,
      src: p.src,
      captionEn: p.caption_en,
      captionBn: p.caption_bn,
    });
  }

  return {
    settings: {
      groomEn: settings.groom_en,
      brideEn: settings.bride_en,
      groomBn: settings.groom_bn,
      brideBn: settings.bride_bn,
      groomFatherEn: settings.groom_father_en,
      groomMotherEn: settings.groom_mother_en,
      groomSisterEn: settings.groom_sister_en,
      groomAddressEn: settings.groom_address_en,
      groomFatherBn: settings.groom_father_bn,
      groomMotherBn: settings.groom_mother_bn,
      groomSisterBn: settings.groom_sister_bn,
      groomAddressBn: settings.groom_address_bn,
      brideFatherEn: settings.bride_father_en,
      brideMotherEn: settings.bride_mother_en,
      brideAddressEn: settings.bride_address_en,
      brideFatherBn: settings.bride_father_bn,
      brideMotherBn: settings.bride_mother_bn,
      brideAddressBn: settings.bride_address_bn,
      weddingDateISO: settings.wedding_date_iso,
      dateDisplayEn: settings.date_display_en,
      dateDisplayBn: settings.date_display_bn,
      heroPortrait: settings.hero_portrait,
      youtubeId: settings.youtube_id,
      youtubeUrl: settings.youtube_url,
      localAudioSrc: localAudio,
    },
    audio: {
      mode: localAudio ? 'local' : 'youtube',
      localSrc: localAudio,
      youtubeId: settings.youtube_id,
      youtubeUrl: settings.youtube_url,
    },
    ceremonies: ceremonies.map((c) => ({
      id: c.id,
      icon: c.icon,
      accent: c.accent,
      mapUrl: c.map_url,
      nameEn: c.name_en,
      nameBn: c.name_bn,
      tagEn: c.tag_en,
      tagBn: c.tag_bn,
      dateEn: c.date_en,
      dateBn: c.date_bn,
      timeEn: c.time_en,
      timeBn: c.time_bn,
      venueEn: c.venue_en,
      venueBn: c.venue_bn,
      dressEn: c.dress_en,
      dressBn: c.dress_bn,
      descriptionEn: c.description_en,
      descriptionBn: c.description_bn,
      sortOrder: c.sort_order,
    })),
    chapters: chapters.map((ch) => ({
      year: ch.year,
      titleEn: ch.title_en,
      titleBn: ch.title_bn,
      dateLabelEn: ch.date_label_en,
      dateLabelBn: ch.date_label_bn,
      captionEn: ch.caption_en,
      captionBn: ch.caption_bn,
      photos: photosByYear[ch.year] || [],
    })),
  };
}

export function extractYouTubeId(input) {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.pathname.startsWith('/shorts/')) {
      return url.pathname.split('/')[2] || null;
    }
    if (url.searchParams.get('v')) {
      return url.searchParams.get('v');
    }
    if (url.hostname === 'youtu.be') {
      return url.pathname.slice(1) || null;
    }
  } catch {
    return null;
  }
  return null;
}
