// web-onboarding.jsx — Rally web onboarding (relies on data.jsx, web-ui.jsx)

const APP_NAME = 'Rally';
const ONB_STEPS = 4;

function initialsOf(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '–';
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

// ── Left brand panel (desktop only) ──
function BrandPanel() {
  return (
    <div className="onb-brand" style={{
      background: T.ink, color: '#fff', padding: '56px 52px', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '100%',
    }}>
      <div style={{
        position: 'absolute', top: -90, right: -90, width: 320, height: 320, borderRadius: '50%',
        background: T.orange, opacity: 0.14, filter: 'blur(8px)',
      }} />
      <div style={{
        position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, borderRadius: '50%',
        border: '2px solid rgba(255,255,255,0.08)',
      }} />
      <Logo size={24} color="#fff" />
      <div style={{ position: 'relative' }}>
        <div style={{ fontFamily: T.disp, fontSize: 46, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.4, textWrap: 'balance' }}>
          Find your next<br />table-tennis match.
        </div>
        <div style={{ fontSize: 16.5, color: 'rgba(255,255,255,0.62)', marginTop: 18, maxWidth: 340, lineHeight: 1.5 }}>
          Match with players at your level across Nairobi, then book a table at your club — all in a few taps.
        </div>
        <div style={{ display: 'flex', gap: 28, marginTop: 36 }}>
          {[['15+', 'players nearby'], ['6', 'partner clubs'], ['KES 300', 'from / hour']].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: T.disp, fontSize: 25, fontWeight: 800, letterSpacing: -0.6 }}>{n}</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.4)' }}>Nairobi · Mombasa · Kisumu · Nakuru</div>
    </div>
  );
}

// ── Welcome ──
function Welcome({ onStart, onSkip, onClub }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100%', padding: '48px 12px', maxWidth: 380, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
      <div className="onb-logo-sm" style={{ marginBottom: 28 }}><Logo size={22} /></div>
      <div style={{ fontFamily: T.disp, fontSize: 32, fontWeight: 800, letterSpacing: -1, color: T.ink, textWrap: 'balance' }}>
        Welcome to Rally
      </div>
      <div style={{ fontSize: 15.5, color: T.muted, marginTop: 10, lineHeight: 1.5 }}>
        Create your player profile so we can match you with the right partners. Takes about a minute.
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 32 }}>
        <Button variant="dark" size="lg" full onClick={onStart} icon="user">Create your profile</Button>
        <Button variant="secondary" size="lg" full onClick={onSkip}>I already have an account</Button>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '22px 0' }}>
        <div style={{ flex: 1, height: 1, background: T.line }} />
        <span style={{ fontSize: 12.5, color: T.faint, fontWeight: 500 }}>run a club?</span>
        <div style={{ flex: 1, height: 1, background: T.line }} />
      </div>
      <button className="tap" onClick={onClub} style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%',
        padding: '13px 18px', borderRadius: 13, cursor: 'pointer', background: 'transparent',
        border: `1.5px dashed ${T.lineSt}`, fontFamily: T.sys, fontSize: 14.5, fontWeight: 600, color: T.body,
      }}>
        <Icon name="building" size={17} color={T.muted} /> List your club on Rally
      </button>
      <div style={{ fontSize: 12.5, color: T.faint, marginTop: 20, textAlign: 'center' }}>
        By continuing you agree to Rally's terms & community rules.
      </div>
    </div>
  );
}

