import { getStore } from '@netlify/blobs';

const DEFAULT_CONCERTS = [
  { id: '1', date: '06', month: 'FEB', year: '2026', time: '23:55', venue: 'Duc des Lombards', city: 'Paris', country: 'France', note: 'Late Night Jam with Fred Nardin Trio', tagType: 'guest', ticketUrl: 'https://ducdeslombards.com/fr/l-agenda/jam-du-duc-fred-nardin-trio', ticketStatus: 'available' },
  { id: '2', date: '27', month: 'FEB', year: '2026', time: '18:30', venue: 'Centro Cultural Mozambique China', city: 'Maputo', country: 'Mozambique', note: 'Tributo a Alambique with Childo Tomas', tagType: 'special', ticketStatus: 'tba' },
  { id: '3', date: '06', month: 'MAR', year: '2026', time: 'TBA', venue: 'JazzClub', city: 'Paris', country: 'France', tagType: 'guest', ticketStatus: 'soon' },
  { id: '4', date: '08', month: 'MAR', year: '2026', time: 'TBA', venue: 'Jazz Terrassa', city: 'Terrassa', country: 'Spain', tagType: 'festival', ticketStatus: 'tba' },
  { id: '5', date: '13', month: 'MAR', year: '2026', time: 'TBA', venue: 'Oasys', city: 'Barcelona', country: 'Spain', tagType: 'headline', ticketStatus: 'tba' },
  { id: '6', date: '20', month: 'MAR', year: '2026', time: 'TBA', venue: 'Mendaro Jazz', city: 'Mendaro', country: 'Spain', tagType: 'headline', ticketStatus: 'tba' },
  { id: '7', date: '21', month: 'MAR', year: '2026', time: 'TBA', venue: 'Meidinerz Jazz Club', city: 'Gijón', country: 'Spain', tagType: 'headline', ticketStatus: 'tba' },
  { id: '8', date: '22', month: 'MAR', year: '2026', time: 'TBA', venue: 'Dum Jazz Festival', city: 'Zaragoza', country: 'Spain', tagType: 'festival', ticketStatus: 'tba' },
  { id: '9', date: '23', month: 'MAR', year: '2026', time: 'TBA', venue: 'Jamboree', city: 'Barcelona', country: 'Spain', note: 'with Marc Ayza', tagType: 'guest', ticketStatus: 'tba' },
  { id: '10', date: '30', month: 'MAR', year: '2026', time: 'TBA', venue: 'Jamboree', city: 'Barcelona', country: 'Spain', note: 'with Marc Ayza', tagType: 'guest', ticketStatus: 'tba' },
  { id: '11', date: '01', month: 'APR', year: '2026', time: 'TBA', venue: 'Jimmy Glass', city: 'Valencia', country: 'Spain', note: 'Tribute to Miles with Chipi Chacón', tagType: 'special', ticketStatus: 'tba' },
  { id: '12', date: '09', month: 'APR', year: '2026', time: 'TBA', venue: 'TBA', city: 'Granada', country: 'Spain', note: 'with DJ Toner', tagType: 'headline', ticketStatus: 'tba' },
  { id: '13', date: '15', month: 'APR', year: '2026', time: 'TBA', venue: 'Marula Café', city: 'Barcelona', country: 'Spain', note: 'World Groove Session', tagType: 'headline', ticketStatus: 'tba' },
  { id: '14', date: '16', month: 'APR', year: '2026', time: '20:15', venue: 'Recoletos Jazz', city: 'Madrid', country: 'Spain', tagType: 'headline', ticketUrl: 'https://tickets.recoletosjazz.com/es/recoletos-jazz-new/raynald-colom-815/', ticketStatus: 'available' },
  { id: '15', date: '17', month: 'APR', year: '2026', time: '20:15', venue: 'Recoletos Jazz', city: 'Madrid', country: 'Spain', tagType: 'headline', ticketUrl: 'https://tickets.recoletosjazz.com/es/recoletos-jazz-new/raynald-colom-815/2026-04-17/', ticketStatus: 'available' },
  { id: '16', date: '18', month: 'APR', year: '2026', time: 'TBA', venue: 'TBA', city: 'Granada', country: 'Spain', note: 'Record Store Day', tagType: 'special', ticketStatus: 'tba' },
  { id: '17', date: '28', month: 'APR', year: '2026', time: 'TBA', venue: 'TBA', city: 'Tirana', country: 'Albania', note: 'with Shpat Deda', tagType: 'special', ticketStatus: 'tba' },
  { id: '18', date: '29', month: 'APR', year: '2026', time: 'TBA', venue: 'TBA', city: 'Tirana', country: 'Albania', note: 'with Shpat Deda', tagType: 'special', ticketStatus: 'tba' },
  { id: '19', date: '03', month: 'MAY', year: '2026', time: 'TBA', venue: 'Schaffhauser Jazz Festival', city: 'Schaffhausen', country: 'Switzerland', tagType: 'festival', ticketStatus: 'tba' },
  { id: '20', date: '17', month: 'MAY', year: '2026', time: 'TBA', venue: 'TBA', city: 'Balsareny', country: 'Spain', note: 'Duo with Roger Mas', tagType: 'headline', ticketStatus: 'tba' },
  { id: '21', date: '23', month: 'MAY', year: '2026', time: 'TBA', venue: '38Riv', city: 'Paris', country: 'France', note: 'with Romain Pilon', tagType: 'guest', ticketStatus: 'tba' },
  { id: '22', date: '24', month: 'MAY', year: '2026', time: 'TBA', venue: 'TBA', city: 'Madrid', country: 'Spain', note: 'with DJ Toner', tagType: 'headline', ticketStatus: 'tba' },
  { id: '23', date: '26', month: 'MAY', year: '2026', time: 'TBA', venue: 'TSF Jazz', city: 'Paris', country: 'France', tagType: 'special', ticketStatus: 'tba' },
  { id: '24', date: '25', month: 'JUN', year: '2026', time: 'TBA', venue: 'Jazz à Vienne', city: 'Vienne', country: 'France', tagType: 'festival', ticketStatus: 'tba' },
  { id: '25', date: '19', month: 'JUL', year: '2026', time: 'TBA', venue: 'Festival de Jazz de San Javier', city: 'San Javier', country: 'Spain', tagType: 'festival', ticketStatus: 'tba' },
  { id: '26', date: '12', month: 'NOV', year: '2026', time: 'TBA', venue: 'Auditori de Barcelona', city: 'Barcelona', country: 'Spain', note: 'Constellations', tagType: 'headline', ticketStatus: 'tba' },
];

export default async (req, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  };

  try {
    const store = getStore('concerts');
    const data = await store.get('list', { type: 'json' });
    const concerts = data || DEFAULT_CONCERTS;
    return new Response(JSON.stringify(concerts), { headers });
  } catch {
    return new Response(JSON.stringify(DEFAULT_CONCERTS), { headers });
  }
};

export const config = { path: '/api/concerts-get' };
