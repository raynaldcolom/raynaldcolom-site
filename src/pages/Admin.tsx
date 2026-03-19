import { useState, useEffect } from 'react';
import type { Concert } from '../sections/Live';

const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];

const EMPTY_FORM = {
  date: '', month: 'MAR', year: '2026', time: 'TBA',
  venue: '', city: '', country: 'Spain', note: '',
  tagType: 'headline' as Concert['tagType'],
  ticketUrl: '', ticketStatus: 'tba' as Concert['ticketStatus'],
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

export default function Admin() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
  const [concerts, setConcerts] = useState<Concert[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const login = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/concerts-get');
      const data = await res.json();
      const testSave = await fetch('/api/concerts-save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${password}` },
        body: JSON.stringify({ concerts: data }),
      });
      if (testSave.status === 401) { setAuthError('Wrong password'); setLoading(false); return; }
      setConcerts(sortConcerts(data));
      setAuthed(true);
    } catch {
      setAuthError('Connection error');
    }
    setLoading(false);
  };

  const save = async (list: Concert[]) => {
    setSaving(true);
    await fetch('/api/concerts-save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${password}` },
      body: JSON.stringify({ concerts: list }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSubmit = () => {
    if (!form.date || !form.venue || !form.city) return;
    const entry: Concert = {
      id: editId || Date.now().toString(),
      date: form.date.padStart(2, '0'),
      month: form.month,
      year: form.year,
      time: form.time || 'TBA',
      venue: form.venue,
      city: form.city,
      country: form.country,
      note: form.note || undefined,
      tagType: form.tagType,
      ticketUrl: form.ticketUrl || undefined,
      ticketStatus: form.ticketUrl ? 'available' : form.ticketStatus,
    };
    const updated = editId
      ? sortConcerts(concerts.map(c => c.id === editId ? entry : c))
      : sortConcerts([...concerts, entry]);
    setConcerts(updated);
    save(updated);
    setForm(EMPTY_FORM);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (c: Concert) => {
    setForm({ date: c.date, month: c.month, year: c.year, time: c.time, venue: c.venue, city: c.city, country: c.country, note: c.note || '', tagType: c.tagType, ticketUrl: c.ticketUrl || '', ticketStatus: c.ticketStatus });
    setEditId(c.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    const updated = concerts.filter(c => c.id !== id);
    setConcerts(updated);
    save(updated);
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
          <div style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase' }}>Tour Dates — Admin</div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 4 }}>{concerts.length} dates</div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {saved && <span style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.1em' }}>Saved!</span>}
          {saving && <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Saving...</span>}
          <button onClick={() => { setForm(EMPTY_FORM); setEditId(null); setShowForm(!showForm); }} style={{ background: '#6b1c2e', color: '#f5f5f5', border: 'none', padding: '10px 20px', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer' }}>
            {showForm ? 'Cancel' : '+ Add Date'}
          </button>
          <a href="/" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, letterSpacing: '0.1em', textDecoration: 'none', textTransform: 'uppercase' }}>← Site</a>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div style={{ background: '#0a0a0a', borderBottom: '1px solid rgba(201,166,107,0.2)', padding: '28px 32px' }}>
          <div style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>
            {editId ? 'Edit Concert' : 'New Concert Date'}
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
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>{f.label}</div>
                <input value={(form as Record<string, string>)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder}
                  style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f5f5', padding: '8px 10px', fontSize: 13, outline: 'none', borderRadius: 2 }} />
              </div>
            ))}
            <div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>Month</div>
              <select value={form.month} onChange={e => setForm({ ...form, month: e.target.value })} style={{ width: '100%', background: '#111', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f5f5', padding: '8px 10px', fontSize: 13, outline: 'none', borderRadius: 2 }}>
                {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>Type</div>
              <select value={form.tagType} onChange={e => setForm({ ...form, tagType: e.target.value as Concert['tagType'] })} style={{ width: '100%', background: '#111', border: '0.5px solid rgba(255,255,255,0.12)', color: '#f5f5f5', padding: '8px 10px', fontSize: 13, outline: 'none', borderRadius: 2 }}>
                <option value="headline">Headline</option>
                <option value="festival">Festival</option>
                <option value="guest">Guest</option>
                <option value="special">Special Project</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button onClick={handleSubmit} style={{ background: '#6b1c2e', color: '#f5f5f5', border: 'none', padding: '10px 28px', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer' }}>
              {editId ? 'Update Date' : 'Save Date'}
            </button>
            <button onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY_FORM); }} style={{ background: 'transparent', border: '0.5px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)', padding: '10px 20px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Concert list */}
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
              <button onClick={() => handleEdit(c)} style={{ background: 'transparent', border: '0.5px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)', padding: '7px 14px', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Edit</button>
              <button onClick={() => handleDelete(c.id)} style={{ background: 'transparent', border: '0.5px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.25)', padding: '7px 10px', fontSize: 13, cursor: 'pointer' }}>✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
