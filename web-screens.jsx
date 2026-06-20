// web-screens.jsx — Rally page views (relies on data.jsx, web-ui.jsx)

const busyTables = (club) => club.tables >= 4 ? [4] : club.tables === 3 ? [3] : [];
const DAYS = [{ d: 'Fri', n: 20 }, { d: 'Sat', n: 21 }, { d: 'Sun', n: 22 }, { d: 'Mon', n: 23 }, { d: 'Tue', n: 24 }, { d: 'Wed', n: 25 }, { d: 'Thu', n: 26 }];
const TIMES = ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM', '6:00 PM', '7:30 PM'];
const BOOKED = ['12:00 PM', '3:00 PM'];
const DURATIONS = [['45 min', 0.75], ['1 hr', 1], ['90 min', 1.5]];

function PageHead({ kicker, title, sub, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', marginBottom: 26 }}>
      <div>
        {kicker && <div style={{ fontSize: 13, fontWeight: 600, color: T.muted, display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>{kicker}</div>}
        <div style={{ fontFamily: T.disp, fontSize: 36, fontWeight: 800, letterSpacing: -1, color: T.ink, lineHeight: 1.05 }}>{title}</div>
        {sub && <div style={{ fontSize: 15, color: T.muted, marginTop: 8 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

function SectionLabel({ children, icon }) {
  return (
    <div style={{ fontSize: 12.5, fontWeight: 700, color: T.muted, letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
      {icon && <Icon name={icon} size={15} color={T.muted} />}{children}
    </div>
  );
}

// ════════════════════ Match — find a partner ════════════════════
function MatchPage({ me, filters, setFilters, onPick }) {
  const { level, club, avail } = filters;
  const list = ROSTER.filter(p =>
    (level === 'All' || p.level === level) &&
    (club === 'All' || p.club === club) &&
    (avail === 'All' || p.avail === avail));

  const levelOpts = [{ value: 'All', label: 'All levels' }, ...LEVELS.map(l => ({ value: l, label: l }))];
  const clubOpts = [{ value: 'All', label: 'All clubs' }, ...clubsInCity(me.cityId).map(c => ({ value: c.id, label: c.name, sub: c.area }))];
  const availOpts = [{ value: 'All', label: 'Any time' }, ...AVAIL.map(a => ({ value: a.key, label: a.label }))];

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <PageHead
        kicker={<><Icon name="pin" size={14} color={T.orange} /> {cityName(me.cityId)} · near you</>}
        title="Find a partner"
        sub={`${list.length} ${list.length === 1 ? 'player' : 'players'} ready to rally`}
      />
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: T.muted, marginRight: 2 }}>
          <Icon name="sliders" size={16} color={T.muted} /> Filter
        </div>
        <Dropdown variant="pill" activeAccent value={level} options={levelOpts} title="Level" placeholder="Level" onSelect={(v) => setFilters({ ...filters, level: v })} />
        <Dropdown variant="pill" activeAccent value={club} options={clubOpts} title="Club" placeholder="Club" onSelect={(v) => setFilters({ ...filters, club: v })} />
        <Dropdown variant="pill" activeAccent value={avail} options={availOpts} title="Availability" placeholder="When" onSelect={(v) => setFilters({ ...filters, avail: v })} />
        {(level !== 'All' || club !== 'All' || avail !== 'All') && (
          <button className="tap" onClick={() => setFilters({ level: 'All', club: 'All', avail: 'All' })} style={{
            border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sys,
            fontSize: 13.5, fontWeight: 600, color: T.orangeDk, display: 'flex', alignItems: 'center', gap: 4,
          }}><Icon name="close" size={13} color={T.orangeDk} /> Clear</button>
        )}
      </div>

      {list.length > 0 ? (
        <div className="grid-partners">
          {list.map(p => {
            const c = clubById(p.club);
            return (
              <Card key={p.id} hover onClick={() => onPick(p)} style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                  <Avatar initials={p.initials} size={52} tone={p.tone} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 16.5, fontWeight: 700, letterSpacing: -0.3, fontFamily: T.disp }}>{p.name}</span>
                      <SkillChip level={p.level} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', marginTop: 4, fontSize: 13, color: T.muted }}>
                      <Icon name="pin" size={13} color={T.faint} /><span style={{ marginLeft: 4 }}>{c.name}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 13, borderTop: `1px solid ${T.line}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', fontSize: 13, color: T.body }}>
                    <span>{p.dist}</span><MetaDot /><span>{p.style}</span>
                  </div>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: T.green, background: T.greenBg, padding: '4px 10px', borderRadius: 8 }}>{p.availLabel}</span>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: T.muted, fontSize: 15, padding: '72px 20px', lineHeight: 1.6 }}>
          No players match these filters.<br />Try widening your search.
        </div>
      )}
    </div>
  );
}

// ════════════════════ Profile ════════════════════
function ProfilePage({ partner: p, onBack, onBook }) {
  const c = clubById(p.club);
  const stats = [['Sessions', p.sessions], ['Rating', p.rating], ['Years', p.years.replace(' years', '').replace('Under 1', '<1')]];
  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 64 }}>
      <button className="tap" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 8, border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sys, fontSize: 14, fontWeight: 600, color: T.muted, padding: '8px 0', marginBottom: 14 }}>
        <Icon name="arrowLeft" size={17} color={T.muted} /> Back to partners
      </button>
      <div className="two-col">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 24, flexWrap: 'wrap' }}>
            <Avatar initials={p.initials} size={88} tone={p.tone} />
            <div>
              <div style={{ fontFamily: T.disp, fontSize: 30, fontWeight: 800, letterSpacing: -0.8 }}>{p.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 9, flexWrap: 'wrap' }}>
                <SkillChip level={p.level} big />
                <span style={{ fontSize: 14, color: T.muted }}>{p.style}</span>
                <span style={{ fontSize: 14, color: T.muted, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Icon name="pin" size={14} color={T.faint} /> {p.dist}
                </span>
              </div>
            </div>
          </div>

          <Card style={{ display: 'flex', padding: '18px 0', marginBottom: 22 }}>
            {stats.map(([k, v], i) => (
              <React.Fragment key={k}>
                {i > 0 && <div style={{ width: 1, background: T.line, margin: '2px 0' }} />}
                <div style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{ fontFamily: T.disp, fontSize: 24, fontWeight: 800, letterSpacing: -0.5 }}>{v}</div>
                  <div style={{ fontSize: 12.5, color: T.muted, marginTop: 3 }}>{k}</div>
                </div>
              </React.Fragment>
            ))}
          </Card>

          <SectionLabel>About</SectionLabel>
          <div style={{ fontSize: 15, lineHeight: 1.6, color: T.body, marginBottom: 24, textWrap: 'pretty' }}>{p.bio}</div>

          <SectionLabel>Plays</SectionLabel>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 26 }}>
            {[p.style + ' play', 'Match play', p.availLabel].map(t => (
              <span key={t} style={{ fontSize: 13.5, fontWeight: 500, color: T.body, padding: '8px 13px', borderRadius: 11, background: T.card, border: `1px solid ${T.line}` }}>{t}</span>
            ))}
          </div>

          <SectionLabel icon="building">Home club</SectionLabel>
          <Card style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 52, height: 52, flexShrink: 0 }}><Placeholder label="" height={52} radius={12} tone={T.ink} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15.5, fontWeight: 600 }}>{c.name}</div>
              <div style={{ fontSize: 13, color: T.muted, marginTop: 3 }}>{c.area} · {c.tables} tables · {fmt(c.price)}/hr</div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: T.blueDk, background: T.blueBg, padding: '6px 10px', borderRadius: 8 }}>Trains here</span>
          </Card>
        </div>

        {/* Booking CTA rail */}
        <Card className="summary-sticky" style={{ padding: 22 }}>
          <div style={{ fontFamily: T.disp, fontSize: 18, fontWeight: 700, letterSpacing: -0.3, marginBottom: 4 }}>Book a session</div>
          <div style={{ fontSize: 13.5, color: T.muted, lineHeight: 1.5, marginBottom: 18 }}>
            Play with {p.first} at {c.name} or request another club.
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 18 }}>
            <span style={{ fontFamily: T.disp, fontSize: 30, fontWeight: 800, letterSpacing: -0.8 }}>{fmt(c.price)}</span>
            <span style={{ fontSize: 14, color: T.muted }}>/ hour</span>
          </div>
          <Button variant="primary" size="lg" full icon="bolt" onClick={onBook}>Book a session</Button>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14, fontSize: 12.5, color: T.muted }}>
            <Icon name="check" size={14} color={T.green} sw={2.2} /> Free cancellation up to 2h before
          </div>
        </Card>
      </div>
    </div>
  );
}

// ════════════════════ Booking — venue + table + schedule ════════════════════
function BookingPage({ partner, draft, setDraft, onBack, onConfirm }) {
  const [showOthers, setShowOthers] = React.useState(false);
  const home = clubById(partner.club);
  const sel = clubById(draft.venueClubId);
  const others = clubsInCity(home.cityId).filter(cc => cc.id !== home.id);
  const tables = Array.from({ length: sel.tables }, (_, i) => i + 1);
  const busy = busyTables(sel);

  const ready = draft.table != null && draft.day != null && draft.time != null;
  const total = ready ? Math.round(sel.price * DURATIONS[draft.dur][1]) : Math.round(sel.price);

  const ClubRow = ({ cc, isHome }) => {
    const active = cc.id === draft.venueClubId;
    return (
      <Card sel={active} onClick={() => setDraft({ ...draft, venueClubId: cc.id, table: null })} style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 48, height: 48, flexShrink: 0 }}><Placeholder label="" height={48} radius={11} tone={active ? T.ink : '#C3C8D2'} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 15.5, fontWeight: 600 }}>{cc.name}</span>
            {isHome && <span style={{ fontSize: 11, fontWeight: 700, color: T.orangeDk, background: T.orangeBg, padding: '3px 8px', borderRadius: 7 }}>{partner.first}'s club</span>}
          </div>
          <div style={{ fontSize: 13, color: T.muted, marginTop: 3 }}>{cc.area} · {cc.tables} tables</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: T.disp, fontSize: 16, fontWeight: 700 }}>{fmt(cc.price)}</div>
          <div style={{ fontSize: 11.5, color: T.muted }}>/ hr</div>
        </div>
      </Card>
    );
  };

  return (
    <div className="container" style={{ paddingTop: 24, paddingBottom: 120 }}>
      <button className="tap" onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 8, border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sys, fontSize: 14, fontWeight: 600, color: T.muted, padding: '8px 0', marginBottom: 14 }}>
        <Icon name="arrowLeft" size={17} color={T.muted} /> Back to profile
      </button>
      <PageHead title="Book your session" sub={`Set up where and when you'll play with ${partner.first}.`} />

      <div className="book-two">
        <div>
          {/* Venue */}
          <SectionLabel icon="building">Where to play</SectionLabel>
          <div style={{ marginBottom: 4 }}><ClubRow cc={home} isHome /></div>
          <button className="tap" onClick={() => setShowOthers(s => !s)} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', cursor: 'pointer',
            padding: '13px 4px', border: 'none', background: 'transparent', fontFamily: T.sys,
          }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: T.body }}>Request another club</span>
            <Icon name="down" size={16} color={T.muted} sw={2} />
          </button>
          {showOthers && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 8 }}>
              {others.map(cc => <ClubRow key={cc.id} cc={cc} />)}
            </div>
          )}

          {/* Tables */}
          <div style={{ marginTop: 26 }}>
            <SectionLabel icon="table">Pick a table · {sel.name}</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 12 }}>
              {tables.map(n => {
                const isBusy = busy.includes(n), s = draft.table === n;
                return (
                  <div key={n} className={isBusy ? '' : 'tap'} onClick={() => !isBusy && setDraft({ ...draft, table: n })} style={{
                    height: 62, borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
                    cursor: isBusy ? 'default' : 'pointer', background: s ? T.ink : isBusy ? '#F1F2F6' : T.card,
                    border: `1.5px solid ${s ? T.ink : T.line}`, opacity: isBusy ? 0.6 : 1, transition: 'all .15s',
                  }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: s ? '#fff' : isBusy ? T.faint : T.ink }}>Table {n}</span>
                    <span style={{ fontSize: 11.5, fontWeight: 500, color: s ? 'rgba(255,255,255,0.85)' : isBusy ? T.faint : T.green }}>{isBusy ? 'Booked' : s ? 'Selected' : 'Open'}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Date */}
          <div style={{ marginTop: 30 }}>
            <SectionLabel icon="calendar">Date · June 2026</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))', gap: 10 }}>
              {DAYS.map((dd, i) => {
                const s = draft.day === i;
                return (
                  <div key={dd.n} className="tap" onClick={() => setDraft({ ...draft, day: i })} style={{
                    height: 66, borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
                    cursor: 'pointer', background: s ? T.ink : T.card, border: `1.5px solid ${s ? T.ink : T.line}`,
                    boxShadow: s ? `0 8px 18px ${T.ink}26` : 'none', transition: 'all .15s',
                  }}>
                    <span style={{ fontSize: 11.5, fontWeight: 600, color: s ? 'rgba(255,255,255,0.8)' : T.muted }}>{dd.d}</span>
                    <span style={{ fontFamily: T.disp, fontSize: 19, fontWeight: 800, color: s ? '#fff' : T.ink }}>{dd.n}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Time */}
          <div style={{ marginTop: 28 }}>
            <SectionLabel icon="clock">Available times</SectionLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 10 }}>
              {TIMES.map((t, i) => {
                const off = BOOKED.includes(t), s = draft.time === i;
                return (
                  <div key={t} className={off ? '' : 'tap'} onClick={() => !off && setDraft({ ...draft, time: i })} style={{
                    height: 46, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 600, cursor: off ? 'default' : 'pointer',
                    background: s ? T.orange : off ? '#F1F2F6' : T.card, color: s ? '#fff' : off ? T.faint : T.body,
                    border: `1.5px solid ${s ? T.orange : T.line}`, textDecoration: off ? 'line-through' : 'none', opacity: off ? 0.7 : 1, transition: 'all .15s',
                  }}>{t.replace(':00', '')}</div>
                );
              })}
            </div>
          </div>

          {/* Duration */}
          <div style={{ marginTop: 28 }}>
            <SectionLabel>Duration</SectionLabel>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {DURATIONS.map(([label], i) => (
                <div key={label} className="tap" onClick={() => setDraft({ ...draft, dur: i })} style={{
                  flex: '1 1 100px', minWidth: 100, height: 46, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14.5, fontWeight: 600, cursor: 'pointer', background: draft.dur === i ? T.ink : T.card,
                  color: draft.dur === i ? '#fff' : T.body, border: `1.5px solid ${draft.dur === i ? T.ink : T.line}`, transition: 'all .15s',
                }}>{label}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary rail (desktop) */}
        <Card className="summary-sticky summary-rail" style={{ padding: 22 }}>
          <div style={{ fontFamily: T.disp, fontSize: 18, fontWeight: 700, letterSpacing: -0.3, marginBottom: 16 }}>Booking summary</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 16, borderBottom: `1px solid ${T.line}`, marginBottom: 16 }}>
            <Avatar initials={partner.initials} size={42} tone={partner.tone} />
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 600 }}>{partner.name}</div>
              <div style={{ fontSize: 12.5, color: T.muted, marginTop: 1 }}>{partner.level} · {partner.style}</div>
            </div>
          </div>
          <SummaryRows draft={draft} sel={sel} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0 18px' }}>
            <span style={{ fontSize: 15, fontWeight: 600, color: T.body }}>Total</span>
            <span style={{ fontFamily: T.disp, fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>{fmt(total)}</span>
          </div>
          <Button variant="primary" size="lg" full disabled={!ready} onClick={onConfirm}>
            {ready ? 'Confirm booking' : 'Complete your selection'}
          </Button>
        </Card>
      </div>

      {/* Sticky confirm bar (mobile) */}
      <div className="confirm-bar">
        <div>
          <div style={{ fontSize: 12, color: T.muted, fontWeight: 600 }}>{ready ? `${DAYS[draft.day].d} ${DAYS[draft.day].n} · ${TIMES[draft.time]}` : 'Pick a table, day & time'}</div>
          <div style={{ fontFamily: T.disp, fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>{fmt(total)}</div>
        </div>
        <Button variant="primary" size="lg" disabled={!ready} onClick={onConfirm}>Confirm</Button>
      </div>
    </div>
  );
}

function SummaryRows({ draft, sel }) {
  const rows = [
    ['building', 'Club', sel.name],
    ['table', 'Table', draft.table ? `Table ${draft.table}` : '—'],
    ['calendar', 'Date', draft.day != null ? `${DAYS[draft.day].d}, Jun ${DAYS[draft.day].n}` : '—'],
    ['clock', 'Time', draft.time != null ? `${TIMES[draft.time]} · ${DURATIONS[draft.dur][0]}` : '—'],
  ];
  return (
    <div>
      {rows.map(([icon, k, v]) => (
        <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '7px 0' }}>
          <Icon name={icon} size={16} color={T.muted} />
          <span style={{ fontSize: 13, color: T.muted, width: 52 }}>{k}</span>
          <span style={{ flex: 1, fontSize: 13.5, fontWeight: 600, textAlign: 'right', color: v === '—' ? T.faint : T.ink }}>{v}</span>
        </div>
      ))}
    </div>
  );
}

// ════════════════════ Confirm ════════════════════
function ConfirmPage({ booking, onDone, onCalendar, onBookings }) {
  const { partner, club, table, day, time, dur } = booking;
  const total = Math.round(club.price * DURATIONS[dur][1]);
  const rows = [
    ['calendar', 'When', `${DAYS[day].d}, Jun ${DAYS[day].n} · ${TIMES[time]}`],
    ['clock', 'Duration', DURATIONS[dur][0]],
    ['pin', 'Where', `${club.name} · Table ${table}`],
    ['user', 'Partner', `${partner.name} · ${partner.level}`],
  ];
  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 64, maxWidth: 560 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 8 }}>
        <div style={{ width: 80, height: 80, borderRadius: 40, background: T.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 14px 32px ${T.orange}44` }}>
          <Icon name="check" size={40} color="#fff" sw={2.6} />
        </div>
        <div style={{ fontFamily: T.disp, fontSize: 30, fontWeight: 800, letterSpacing: -0.9, marginTop: 22 }}>You're booked!</div>
        <div style={{ fontSize: 15, color: T.muted, marginTop: 8, maxWidth: 360, lineHeight: 1.5 }}>
          {partner.first} has been notified. See you at the table.
        </div>
      </div>
      <Card style={{ marginTop: 26, padding: '6px 20px' }}>
        {rows.map(([icon, k, v], i) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 0', borderBottom: i < rows.length - 1 ? `1px solid ${T.line}` : 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: T.orangeBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={icon} size={18} color={T.orange} />
            </div>
            <div style={{ fontSize: 13.5, color: T.muted, fontWeight: 500, width: 72 }}>{k}</div>
            <div style={{ flex: 1, fontSize: 14.5, fontWeight: 600, textAlign: 'right' }}>{v}</div>
          </div>
        ))}
      </Card>
      <div style={{ marginTop: 14, padding: '15px 20px', borderRadius: 14, background: T.orangeBg, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: T.orangeDk }}>Total</span>
        <span style={{ fontFamily: T.disp, fontSize: 20, fontWeight: 800, letterSpacing: -0.5, color: T.orangeDk }}>{fmt(total)}</span>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
        <Button variant="dark" size="lg" icon="calendar" onClick={onCalendar} style={{ flex: '1 1 180px' }}>Add to calendar</Button>
        <Button variant="secondary" size="lg" icon="ticket" onClick={onBookings} style={{ flex: '1 1 160px' }}>My bookings</Button>
      </div>
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <button className="tap" onClick={onDone} style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: T.sys, fontSize: 14.5, fontWeight: 600, color: T.muted, padding: '12px 0' }}>Find another partner</button>
      </div>
    </div>
  );
}

// ════════════════════ My bookings ════════════════════
function BookingsPage({ bookings, onFind, onCancel }) {
  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 64, maxWidth: 720 }}>
      <PageHead title="My bookings" sub={bookings.length ? `${bookings.length} upcoming ${bookings.length === 1 ? 'session' : 'sessions'}` : null} />
      {bookings.length === 0 ? (
        <Card style={{ padding: '56px 28px', textAlign: 'center' }}>
          <div style={{ width: 60, height: 60, borderRadius: 30, background: T.bgDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
            <Icon name="ticket" size={26} color={T.muted} />
          </div>
          <div style={{ fontFamily: T.disp, fontSize: 20, fontWeight: 700, letterSpacing: -0.4 }}>No sessions yet</div>
          <div style={{ fontSize: 14.5, color: T.muted, marginTop: 8, marginBottom: 22, lineHeight: 1.5 }}>
            Find a partner and book a table to get your first rally on the calendar.
          </div>
          <Button variant="primary" size="lg" icon="search" onClick={onFind}>Find a partner</Button>
        </Card>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {bookings.map((b, i) => {
            const total = Math.round(b.club.price * DURATIONS[b.dur][1]);
            return (
              <Card key={i} style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: T.ink, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, opacity: 0.7 }}>{DAYS[b.day].d}</span>
                  <span style={{ fontFamily: T.disp, fontSize: 20, fontWeight: 800 }}>{DAYS[b.day].n}</span>
                </div>
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, fontFamily: T.disp, letterSpacing: -0.3 }}>{b.partner.name}</span>
                    <SkillChip level={b.partner.level} />
                  </div>
                  <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>
                    {TIMES[b.time]} · {DURATIONS[b.dur][0]} · {b.club.name} · Table {b.table}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontFamily: T.disp, fontSize: 17, fontWeight: 800, letterSpacing: -0.4 }}>{fmt(total)}</span>
                  <button className="tap" onClick={() => onCancel(i)} style={{ border: `1.5px solid ${T.lineSt}`, background: T.card, cursor: 'pointer', fontFamily: T.sys, fontSize: 13, fontWeight: 600, color: T.body, padding: '8px 14px', borderRadius: 11 }}>Cancel</button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { MatchPage, ProfilePage, BookingPage, ConfirmPage, BookingsPage, DAYS, TIMES, DURATIONS });
