import { useState } from 'react';
import { FileText, Music, Mic2, Image, Download, ExternalLink, Lock } from 'lucide-react';

export interface BookerMaterial {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
  updatedAt: string;
}

const categoryIcons: Record<string, typeof FileText> = {
  presskit: FileText,
  stageplot: Music,
  techrider: Mic2,
  photos: Image,
  bio: FileText,
  other: FileText,
};

const categoryLabels: Record<string, string> = {
  presskit: 'Press Kit',
  stageplot: 'Stage Plot',
  techrider: 'Tech Rider',
  photos: 'Photos',
  bio: 'Biography',
  other: 'Other',
};

export default function Bookers() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
  const [materials, setMaterials] = useState<BookerMaterial[]>([]);
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    setAuthError('');
    try {
      const authRes = await fetch('/api/booker-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (authRes.status === 401) {
        setAuthError('Wrong password');
        setLoading(false);
        return;
      }
      const res = await fetch('/api/booker-materials-get');
      const data = await res.json();
      setMaterials(data);
      setAuthed(true);
    } catch {
      setAuthError('Connection error');
    }
    setLoading(false);
  };

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: '#050505', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: 380, width: '100%', padding: '0 24px' }}>
          <div style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 8 }}>
            RAYNALD COLOM
          </div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, letterSpacing: '0.1em', marginBottom: 32 }}>
            Booker Resources
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: 'rgba(255,255,255,0.3)', fontSize: 11, marginBottom: 16 }}>
            <Lock size={14} />
            <span style={{ letterSpacing: '0.15em', textTransform: 'uppercase' }}>Password Required</span>
          </div>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && login()}
            placeholder="Enter access code"
            style={{
              width: '100%', background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.15)',
              color: '#f5f5f5', padding: '14px 16px', fontSize: 16, textAlign: 'center',
              letterSpacing: '0.2em', outline: 'none', borderRadius: 2, boxSizing: 'border-box',
            }}
            autoFocus
          />
          {authError && <div style={{ color: '#a0455a', fontSize: 12, marginTop: 8 }}>{authError}</div>}
          <button
            onClick={login}
            disabled={loading}
            style={{
              marginTop: 16, width: '100%', background: '#6b1c2e', color: '#f5f5f5', border: 'none',
              padding: '14px', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer',
            }}
          >
            {loading ? 'Loading...' : 'Access Materials'}
          </button>
          <a href="/" style={{ display: 'inline-block', marginTop: 24, color: 'rgba(255,255,255,0.25)', fontSize: 11, letterSpacing: '0.1em', textDecoration: 'none', textTransform: 'uppercase' }}>
            &larr; Back to Site
          </a>
        </div>
      </div>
    );
  }

  const availableMaterials = materials.filter(m => m.url);
  const unavailableMaterials = materials.filter(m => !m.url);

  return (
    <div style={{ minHeight: '100vh', background: '#050505', color: '#f5f5f5', fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div style={{ background: '#0a0a0a', borderBottom: '0.5px solid rgba(255,255,255,0.08)', padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ color: '#c9a66b', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase' }}>Booker Resources</div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 4 }}>
            {availableMaterials.length} material{availableMaterials.length !== 1 ? 's' : ''} available
          </div>
        </div>
        <a href="/" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, letterSpacing: '0.1em', textDecoration: 'none', textTransform: 'uppercase' }}>&larr; Site</a>
      </div>

      {/* Materials Grid */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 32px 64px' }}>
        {availableMaterials.length > 0 && (
          <>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>
              Available Downloads
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 40 }}>
              {availableMaterials.map(material => {
                const Icon = categoryIcons[material.category] || FileText;
                return (
                  <a
                    key={material.id}
                    href={material.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'block', background: 'rgba(255,255,255,0.03)', border: '0.5px solid rgba(255,255,255,0.1)',
                      padding: '24px', textDecoration: 'none', color: '#f5f5f5', transition: 'all 0.2s',
                      borderRadius: 2,
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,166,107,0.4)';
                      (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)';
                      (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                      <Icon size={20} style={{ color: '#c9a66b', flexShrink: 0 }} />
                      <div style={{ display: 'flex', gap: 6 }}>
                        <Download size={14} style={{ color: 'rgba(255,255,255,0.3)' }} />
                        <ExternalLink size={14} style={{ color: 'rgba(255,255,255,0.3)' }} />
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>{material.title}</div>
                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, lineHeight: 1.5 }}>{material.description}</div>
                    <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{
                        fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase',
                        padding: '3px 8px', border: '0.5px solid rgba(201,166,107,0.3)', color: 'rgba(201,166,107,0.7)',
                      }}>
                        {categoryLabels[material.category] || material.category}
                      </span>
                      <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11 }}>
                        {material.updatedAt}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </>
        )}

        {unavailableMaterials.length > 0 && (
          <>
            <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>
              Coming Soon
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              {unavailableMaterials.map(material => {
                const Icon = categoryIcons[material.category] || FileText;
                return (
                  <div
                    key={material.id}
                    style={{
                      background: 'rgba(255,255,255,0.015)', border: '0.5px solid rgba(255,255,255,0.05)',
                      padding: '24px', opacity: 0.5, borderRadius: 2,
                    }}
                  >
                    <Icon size={20} style={{ color: 'rgba(255,255,255,0.2)', marginBottom: 12 }} />
                    <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4, color: 'rgba(255,255,255,0.5)' }}>{material.title}</div>
                    <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12, lineHeight: 1.5 }}>{material.description}</div>
                    <div style={{ marginTop: 12 }}>
                      <span style={{
                        fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase',
                        padding: '3px 8px', border: '0.5px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.25)',
                      }}>
                        {categoryLabels[material.category] || material.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {materials.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(255,255,255,0.3)' }}>
            <FileText size={32} style={{ marginBottom: 12, opacity: 0.5 }} />
            <div style={{ fontSize: 14 }}>No materials available yet</div>
            <div style={{ fontSize: 12, marginTop: 4, opacity: 0.6 }}>Check back soon for press kits, stage plots, and more.</div>
          </div>
        )}

        {/* Contact */}
        <div style={{
          marginTop: 48, padding: '24px', background: 'rgba(255,255,255,0.02)',
          border: '0.5px solid rgba(255,255,255,0.06)', textAlign: 'center', borderRadius: 2,
        }}>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginBottom: 8 }}>
            Need additional materials or have questions?
          </div>
          <a href="mailto:raynaldcolom.booking@gmail.com" style={{
            color: '#c9a66b', fontSize: 14, textDecoration: 'none',
          }}>
            raynaldcolom.booking@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