// ── Number stepper ──
function NumberStepper({ value, set, min = 1, max = 12 }) {
  const btn = (label, on, disabled) => (
    <button className={disabled ? '' : 'tap'} onClick={disabled ? undefined : on} disabled={disabled} style={{
      width: 46, height: 50, borderRadius: 12, flexShrink: 0, cursor: disabled ? 'default' : 'pointer',
      background: T.card, border: `1.5px solid ${T.lineSt}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
      opacity: disabled ? 0.4 : 1,
    }}><Icon name={label} size={18} color={T.ink} sw={2.2} /></button>
  );
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      {btn('minus', () => set(value - 1), value <= min)}
      <div style={{ flex: 1, height: 50, borderRadius: 12, border: `1.5px solid ${T.line}`, background: T.card, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.disp, fontSize: 18, fontWeight: 700 }}>
        {value} <span style={{ fontFamily: T.sys, fontSize: 14, fontWeight: 500, color: T.muted, marginLeft: 6 }}>{value === 1 ? 'table' : 'tables'}</span>
      </div>
      {btn('plus', () => set(value + 1), value >= max)}
    </div>
  );
}

// ── Club registration (used pre-login from Welcome, and in-app from Clubs) ──
function ClubRegister({ onBack, onDone }) {
  const [f, setF] = React.useState({ name: '', cityId: '', area: '', tables: 4, price: 400 });
  const [done, setDone] = React.useState(null);
  const set = (patch) => setF(s => ({ ...s, ...patch }));
  const priceOk = f.price !== '' && Number(f.price) >= 0;
  const ready = f.name.trim().length > 1 && f.cityId && f.area.trim().length > 1 && f.tables >= 1 && priceOk;
  const cityOpts = CITIES.map(c => ({ value: c.id, label: c.name }));

  const submit = () => { if (ready) setDone(registerClub(f)); };

  return (
    <div style={{ minHeight: '100vh', background: T.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <button className="tap" onClick={() => done ? onDone(done) : onBack()} style={{
          width: 38, height: 38, borderRadius: 12, flexShrink: 0, cursor: 'pointer',
          background: T.card, border: `1.5px solid ${T.lineSt}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="arrowLeft" size={17} color={T.ink} sw={2} /></button>
        <Logo size={20} />
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '12px 24px 56px' }}>
        <div style={{ width: '100%', maxWidth: 460 }}>
          {done ? (
            <div style={{ textAlign: 'center', paddingTop: 28 }}>
              <div style={{ width: 80, height: 80, borderRadius: 40, background: T.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 14px 32px ${T.orange}44`, margin: '0 auto' }}>
                <Icon name="check" size={40} color="#fff" sw={2.6} />
              </div>
              <div style={{ fontFamily: T.disp, fontSize: 28, fontWeight: 800, letterSpacing: -0.8, marginTop: 22 }}>{done.name} is live</div>
              <div style={{ fontSize: 15, color: T.muted, marginTop: 10, lineHeight: 1.5 }}>
                Your club is now on Rally. Players in {cityName(done.cityId)} can pick it as their home club and book its {done.tables} {done.tables === 1 ? 'table' : 'tables'}.
              </div>
              <Card style={{ padding: 16, marginTop: 24, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 48, height: 48, flexShrink: 0 }}><Placeholder label="" height={48} radius={11} tone={T.ink} /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15.5, fontWeight: 600 }}>{done.name}</div>
                  <div style={{ fontSize: 13, color: T.muted, marginTop: 3 }}>{done.area} · {done.tables} tables · {fmt(done.price)}/hr</div>
                </div>
              </Card>
              <div style={{ marginTop: 24 }}><Button variant="dark" size="lg" full onClick={() => onDone(done)}>Done</Button></div>
            </div>
          ) : (
            <React.Fragment>
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontFamily: T.disp, fontSize: 28, fontWeight: 800, letterSpacing: -0.8, color: T.ink }}>List your club</div>
                <div style={{ fontSize: 14.5, color: T.muted, marginTop: 8, lineHeight: 1.45 }}>Add your club so players can find it during registration and book your tables.</div>
              </div>
              <FieldLabel>Club name</FieldLabel>
              <div style={{ marginBottom: 18 }}><TextField value={f.name} onChange={(v) => set({ name: v })} placeholder="e.g. Westlands Table Tennis Club" autoFocus /></div>
              <FieldLabel>City</FieldLabel>
              <div style={{ marginBottom: 18 }}><Dropdown value={f.cityId} placeholder="Select the city" title="City" options={cityOpts} onSelect={(v) => set({ cityId: v })} /></div>
              <FieldLabel>Area / neighbourhood</FieldLabel>
              <div style={{ marginBottom: 18 }}><TextField value={f.area} onChange={(v) => set({ area: v })} placeholder="e.g. Westlands" /></div>
              <FieldLabel hint="how many you'll list for booking">Tables</FieldLabel>
              <div style={{ marginBottom: 18 }}><NumberStepper value={f.tables} set={(v) => set({ tables: v })} /></div>
              <FieldLabel hint="per table, per hour">Price (KES)</FieldLabel>
              <PriceField value={f.price} onChange={(v) => set({ price: v })} />
              <div style={{ marginTop: 28 }}><Button variant="primary" size="lg" full disabled={!ready} onClick={submit} icon="building">List club on Rally</Button></div>
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
}

function PriceField({ value, onChange }) {
  const [foc, setFoc] = React.useState(false);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', height: 50, borderRadius: 13,
      border: `1.5px solid ${foc ? T.ink : T.line}`, background: T.card, overflow: 'hidden', transition: 'border-color .15s',
    }}>
      <span style={{ padding: '0 14px', fontSize: 15, fontWeight: 600, color: T.muted, borderRight: `1px solid ${T.line}`, alignSelf: 'stretch', display: 'flex', alignItems: 'center' }}>KES</span>
      <input value={value} onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ''))} inputMode="numeric" placeholder="400"
        onFocus={() => setFoc(true)} onBlur={() => setFoc(false)}
        style={{ flex: 1, height: '100%', border: 'none', outline: 'none', background: 'transparent', padding: '0 16px', fontFamily: T.sys, fontSize: 15.5, color: T.ink }} />
      <span style={{ padding: '0 16px', fontSize: 14, color: T.faint }}>/ hr</span>
    </div>
  );
}

// ── Wizard step body ──
function WizardBody({ step, me, set }) {
  const cityOpts = CITIES.map(c => ({ value: c.id, label: c.name }));
  const clubOpts = (me.cityId ? clubsInCity(me.cityId) : []).map(c => ({ value: c.id, label: c.name, sub: `${c.area} · ${c.tables} tables` }));
  const yearOpts = YEARS.map(y => ({ value: y, label: y }));

  if (step === 0) return (
    <React.Fragment>
      <StepHead title="What's your name?" sub="This is how partners will see you on Rally." />
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <div style={{ position: 'relative' }}>
          <Avatar initials={me.name.trim() ? initialsOf(me.name) : '–'} size={68} tone="blue" />
          <div style={{ position: 'absolute', bottom: -3, right: -3, width: 26, height: 26, borderRadius: 13, background: T.ink, border: '3px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="camera" size={13} color="#fff" sw={2} />
          </div>
        </div>
        <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.4 }}>We'll use your initials<br />until you add a photo.</div>
      </div>
      <FieldLabel>Full name</FieldLabel>
      <TextField value={me.name} onChange={(v) => set({ name: v })} placeholder="e.g. Stephen Tambua" autoFocus />
    </React.Fragment>
  );

  if (step === 1) return (
    <React.Fragment>
      <StepHead title="Where do you play?" sub="Pick your city, then the club you're a member of." />
      <FieldLabel>City</FieldLabel>
      <div style={{ marginBottom: 18 }}>
        <Dropdown value={me.cityId} placeholder="Select your city" title="City" options={cityOpts} onSelect={(v) => set({ cityId: v, clubId: null })} />
      </div>
      <FieldLabel>Home club</FieldLabel>
      <Dropdown value={me.clubId} placeholder={me.cityId ? 'Select your club' : 'Choose a city first'} title="Home club"
        options={clubOpts} disabled={!me.cityId} onSelect={(v) => set({ clubId: v })} />
      {me.clubId && (
        <div style={{ marginTop: 14, fontSize: 13.5, color: T.muted, display: 'flex', alignItems: 'center', gap: 7 }}>
          <Icon name="table" size={15} color={T.muted} /> {clubById(me.clubId).tables} tables · {fmt(clubById(me.clubId).price)}/hr
        </div>
      )}
    </React.Fragment>
  );

  if (step === 2) return (
    <React.Fragment>
      <StepHead title="Your game" sub="Helps us match you with the right partners." />
      <FieldLabel>Level of play</FieldLabel>
      <div style={{ marginBottom: 22 }}>
        <RadioCards value={me.level} onChange={(v) => set({ level: v })} options={[
          { value: 'Beginner', label: 'Beginner', sub: 'Learning the basics' },
          { value: 'Intermediate', label: 'Intermediate', sub: 'Comfortable in rallies' },
          { value: 'Advanced', label: 'Advanced', sub: 'Competitive / league play' },
        ]} />
      </div>
      <FieldLabel>Playing style</FieldLabel>
      <RadioCards cols={3} value={me.style} onChange={(v) => set({ style: v })} options={STYLES} />
    </React.Fragment>
  );

  if (step === 3) return (
    <React.Fragment>
      <StepHead title="Experience & availability" sub="When are you usually free to train?" />
      <FieldLabel>Years playing</FieldLabel>
      <div style={{ marginBottom: 22 }}>
        <Dropdown value={me.years} placeholder="Select experience" title="Years playing" options={yearOpts} onSelect={(v) => set({ years: v })} />
      </div>
      <FieldLabel>Typical availability</FieldLabel>
      <Chips options={AVAIL.map(a => ({ value: a.key, label: a.label }))} values={me.avail}
        onToggle={(v) => set({ avail: me.avail.includes(v) ? me.avail.filter(x => x !== v) : [...me.avail, v] })} />
    </React.Fragment>
  );

  // review
  const club = clubById(me.clubId);
  const rows = [
    ['City', cityName(me.cityId)],
    ['Home club', club ? club.name : '—'],
    ['Level', me.level],
    ['Style', me.style],
    ['Experience', me.years],
    ['Available', me.avail.map(k => (AVAIL.find(a => a.key === k) || {}).label).join(', ')],
  ];
  return (
    <React.Fragment>
      <StepHead title="You're all set!" sub="Here's your player profile — you can edit it anytime." />
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
        <Avatar initials={initialsOf(me.name)} size={60} tone="blue" />
        <div>
          <div style={{ fontFamily: T.disp, fontSize: 21, fontWeight: 700, letterSpacing: -0.4 }}>{me.name}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 6, alignItems: 'center' }}>
            <SkillChip level={me.level} />
            <span style={{ fontSize: 13, color: T.muted, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Icon name="pin" size={13} color={T.faint} /> {club ? club.name : ''}
            </span>
          </div>
        </div>
      </div>
      <Card style={{ padding: '4px 16px' }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', padding: '13px 0', borderBottom: i < rows.length - 1 ? `1px solid ${T.line}` : 'none' }}>
            <div style={{ fontSize: 13.5, color: T.muted, width: 120 }}>{k}</div>
            <div style={{ flex: 1, fontSize: 14, fontWeight: 600, textAlign: 'right', color: T.ink }}>{v}</div>
          </div>
        ))}
      </Card>
    </React.Fragment>
  );
}

function StepHead({ title, sub }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontFamily: T.disp, fontSize: 27, fontWeight: 800, letterSpacing: -0.7, color: T.ink, textWrap: 'balance' }}>{title}</div>
      {sub && <div style={{ fontSize: 14.5, color: T.muted, marginTop: 7, lineHeight: 1.45 }}>{sub}</div>}
    </div>
  );
}

// ── Onboarding controller ──
function Onboarding({ onFinish }) {
  const [stage, setStage] = React.useState('welcome'); // 'welcome' | 0..4
  const [me, setMe] = React.useState({ name: '', cityId: 'nbo', clubId: null, level: '', style: '', years: '', avail: [] });
  const set = (patch) => setMe(m => ({ ...m, ...patch }));

  const finishProfile = () => onFinish({ ...me, initials: initialsOf(me.name), first: me.name.trim().split(/\s+/)[0] });
  const skipDemo = () => onFinish({ name: 'Alex Kamau', cityId: 'nbo', clubId: 'city', level: 'Intermediate', style: 'All-round', years: '1–3 years', avail: ['eve'], initials: 'AK', first: 'Alex' });

  if (stage === 'club') {
    return <ClubRegister onBack={() => setStage('welcome')} onDone={() => setStage('welcome')} />;
  }

  let panel;
  if (stage === 'welcome') {
    panel = <Welcome onStart={() => setStage(0)} onSkip={skipDemo} onClub={() => setStage('club')} />;
  } else {
    const step = stage;
    const valid = [
      () => me.name.trim().length > 1,
      () => me.cityId && me.clubId,
      () => me.level && me.style,
      () => me.years && me.avail.length > 0,
    ];
    const isReview = step === ONB_STEPS;
    const ready = isReview ? true : valid[step]();
    panel = (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100%', padding: '40px 12px', maxWidth: 400, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
        <div className="onb-logo-sm" style={{ marginBottom: 24 }}><Logo size={20} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26 }}>
          <button className="tap" onClick={() => setStage(step === 0 ? 'welcome' : step - 1)} style={{
            width: 38, height: 38, borderRadius: 12, flexShrink: 0, cursor: 'pointer',
            background: T.card, border: `1.5px solid ${T.lineSt}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><Icon name="arrowLeft" size={17} color={T.ink} sw={2} /></button>
          <div style={{ flex: 1 }}><ProgressBar step={step} total={ONB_STEPS} /></div>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: T.muted, fontFamily: T.disp }}>{Math.min(step + 1, ONB_STEPS)}/{ONB_STEPS}</span>
        </div>
        <WizardBody step={step} me={me} set={set} />
        <div style={{ marginTop: 28 }}>
          <Button variant="primary" size="lg" full disabled={!ready} onClick={isReview ? finishProfile : () => setStage(step + 1)}>
            {isReview ? `Enter ${APP_NAME}` : 'Continue'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: T.bg }}>
      <div className="onb-split" style={{ minHeight: '100vh' }}>
        <BrandPanel />
        <div style={{ background: T.bg, display: 'flex', padding: '0 24px' }}>{panel}</div>
      </div>
    </div>
  );
}

Object.assign(window, { Onboarding, ClubRegister, APP_NAME, initialsOf });
