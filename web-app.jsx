// web-app.jsx — Rally web shell (relies on data.jsx, web-ui.jsx, web-onboarding.jsx, web-screens.jsx)

const { useState, useEffect } = React;
const KEY = 'rally_web_v1';

const NAV = [
  { id: 'match', label: 'Find a partner', icon: 'search' },
  { id: 'clubs', label: 'Clubs', icon: 'building' },
  { id: 'bookings', label: 'Bookings', icon: 'ticket' },
];

function TopNav({ view, go, me, bookingsCount }) {
  const tab = ['match', 'profile', 'booking', 'confirm'].includes(view) ? 'match' : view;
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 30, background: 'rgba(255,255,255,0.86)',
      backdropFilter: 'blur(14px) saturate(160%)', WebkitBackdropFilter: 'blur(14px) saturate(160%)',
      borderBottom: `1px solid ${T.line}`,
    }}>
      <div className="container" style={{ height: 64, display: 'flex', alignItems: 'center', gap: 24 }}>
        <button className="tap" onClick={() => go('match')} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 0 }}>
          <Logo size={21} />
        </button>
        <nav className="topnav-links" style={{ gap: 4, marginLeft: 8 }}>
          {NAV.map(n => {
            const active = tab === n.id;
            return (
              <button key={n.id} className="tap" onClick={() => go(n.id)} style={{
                display: 'flex', alignItems: 'center', gap: 7, padding: '8px 13px', borderRadius: 11,
                border: 'none', cursor: 'pointer', fontFamily: T.sys, fontSize: 14.5, fontWeight: 600,
                background: active ? T.bgDeep : 'transparent', color: active ? T.ink : T.muted,
              }}>
                <Icon name={n.icon} size={17} color={active ? T.ink : T.muted} />
                {n.label}
                {n.id === 'bookings' && bookingsCount > 0 && (
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', background: T.orange, borderRadius: 9, minWidth: 18, height: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 5px' }}>{bookingsCount}</span>
                )}
              </button>
            );
          })}
        </nav>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="loc-pill" style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13.5, fontWeight: 600, color: T.body, padding: '7px 12px', borderRadius: 11, border: `1px solid ${T.line}`, background: T.card }}>
            <Icon name="pin" size={14} color={T.orange} /> {cityName(me.cityId)}
          </div>
          <Avatar initials={me.initials} size={38} tone="ink" />
        </div>
      </div>
    </header>
  );
}

