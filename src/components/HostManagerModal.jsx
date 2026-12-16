import React, { useEffect, useState } from 'react';
import { X, Database, Save, Trash2, Upload, Users, Image as ImageIcon, Calendar, Music } from 'lucide-react';
import BorBouShowcase from './BorBouShowcase';

export default function HostManagerModal({ open, onClose, weddingData, onDataChanged }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [rsvps, setRsvps] = useState([]);
  const [settingsForm, setSettingsForm] = useState(weddingData?.settings || {});
  const [ceremoniesForm, setCeremoniesForm] = useState(weddingData?.ceremonies || []);
  const [uploadYear, setUploadYear] = useState('2026');
  const [uploadCaptionEn, setUploadCaptionEn] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSettingsForm(weddingData?.settings || {});
    setCeremoniesForm(weddingData?.ceremonies || []);
    refreshAdminData();
  }, [open, weddingData]);

  const refreshAdminData = async () => {
    try {
      const [statsRes, rsvpRes] = await Promise.all([
        fetch('/api/stats'),
        fetch('/api/rsvp?admin=1'),
      ]);
      if (statsRes.ok) setStats(await statsRes.json());
      if (rsvpRes.ok) {
        const data = await rsvpRes.json();
        setRsvps(data.rsvps || []);
      }
    } catch {
      setStatusMsg('Could not reach Express SQLite server.');
    }
  };

  if (!open) return null;

  const notify = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3500);
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch('/api/wedding/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm),
      });
      if (res.ok) {
        const updated = await res.json();
        onDataChanged(updated);
        notify('Wedding settings & music saved to SQLite database.');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSaveCeremony = async (ceremony) => {
    setBusy(true);
    try {
      const res = await fetch(`/api/ceremonies/${ceremony.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ceremony),
      });
      if (res.ok) {
        const payload = await fetch('/api/wedding').then((r) => r.json());
        onDataChanged(payload);
        notify(`Saved "${ceremony.nameEn}" to SQLite.`);
      }
    } finally {
      setBusy(false);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      setBusy(true);
      try {
        const res = await fetch('/api/gallery/photos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            year: uploadYear,
            filename: file.name,
            dataUrl: reader.result,
            captionEn: uploadCaptionEn,
          }),
        });
        if (res.ok) {
          setUploadCaptionEn('');
          const payload = await fetch('/api/wedding').then((r) => r.json());
          onDataChanged(payload);
          await refreshAdminData();
          notify(`Photo added to ${uploadYear} in SQLite & /assets/photos/${uploadYear}/`);
        }
      } finally {
        setBusy(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeletePhoto = async (photoId) => {
    setBusy(true);
    try {
      const res = await fetch(`/api/gallery/photos/${encodeURIComponent(photoId)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        const payload = await fetch('/api/wedding').then((r) => r.json());
        onDataChanged(payload);
        await refreshAdminData();
        notify('Photo removed from database.');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteRsvp = async (id) => {
    setBusy(true);
    try {
      const res = await fetch(`/api/rsvp/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        await refreshAdminData();
        onDataChanged(await fetch('/api/wedding').then((r) => r.json()), true);
        notify('RSVP entry deleted.');
      }
    } finally {
      setBusy(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview & RSVPs', icon: Users },
    { id: 'settings', label: 'Settings & Music', icon: Music },
    { id: 'ceremonies', label: 'Ceremonies', icon: Calendar },
    { id: 'photos', label: 'Photos (2023–2026)', icon: ImageIcon },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6 backdrop-blur-sm">
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-[#D4AF37] bg-[#FFFDF7] text-[#3B1219] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/35 bg-[#6B0F1A] px-5 py-4 text-[#F7E39C]">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-[#D4AF37]" />
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold">
                Wedding Database Manager (SQLite)
              </h2>
              <p className="text-xs text-[#F3E5AB]/80">
                Manage RSVPs, wedding settings, ceremonies, music, and 2023–2026 photos
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close database manager"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 hover:bg-[#4A0912] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#D4AF37]/25 bg-[#FAF3E3] px-5 py-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-[#6B0F1A] text-[#F7E39C]'
                    : 'bg-[#FFFDF7] text-[#6B0F1A] border border-[#D4AF37]/40 hover:bg-[#F3E5AB]/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
          {statusMsg && (
            <span className="ml-auto self-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
              {statusMsg}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Animated Bangali Bor & Bou Dashboard Welcome Card */}
              <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border-2 border-[#D4AF37]/60 bg-silk-texture p-4 text-[#FFF9EE] shadow-md">
                <div className="w-24 sm:w-28 aspect-[3/4] shrink-0 overflow-hidden rounded-xl border-2 border-[#D4AF37] shadow-lg">
                  <BorBouShowcase
                    src="/assets/images/bangali-bor-bou.jpg"
                    alt="Ankan & Piu — Bangali Bor & Bou"
                    isAnimatedArt
                  />
                </div>
                <div className="text-center sm:text-left space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                    Shubho Bibaho • Dashboard
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFF6D6]">
                    {weddingData?.settings?.groomEn || 'Ankan Pal'} &amp;{' '}
                    {weddingData?.settings?.brideEn || 'Piu Manna'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFF9EE]/85">
                    {weddingData?.settings?.dateDisplayEn || '14 February 2027 • Hooghly, West Bengal'}
                  </p>
                </div>
              </div>

              {stats && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#FAF3E3] p-4 text-center">
                    <div className="text-2xl font-bold text-[#6B0F1A]">{stats.totalRsvps}</div>
                    <div className="text-xs text-[#5C2029]">Total RSVPs</div>
                  </div>
                  <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#FAF3E3] p-4 text-center">
                    <div className="text-2xl font-bold text-[#6B0F1A]">{stats.totalGuests}</div>
                    <div className="text-xs text-[#5C2029]">Confirmed Guests</div>
                  </div>
                  <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#FAF3E3] p-4 text-center">
                    <div className="text-2xl font-bold text-[#6B0F1A]">{stats.totalPhotos}</div>
                    <div className="text-xs text-[#5C2029]">Gallery Photos</div>
                  </div>
                  <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#FAF3E3] p-4 text-center">
                    <div className="text-2xl font-bold text-[#6B0F1A]">{stats.totalCeremonies}</div>
                    <div className="text-xs text-[#5C2029]">Ceremonies</div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#6B0F1A]">
                  All Guest RSVPs &amp; Blessings ({rsvps.length})
                </h3>
                {rsvps.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#FAF3E3]/50 p-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#6B0F1A]">{r.name}</span>
                        <span className="rounded-full bg-[#6B0F1A]/10 px-2 py-0.5 text-[11px] font-medium text-[#6B0F1A]">
                          {r.attending === 'yes' ? `Attending (${r.guests})` : 'Blessings Only'}
                        </span>
                        {r.contact && (
                          <span className="text-xs text-[#5C2029]/80">• {r.contact}</span>
                        )}
                      </div>
                      {r.message && <p className="text-sm text-[#4E1B23]">“{r.message}”</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteRsvp(r.id)}
                      disabled={busy}
                      className="inline-flex items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Groom (English)</label>
                  <input
                    type="text"
                    value={settingsForm.groomEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, groomEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Bride (English)</label>
                  <input
                    type="text"
                    value={settingsForm.brideEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brideEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Wedding Date ISO (Countdown)</label>
                  <input
                    type="text"
                    value={settingsForm.weddingDateISO || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, weddingDateISO: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Date Display (English)</label>
                  <input
                    type="text"
                    value={settingsForm.dateDisplayEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, dateDisplayEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Date Display (Bengali)</label>
                  <input
                    type="text"
                    value={settingsForm.dateDisplayBn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, dateDisplayBn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">YouTube Music URL</label>
                  <input
                    type="text"
                    value={settingsForm.youtubeUrl || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Groom Father (EN)</label>
                  <input
                    type="text"
                    value={settingsForm.groomFatherEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, groomFatherEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Groom Mother (EN)</label>
                  <input
                    type="text"
                    value={settingsForm.groomMotherEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, groomMotherEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Groom Sister (EN)</label>
                  <input
                    type="text"
                    value={settingsForm.groomSisterEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, groomSisterEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Groom Address (EN)</label>
                  <input
                    type="text"
                    value={settingsForm.groomAddressEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, groomAddressEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Bride Father (EN)</label>
                  <input
                    type="text"
                    value={settingsForm.brideFatherEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brideFatherEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Bride Mother (EN)</label>
                  <input
                    type="text"
                    value={settingsForm.brideMotherEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brideMotherEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#6B0F1A] mb-1">Bride Address (EN)</label>
                  <input
                    type="text"
                    value={settingsForm.brideAddressEn || ''}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brideAddressEn: e.target.value })}
                    className="w-full rounded-xl border border-[#D4AF37]/50 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-full bg-[#6B0F1A] px-5 py-2.5 text-sm font-semibold text-[#F7E39C] hover:brightness-110 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Settings</span>
              </button>
            </form>
          )}

          {activeTab === 'ceremonies' && (
            <div className="space-y-5">
              {ceremoniesForm.map((c, idx) => (
                <div key={c.id} className="rounded-2xl border border-[#D4AF37]/40 bg-[#FAF3E3]/50 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-[#6B0F1A]">{c.nameEn}</h4>
                    <button
                      type="button"
                      onClick={() => handleSaveCeremony(c)}
                      disabled={busy}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#6B0F1A] px-4 py-1.5 text-xs font-semibold text-[#F7E39C] cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <input
                      type="text"
                      value={c.dateEn}
                      onChange={(e) => {
                        const next = [...ceremoniesForm];
                        next[idx] = { ...c, dateEn: e.target.value };
                        setCeremoniesForm(next);
                      }}
                      placeholder="Date (EN)"
                      className="rounded-xl border border-[#D4AF37]/45 bg-[#FFFDF7] px-3 py-2"
                    />
                    <input
                      type="text"
                      value={c.timeEn}
                      onChange={(e) => {
                        const next = [...ceremoniesForm];
                        next[idx] = { ...c, timeEn: e.target.value };
                        setCeremoniesForm(next);
                      }}
                      placeholder="Time (EN)"
                      className="rounded-xl border border-[#D4AF37]/45 bg-[#FFFDF7] px-3 py-2"
                    />
                    <input
                      type="text"
                      value={c.venueEn}
                      onChange={(e) => {
                        const next = [...ceremoniesForm];
                        next[idx] = { ...c, venueEn: e.target.value };
                        setCeremoniesForm(next);
                      }}
                      placeholder="Venue (EN)"
                      className="rounded-xl border border-[#D4AF37]/45 bg-[#FFFDF7] px-3 py-2"
                    />
                    <input
                      type="text"
                      value={c.mapUrl}
                      onChange={(e) => {
                        const next = [...ceremoniesForm];
                        next[idx] = { ...c, mapUrl: e.target.value };
                        setCeremoniesForm(next);
                      }}
                      placeholder="Google Maps URL"
                      className="rounded-xl border border-[#D4AF37]/45 bg-[#FFFDF7] px-3 py-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#D4AF37]/45 bg-[#FAF3E3] p-4 space-y-3">
                <h4 className="font-display font-bold text-[#6B0F1A]">Upload New Couple Memory</h4>
                <div className="flex flex-wrap items-center gap-3">
                  <select
                    value={uploadYear}
                    onChange={(e) => setUploadYear(e.target.value)}
                    className="rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF7] px-3 py-2 text-sm"
                  >
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                  </select>
                  <input
                    type="text"
                    value={uploadCaptionEn}
                    onChange={(e) => setUploadCaptionEn(e.target.value)}
                    placeholder="Optional photo note..."
                    className="flex-1 min-w-[180px] rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF7] px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-2 rounded-full bg-[#6B0F1A] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F7E39C] cursor-pointer hover:brightness-110">
                    <Upload className="w-4 h-4" />
                    <span>Choose Photo</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {(weddingData?.chapters || []).flatMap((ch) =>
                  ch.photos.map((p) => (
                    <div
                      key={p.id}
                      className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#2A0409] aspect-[4/5]"
                    >
                      <img src={p.src} alt={p.year} className="h-full w-full object-cover object-top" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/70 px-2.5 py-1.5 text-xs text-white">
                        <span>{p.year}</span>
                        <button
                          type="button"
                          onClick={() => handleDeletePhoto(p.id)}
                          className="text-rose-300 hover:text-rose-100 cursor-pointer"
                          title="Delete photo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
