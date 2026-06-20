// data.jsx — shared data for the table-tennis app (Nairobi-first, Kenya)

const CITIES = [
  { id: 'nbo', name: 'Nairobi' },
  { id: 'msa', name: 'Mombasa' },
  { id: 'kis', name: 'Kisumu' },
  { id: 'nak', name: 'Nakuru' },
];

const CLUBS = [
  { id: 'city', name: 'City Table Tennis Club',     area: 'Nairobi CBD', cityId: 'nbo', tables: 3, price: 400 },
  { id: 'ali',  name: 'Sir Ali Muslim Club',        area: 'Ngara',       cityId: 'nbo', tables: 4, price: 500 },
  { id: 'tere', name: 'St Teresa Table Tennis Club', area: 'Eastleigh',  cityId: 'nbo', tables: 2, price: 300 },
  { id: 'msa1', name: 'Mombasa Sports Club',        area: 'Mombasa',     cityId: 'msa', tables: 2, price: 350 },
  { id: 'kis1', name: 'Kisumu TT Centre',           area: 'Milimani',    cityId: 'kis', tables: 2, price: 300 },
  { id: 'nak1', name: 'Nakuru Athletic Club',       area: 'Nakuru CBD',  cityId: 'nak', tables: 2, price: 300 },
];

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const STYLES = ['Offensive', 'All-round', 'Defensive'];
const YEARS  = ['Under 1 year', '1–3 years', '3–5 years', '5+ years'];

const AVAIL = [
  { key: 'morn', label: 'Weekday mornings', short: 'Free mornings' },
  { key: 'eve',  label: 'Weekday evenings', short: 'Free evenings' },
  { key: 'wknd', label: 'Weekends',         short: 'Free weekends' },
  { key: 'flex', label: 'Flexible',         short: 'Flexible' },
];

const TONES = ['blue', 'orange', 'ink'];
const _ini = (n) => n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