function TabBar({ view, go, bookingsCount }) {
  const tab = ['match', 'profile', 'booking', 'confirm'].includes(view) ? 'match' : view;
  return (
    <nav className="tabbar">
      {NAV.map(n => {
        const active = tab === n.id;
        return (
          <button key={n.id} className="tap" onClick={() => go(n.id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '9px 0 8px',
            border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sys, position: 'relative',
            color: active ? T.ink : T.muted,
          }}>
            <div style={{ position: 'relative' }}>
              <Icon name={n.icon} size={22} color={active ? T.orange : T.muted} sw={active ? 2 : 1.8} />
              {n.id === 'bookings' && bookingsCount > 0 && (
                <span style={{ position: 'absolute', top: -5, right: -8, fontSize: 10, fontWeight: 700, color: '#fff', background: T.orange, borderRadius: 8, minWidth: 16, height: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>{bookingsCount}</span>
              )}
            </div>
            <span style={{ fontSize: 11, fontWeight: 600 }}>{n.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

// Simple Clubs directory page (web-only surface)
function ClubsPage({ me, onClubFilter, onAddClub }) {
  const list = clubsInCity(me.cityId);
  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 860 }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 26 }}>
        <div>
          <div style={{ fontFamily: T.disp, fontSize: 36, fontWeight: 800, letterSpacing: -1, color: T.ink }}>Clubs in {cityName(me.cityId)}</div>
          <div style={{ fontSize: 15, color: T.muted, marginTop: 8 }}>{list.length} partner clubs you can book a table at.</div>
        </div>
        <Button variant="secondary" size="md" icon="plus" onClick={onAddClub}>List your club</Button>
      </div>
      <div className="grid-partners">
        {list.map(c => (
          <Card key={c.id} hover onClick={() => onClubFilter(c.id)} style={{ padding: 0, overflow: 'hidden' }}>
            <Placeholder label="club photo" height={120} radius={0} tone={T.ink} />
            <div style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                <div>
                  <div style={{ fontSize: 16.5, fontWeight: 700, fontFamily: T.disp, letterSpacing: -0.3 }}>{c.name}</div>
                  <div style={{ fontSize: 13, color: T.muted, marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Icon name="pin" size={13} color={T.faint} /> {c.area}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: T.disp, fontSize: 16, fontWeight: 800 }}>{fmt(c.price)}</div>
                  <div style={{ fontSize: 11.5, color: T.muted }}>/ hr</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${T.line}` }}>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: T.body, display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Icon name="table" size={14} color={T.muted} /> {c.tables} tables
                </span>
                <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 600, color: T.orangeDk, display: 'flex', alignItems: 'center', gap: 4 }}>
                  {playersAtClub(c.id) > 0 ? <>Find players <Icon name="arrowRight" size={15} color={T.orangeDk} /></> : <span style={{ color: T.muted, fontWeight: 500 }}>New · no players yet</span>}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 90,
      background: 'rgba(16,20,31,0.94)', color: '#fff', fontFamily: T.sys, fontSize: 14.5, fontWeight: 600,
      padding: '12px 20px', borderRadius: 13, whiteSpace: 'nowrap', boxShadow: '0 12px 34px rgba(0,0,0,0.28)',
    }}>{msg}</div>
  );
}

const EMPTY_DRAFT = { venueClubId: null, table: null, day: null, time: null, dur: 1 };

function App() {
  const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  const [phase, setPhase] = useState(saved.phase || 'onboarding');
  const [me, setMe] = useState(saved.me || null);
  const [view, setView] = useState(saved.view || 'match');
  const [filters, setFilters] = useState(saved.filters || { level: 'All', club: 'All', avail: 'All' });
  const [partner, setPartner] = useState(saved.partnerId ? ROSTER.find(p => p.id === saved.partnerId) : null);
  const [draft, setDraft] = useState(saved.draft || EMPTY_DRAFT);
  const [bookings, setBookings] = useState(saved.bookings || []);
  const [lastBooking, setLastBooking] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ phase, me, view, filters, partnerId: partner?.id, draft, bookings }));
  }, [phase, me, view, filters, partner, draft, bookings]);

  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 1800); };
  const finishOnboarding = (profile) => { setMe(profile); setPhase('app'); setView('match'); };

  const go = (v) => {
    if (v === 'match') { setPartner(null); }
    setView(v);
  };
  const pickPartner = (p) => { setPartner(p); setView('profile'); };
  const startBooking = () => { setDraft({ ...EMPTY_DRAFT, venueClubId: partner.club }); setView('booking'); };
  const confirmBooking = () => {
    const club = clubById(draft.venueClubId);
    const b = { partner, club, table: draft.table, day: draft.day, time: draft.time, dur: draft.dur };
    setLastBooking(b);
    setBookings(bs => [b, ...bs]);
    setView('confirm');
  };
  const cancelBooking = (i) => { setBookings(bs => bs.filter((_, idx) => idx !== i)); flash('Booking cancelled'); };

  if (phase === 'onboarding' || !me) {
    return <Onboarding onFinish={finishOnboarding} />;
  }

  let page;
  if (view === 'profile' && partner) {
    page = <ProfilePage partner={partner} onBack={() => go('match')} onBook={startBooking} />;
  } else if (view === 'booking' && partner) {
    page = <BookingPage partner={partner} draft={draft} setDraft={setDraft} onBack={() => setView('profile')} onConfirm={confirmBooking} />;
  } else if (view === 'confirm' && (lastBooking || bookings[0])) {
    page = <ConfirmPage booking={lastBooking || bookings[0]} onDone={() => go('match')} onCalendar={() => flash('Added to your calendar ✓')} onBookings={() => setView('bookings')} />;
  } else if (view === 'clubs') {
    page = <ClubsPage me={me} onAddClub={() => setView('club-register')} onClubFilter={(id) => { setFilters({ level: 'All', club: id, avail: 'All' }); go('match'); }} />;
  } else if (view === 'club-register') {
    return <ClubRegister onBack={() => setView('clubs')} onDone={(club) => { setView('clubs'); flash(`${club.name} is now on Rally`); }} />;
  } else if (view === 'bookings') {
    page = <BookingsPage bookings={bookings} onFind={() => go('match')} onCancel={cancelBooking} />;
  } else {
    page = <MatchPage me={me} filters={filters} setFilters={setFilters} onPick={pickPartner} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: T.bg, paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <TopNav view={view} go={go} me={me} bookingsCount={bookings.length} />
      <main>{page}</main>
      <TabBar view={view} go={go} bookingsCount={bookings.length} />
      <Toast msg={toast} />
    </div>
  );
}

window.App = App;
