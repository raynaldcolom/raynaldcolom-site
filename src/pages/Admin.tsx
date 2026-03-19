import { useState } from 'react';
import type { Concert } from '../sections/Live';
import type { BookerMaterial } from './Bookers';

const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];

const EMPTY_CONCERT_FORM = {
  date: '', month: 'MAR', year: '2026', time: 'TBA',
  venue: '', city: '', country: 'Spain', note: '',
  tagType: 'headline' as Concert['tagType'],
  ticketUrl: '', ticketStatus: 'tba' as Concert['ticketStatus'],
};

const CATEGORIES = [
  { value: 'presskit', label: 'Press Kit' },
  { value: 'stageplot', label: 'Stage Plot' },
  { value: 'techrider', label: 'Tech Rider' },
  { value: 'photos', label: 'Photos' },
  { value: 'bio', label: 'Biography' },
  { value: 'other', label: 'Other' },
];

const EMPTY_MATERIAL_FORM = {
  title: '', description: '', category: 'presskit', url: '',
};

function sortConcerts(list: Concert[]) {
  return [...list].sort((a, b) => {
    const ay = parseInt(a.year), by = parseInt(b.year);
    if (ay !== by) return ay - by;
    const am = MONTHS.indexOf(a.month), bm = MONTHS.indexOf(b.month);
    if (am !== bm) return am - bm;
    return parseInt(a.date) - parseInt(b.date);
  });
}