const ROSTER = [
  // City Table Tennis Club (3 tables)
  { name: 'Stephen Tambua', club: 'city', level: 'Advanced',     style: 'Offensive', years: '5+ years',   avail: 'eve',  dist: '1.1 km', rating: '4.9', sessions: 184, bio: 'Topspin-heavy attacker chasing competitive match practice. Glad to drill multi-ball.' },
  { name: 'Levi Okumu',     club: 'city', level: 'Intermediate', style: 'All-round', years: '1–3 years',  avail: 'eve',  dist: '0.9 km', rating: '4.7', sessions: 96,  bio: 'Steady counter-hitter looking for regular evening rallies near the CBD.' },
  { name: 'Joy Nyokabi',    club: 'city', level: 'Advanced',     style: 'Offensive', years: '3–5 years',  avail: 'wknd', dist: '1.3 km', rating: '4.9', sessions: 198, bio: 'Fast topspin on both wings. Looking for high-tempo match practice.' },
  { name: 'Dennis Musyoki', club: 'city', level: 'Beginner',     style: 'Defensive', years: 'Under 1 year', avail: 'morn', dist: '3.0 km', rating: '4.8', sessions: 18, bio: 'New to the league and improving fast. Keen for patient hitting partners.' },
  { name: 'Jenny Compell',  club: 'city', level: 'Intermediate', style: 'All-round', years: '1–3 years',  avail: 'eve',  dist: '2.5 km', rating: '4.7', sessions: 81,  bio: 'Steady driver who keeps the ball deep. Enjoy long, rhythmic rallies.' },
  // Sir Ali Muslim Club (4 tables)
  { name: 'Josiah Wandera', club: 'ali',  level: 'Advanced',     style: 'Offensive', years: '5+ years',   avail: 'wknd', dist: '2.3 km', rating: '4.9', sessions: 211, bio: 'Big forehand, fast footwork. Up for match play and serve-return practice.' },
  { name: 'Charles Kinyua', club: 'ali',  level: 'Intermediate', style: 'Defensive', years: '3–5 years',  avail: 'eve',  dist: '2.0 km', rating: '4.7', sessions: 88,  bio: 'Reliable blocker. Enjoy controlled, consistent rallies over flashy play.' },
  { name: 'Charles Mwangi', club: 'ali',  level: 'Advanced',     style: 'Offensive', years: '5+ years',   avail: 'flex', dist: '2.7 km', rating: '4.8', sessions: 156, bio: 'Versatile attacker comfortable on both wings. Always up for a proper match.' },
  { name: 'Mandeep Sura',   club: 'ali',  level: 'Intermediate', style: 'All-round', years: '1–3 years',  avail: 'wknd', dist: '3.4 km', rating: '4.7', sessions: 102, bio: 'Backhand-flick specialist. Enjoy quick, attacking exchanges.' },
  { name: 'Allan Singar',   club: 'ali',  level: 'Intermediate', style: 'All-round', years: '3–5 years',  avail: 'wknd', dist: '3.2 km', rating: '4.6', sessions: 119, bio: 'Loop-and-block game. Down for both casual hits and league prep.' },
  // St Teresa Table Tennis Club (2 tables)
  { name: 'Derrick Kipchumba', club: 'tere', level: 'Intermediate', style: 'All-round', years: '1–3 years', avail: 'flex', dist: '1.6 km', rating: '4.6', sessions: 73, bio: 'Mobile player who loves long rallies. Happy to warm up beginners too.' },
  { name: 'Austin Maina',   club: 'tere', level: 'Beginner',     style: 'All-round', years: 'Under 1 year', avail: 'wknd', dist: '1.4 km', rating: '5.0', sessions: 9, bio: 'Just getting started and loving it. Looking for friendly games.' },
  { name: 'Lisa Wele',      club: 'tere', level: 'Advanced',     style: 'Defensive', years: '5+ years',   avail: 'eve',  dist: '2.1 km', rating: '4.9', sessions: 173, bio: 'Modern defender with heavy chop. Great practice if you want to test your loop.' },
  { name: 'Soila Hadija',   club: 'tere', level: 'Intermediate', style: 'Offensive', years: '1–3 years',  avail: 'eve',  dist: '1.8 km', rating: '4.8', sessions: 64,  bio: 'Tricky server who loves third-ball attacks. Happy to share a few serve tips.' },
  { name: 'Becky Masan',    club: 'tere', level: 'Beginner',     style: 'Defensive', years: 'Under 1 year', avail: 'morn', dist: '2.9 km', rating: '4.9', sessions: 22, bio: 'Working on consistency and footwork. Looking for relaxed, encouraging games.' },
].map((p, i) => ({
  ...p, id: 'p' + i, initials: _ini(p.name), first: p.name.split(' ')[0],
  tone: TONES[i % 3],
  availLabel: (AVAIL.find(a => a.key === p.avail) || {}).short,
}));

// ── Club registry: seed clubs + clubs registered on the platform (persisted) ──
const CLUBS_KEY = 'rally_clubs_v1';
(function loadCustomClubs() {
  try {
    const extra = JSON.parse(localStorage.getItem(CLUBS_KEY)) || [];
    extra.forEach(c => { if (!CLUBS.some(x => x.id === c.id)) CLUBS.push(c); });
  } catch (e) {}
})();

// Register a new club on the platform. Persists + returns the created club.
function registerClub({ name, cityId, area, tables, price }) {
  const base = (name || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 18) || 'club';
  let id = base, i = 1;
  while (CLUBS.some(c => c.id === id)) id = base + '-' + (++i);
  const club = { id, name: name.trim(), area: area.trim(), cityId, tables: Number(tables), price: Number(price), custom: true };
  CLUBS.push(club);
  try {
    const extra = JSON.parse(localStorage.getItem(CLUBS_KEY)) || [];
    extra.push(club);
    localStorage.setItem(CLUBS_KEY, JSON.stringify(extra));
  } catch (e) {}
  return club;
}

const clubById  = (id) => CLUBS.find(c => c.id === id);
const cityName  = (id) => (CITIES.find(c => c.id === id) || {}).name;
const clubsInCity = (cityId) => CLUBS.filter(c => c.cityId === cityId);
const playersAtClub = (id) => ROSTER.filter(p => p.club === id).length;
const fmt = (n) => 'KES ' + n.toLocaleString();

Object.assign(window, { CITIES, CLUBS, LEVELS, STYLES, YEARS, AVAIL, ROSTER, registerClub, clubById, cityName, clubsInCity, playersAtClub, fmt });
