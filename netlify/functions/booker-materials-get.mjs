import { getStore } from '@netlify/blobs';

const DEFAULT_MATERIALS = [
  {
    id: '1',
    title: 'Press Kit',
    description: 'Complete press kit with biography, high-resolution photos, and album artwork',
    category: 'presskit',
    url: '',
    updatedAt: '2026-01-01',
  },
  {
    id: '2',
    title: 'Stage Plot',
    description: 'Technical stage plot for live performances',
    category: 'stageplot',
    url: '',
    updatedAt: '2026-01-01',
  },
  {
    id: '3',
    title: 'Tech Rider',
    description: 'Technical rider with sound and lighting requirements',
    category: 'techrider',
    url: '',
    updatedAt: '2026-01-01',
  },
];

export default async (req, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  };

  try {
    const store = getStore('booker-materials');
    const data = await store.get('list', { type: 'json' });
    const materials = data || DEFAULT_MATERIALS;
    return new Response(JSON.stringify(materials), { headers });
  } catch {
    return new Response(JSON.stringify(DEFAULT_MATERIALS), { headers });
  }
};

export const config = { path: '/api/booker-materials-get' };