const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f5f5', padding: '8px 10px', fontSize: 13, outline: 'none', borderRadius: 2, boxSizing: 'border-box' as const };
const selectStyle = { ...inputStyle, background: '#111' };
const labelStyle = { color: 'rgba(255,255,255,0.35)', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase' as const, marginBottom: 6 };
const btnPrimary = { background: '#6b1c2e', color: '#f5f5f5', border: 'none', padding: '10px 28px', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase' as const, cursor: 'pointer' };
const btnSecondary = { background: 'transparent', border: '0.5px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)', padding: '10px 20px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' as const, cursor: 'pointer' };

export default function Admin() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'concerts' | 'materials'>('concerts');

  // Concert state
  const [concerts, setConcerts] = useState<Concert[]>([]);
  const [concertSaving, setConcertSaving] = useState(false);
  const [concertSaved, setConcertSaved] = useState(false);
  const [concertForm, setConcertForm] = useState(EMPTY_CONCERT_FORM);
  const [concertEditId, setConcertEditId] = useState<string | null>(null);
  const [showConcertForm, setShowConcertForm] = useState(false);

  // Material state
  const [materials, setMaterials] = useState<BookerMaterial[]>([]);
  const [materialSaving, setMaterialSaving] = useState(false);
  const [materialSaved, setMaterialSaved] = useState(false);
  const [materialForm, setMaterialForm] = useState(EMPTY_MATERIAL_FORM);
  const [materialEditId, setMaterialEditId] = useState<string | null>(null);
  const [showMaterialForm, setShowMaterialForm] = useState(false);

  const login = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/concerts-get');
      const concertData = await res.json();
      const testSave = await fetch('/api/concerts-save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${password}` },
        body: JSON.stringify({ concerts: concertData }),
      });
      if (testSave.status === 401) { setAuthError('Wrong password'); setLoading(false); return; }
      setConcerts(sortConcerts(concertData));

      const matRes = await fetch('/api/booker-materials-get');
      const matData = await matRes.json();
      setMaterials(matData);

      setAuthed(true);
    } catch {
      setAuthError('Connection error');
    }
    setLoading(false);
  };

  // Concert handlers
  const saveConcerts = async (list: Concert[]) => {
    setConcertSaving(true);
    await fetch('/api/concerts-save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${password}` },
      body: JSON.stringify({ concerts: list }),
    });
    setConcertSaving(false);
    setConcertSaved(true);
    setTimeout(() => setConcertSaved(false), 2000);
  };

  const handleConcertSubmit = () => {
    if (!concertForm.date || !concertForm.venue || !concertForm.city) return;
    const entry: Concert = {
      id: concertEditId || Date.now().toString(),
      date: concertForm.date.padStart(2, '0'),
      month: concertForm.month,
      year: concertForm.year,
      time: concertForm.time || 'TBA',
      venue: concertForm.venue,
      city: concertForm.city,
      country: concertForm.country,
      note: concertForm.note || undefined,
      tagType: concertForm.tagType,
      ticketUrl: concertForm.ticketUrl || undefined,
      ticketStatus: concertForm.ticketUrl ? 'available' : concertForm.ticketStatus,
    };
    const updated = concertEditId
      ? sortConcerts(concerts.map(c => c.id === concertEditId ? entry : c))
      : sortConcerts([...concerts, entry]);
    setConcerts(updated);
    saveConcerts(updated);
    setConcertForm(EMPTY_CONCERT_FORM);
    setConcertEditId(null);
    setShowConcertForm(false);
  };

  const handleConcertEdit = (c: Concert) => {
    setConcertForm({ date: c.date, month: c.month, year: c.year, time: c.time, venue: c.venue, city: c.city, country: c.country, note: c.note || '', tagType: c.tagType, ticketUrl: c.ticketUrl || '', ticketStatus: c.ticketStatus });
    setConcertEditId(c.id);
    setShowConcertForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConcertDelete = (id: string) => {
    const updated = concerts.filter(c => c.id !== id);
    setConcerts(updated);
    saveConcerts(updated);
  };

  // Material handlers
  const saveMaterials = async (list: BookerMaterial[]) => {
    setMaterialSaving(true);
    await fetch('/api/booker-materials-save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${password}` },
      body: JSON.stringify({ materials: list }),
    });
    setMaterialSaving(false);
    setMaterialSaved(true);
    setTimeout(() => setMaterialSaved(false), 2000);
  };

  const handleMaterialSubmit = () => {
    if (!materialForm.title) return;
    const entry: BookerMaterial = {
      id: materialEditId || Date.now().toString(),
      title: materialForm.title,
      description: materialForm.description,
      category: materialForm.category,
      url: materialForm.url,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    const updated = materialEditId
      ? materials.map(m => m.id === materialEditId ? entry : m)
      : [...materials, entry];
    setMaterials(updated);
    saveMaterials(updated);
    setMaterialForm(EMPTY_MATERIAL_FORM);
    setMaterialEditId(null);
    setShowMaterialForm(false);
  };

  const handleMaterialEdit = (m: BookerMaterial) => {
    setMaterialForm({ title: m.title, description: m.description, category: m.category, url: m.url });
    setMaterialEditId(m.id);
    setShowMaterialForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMaterialDelete = (id: string) => {
    const updated = materials.filter(m => m.id !== id);
    setMaterials(updated);
    saveMaterials(updated);
  };

  const tagColor = (t: string) => ({ headline: '#6b1c2e', festival: '#6b1c2e', guest: '#7a6030', special: '#7a6030' }[t] || '#555');

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: '#050505', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: 320, width: '100%', padding: '0 24px' }}>
          <div style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 32 }}>
            RAYNALD COLOM — Admin
          </div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>Password</div>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && login()}
            style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.15)', color: '#f5f5f5', padding: '12px 16px', fontSize: 18, textAlign: 'center', letterSpacing: '0.2em', outline: 'none', borderRadius: 2 }}
            autoFocus
          />
          {authError && <div style={{ color: '#a0455a', fontSize: 12, marginTop: 8 }}>{authError}</div>}
          <button
            onClick={login}
            disabled={loading}
            style={{ marginTop: 16, width: '100%', background: '#6b1c2e', color: '#f5f5f5', border: 'none', padding: '12px', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer' }}
          >
            {loading ? 'Loading...' : 'Enter'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#050505', color: '#f5f5f5', fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div style={{ background: '#0a0a0a', borderBottom: '0.5px solid rgba(255,255,255,0.08)', padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase' }}>
            {activeTab === 'concerts' ? 'Tour Dates' : 'Booker Materials'} — Admin
          </div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 4 }}>
            {activeTab === 'concerts' ? `${concerts.length} dates` : `${materials.length} materials`}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {activeTab === 'concerts' && concertSaved && <span style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.1em' }}>Saved!</span>}
          {activeTab === 'concerts' && concertSaving && <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Saving...</span>}
          {activeTab === 'materials' && materialSaved && <span style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.1em' }}>Saved!</span>}
          {activeTab === 'materials' && materialSaving && <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Saving...</span>}
          {activeTab === 'concerts' && (
            <button onClick={() => { setConcertForm(EMPTY_CONCERT_FORM); setConcertEditId(null); setShowConcertForm(!showConcertForm); }} style={btnPrimary}>
              {showConcertForm ? 'Cancel' : '+ Add Date'}
            </button>
          )}
          {activeTab === 'materials' && (
            <button onClick={() => { setMaterialForm(EMPTY_MATERIAL_FORM); setMaterialEditId(null); setShowMaterialForm(!showMaterialForm); }} style={btnPrimary}>
              {showMaterialForm ? 'Cancel' : '+ Add Material'}
            </button>
          )}
          <a href="/" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, letterSpacing: '0.1em', textDecoration: 'none', textTransform: 'uppercase' }}>← Site</a>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: '#0a0a0a', borderBottom: '0.5px solid rgba(255,255,255,0.08)', padding: '0 32px', display: 'flex', gap: 0 }}>
        <button
          onClick={() => setActiveTab('concerts')}
          style={{
            background: 'transparent', border: 'none', borderBottom: activeTab === 'concerts' ? '2px solid #c9a66b' : '2px solid transparent',
            color: activeTab === 'concerts' ? '#c9a66b' : 'rgba(255,255,255,0.35)', padding: '14px 20px', fontSize: 11,
            letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s',
          }}
        >
          Tour Dates
        </button>
        <button
          onClick={() => setActiveTab('materials')}
          style={{
            background: 'transparent', border: 'none', borderBottom: activeTab === 'materials' ? '2px solid #c9a66b' : '2px solid transparent',
            color: activeTab === 'materials' ? '#c9a66b' : 'rgba(255,255,255,0.35)', padding: '14px 20px', fontSize: 11,
            letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s',
          }}
        >
          Booker Materials
        </button>
      </div>

      {/* CONCERTS TAB */}
      {activeTab === 'concerts' && (
        <>
          {showConcertForm && (
            <div style={{ background: '#0a0a0a', borderBottom: '1px solid rgba(201,166,107,0.2)', padding: '28px 32px' }}>
              <div style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>
                {concertEditId ? 'Edit Concert' : 'New Concert Date'}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 14 }}>
                {[
                  { label: 'Day', key: 'date', placeholder: '20' },
                  { label: 'Year', key: 'year', placeholder: '2026' },
                  { label: 'Time', key: 'time', placeholder: 'TBA or 20:30' },
                  { label: 'Venue', key: 'venue', placeholder: 'Jamboree' },
                  { label: 'City', key: 'city', placeholder: 'Barcelona' },
                  { label: 'Country', key: 'country', placeholder: 'Spain' },
                  { label: 'Note (optional)', key: 'note', placeholder: 'with Marc Ayza' },
                  { label: 'Ticket URL (optional)', key: 'ticketUrl', placeholder: 'https://...' },
                ].map(f => (
                  <div key={f.key}>
                    <div style={labelStyle}>{f.label}</div>
                    <input value={(concertForm as Record<string, string>)[f.key]} onChange={e => setConcertForm({ ...concertForm, [f.key]: e.target.value })} placeholder={f.placeholder} style={inputStyle} />
                  </div>
                ))}
                <div>
                  <div style={labelStyle}>Month</div>
                  <select value={concertForm.month} onChange={e => setConcertForm({ ...concertForm, month: e.target.value })} style={selectStyle}>
                    {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <div style={labelStyle}>Type</div>
                  <select value={concertForm.tagType} onChange={e => setConcertForm({ ...concertForm, tagType: e.target.value as Concert['tagType'] })} style={selectStyle}>
                    <option value="headline">Headline</option>
                    <option value="festival">Festival</option>
                    <option value="guest">Guest</option>
                    <option value="special">Special Project</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button onClick={handleConcertSubmit} style={btnPrimary}>
                  {concertEditId ? 'Update Date' : 'Save Date'}
                </button>
                <button onClick={() => { setShowConcertForm(false); setConcertEditId(null); setConcertForm(EMPTY_CONCERT_FORM); }} style={btnSecondary}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px 64px' }}>
            {concerts.map(c => (
              <div key={c.id} style={{ display: 'grid', gridTemplateColumns: '100px 1fr auto', gap: 16, alignItems: 'center', padding: '20px 0', borderBottom: '0.5px solid rgba(255,255,255,0.07)' }}>
                <div>
                  <div style={{ color: '#c9a66b', fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>{c.month} {c.date}</div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 2 }}>{c.year} · {c.time}</div>
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 3 }}>{c.venue}</div>
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13 }}>{c.city}, {c.country}</div>
                  {c.note && <div style={{ color: 'rgba(201,166,107,0.55)', fontSize: 12, fontStyle: 'italic', marginTop: 3 }}>{c.note}</div>}
                  <span style={{ display: 'inline-block', marginTop: 6, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '3px 8px', border: `0.5px solid ${tagColor(c.tagType)}`, color: tagColor(c.tagType) }}>{c.tagType}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => handleConcertEdit(c)} style={{ background: 'transparent', border: '0.5px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)', padding: '7px 14px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleConcertDelete(c.id)} style={{ background: 'transparent', border: '0.5px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.25)', padding: '7px 10px', fontSize: 13, cursor: 'pointer' }}>✕</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* MATERIALS TAB */}
      {activeTab === 'materials' && (
        <>
          {showMaterialForm && (
            <div style={{ background: '#0a0a0a', borderBottom: '1px solid rgba(201,166,107,0.2)', padding: '28px 32px' }}>
              <div style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>
                {materialEditId ? 'Edit Material' : 'New Material'}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 14 }}>
                <div>
                  <div style={labelStyle}>Title</div>
                  <input value={materialForm.title} onChange={e => setMaterialForm({ ...materialForm, title: e.target.value })} placeholder="Press Kit" style={inputStyle} />
                </div>
                <div>
                  <div style={labelStyle}>Category</div>
                  <select value={materialForm.category} onChange={e => setMaterialForm({ ...materialForm, category: e.target.value })} style={selectStyle}>
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <div style={labelStyle}>Download URL</div>
                  <input value={materialForm.url} onChange={e => setMaterialForm({ ...materialForm, url: e.target.value })} placeholder="https://drive.google.com/..." style={inputStyle} />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <div style={labelStyle}>Description</div>
                  <input value={materialForm.description} onChange={e => setMaterialForm({ ...materialForm, description: e.target.value })} placeholder="Complete press kit with biography and high-res photos" style={inputStyle} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button onClick={handleMaterialSubmit} style={btnPrimary}>
                  {materialEditId ? 'Update Material' : 'Save Material'}
                </button>
                <button onClick={() => { setShowMaterialForm(false); setMaterialEditId(null); setMaterialForm(EMPTY_MATERIAL_FORM); }} style={btnSecondary}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px 64px' }}>
            {materials.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
                No materials yet. Click "+ Add Material" to create one.
              </div>
            )}
            {materials.map(m => (
              <div key={m.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'center', padding: '20px 0', borderBottom: '0.5px solid rgba(255,255,255,0.07)' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <div style={{ fontSize: 16, fontWeight: 500 }}>{m.title}</div>
                    <span style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '2px 8px', border: '0.5px solid rgba(201,166,107,0.3)', color: 'rgba(201,166,107,0.7)' }}>
                      {CATEGORIES.find(c => c.value === m.category)?.label || m.category}
                    </span>
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, marginBottom: 4 }}>{m.description}</div>
                  {m.url ? (
                    <a href={m.url} target="_blank" rel="noopener noreferrer" style={{ color: '#c9a66b', fontSize: 12, textDecoration: 'none', wordBreak: 'break-all' }}>
                      {m.url.length > 60 ? m.url.substring(0, 60) + '...' : m.url}
                    </a>
                  ) : (
                    <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 12, fontStyle: 'italic' }}>No URL set — not visible to bookers</span>
                  )}
                  <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11, marginTop: 4 }}>Updated: {m.updatedAt}</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => handleMaterialEdit(m)} style={{ background: 'transparent', border: '0.5px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)', padding: '7px 14px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleMaterialDelete(m.id)} style={{ background: 'transparent', border: '0.5px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.25)', padding: '7px 10px', fontSize: 13, cursor: 'pointer' }}>✕</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
