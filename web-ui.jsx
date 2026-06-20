// web-ui.jsx — web design system for Rally (relies on data.jsx)
// Ink + orange, display font Schibsted Grotesk. Exports to window.

const T = {
  ink:    '#10141F',
  body:   '#3A4150',
  muted:  '#838B9C',
  faint:  '#AEB4C2',
  line:   '#E7EAF1',
  lineSt: '#DCE0E9',
  card:   '#FFFFFF',
  bg:     '#F5F6F9',
  bgDeep: '#EDEFF4',
  orange:   '#FF6A1A',
  orangeDk: '#D9540B',
  orangeBg: '#FFEAD9',
  blueBg:   '#EDEEF2',
  blueDk:   '#0C0E13',
  green:    '#1AA06A',
  greenBg:  '#E3F5EC',
  sys:  '-apple-system, "SF Pro Text", system-ui, "Segoe UI", sans-serif',
  disp: '"Schibsted Grotesk", -apple-system, system-ui, sans-serif',
};

// ── Icons ──
function Icon({ name, size = 18, color = 'currentColor', sw = 1.8 }) {
  const p = { fill: 'none', stroke: color, strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    pin: <><path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z" {...p}/><circle cx="12" cy="10" r="2.4" {...p}/></>,
    star: <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.2l5.9-.9L12 3z" {...p}/>,
    clock: <><circle cx="12" cy="12" r="9" {...p}/><path d="M12 7v5l3.5 2" {...p}/></>,
    calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="3" {...p}/><path d="M3.5 9.5h17M8 3v4M16 3v4" {...p}/></>,
    table: <><rect x="3" y="6.5" width="18" height="9" rx="1.6" {...p}/><path d="M12 6.5v12M3 18.5h4M17 18.5h4M12 11h.01" {...p}/></>,
    check: <path d="M5 12.5l4.5 4.5L19 7" {...p}/>,
    bolt: <path d="M13 3L5 13h5l-1 8 8-10h-5l1-8z" {...p}/>,
    chevron: <path d="M9 5l7 7-7 7" {...p}/>,
    down: <path d="M5 8.5l7 7 7-7" {...p}/>,
    arrowLeft: <path d="M11 5l-7 7 7 7M4 12h16" {...p}/>,
    arrowRight: <path d="M13 5l7 7-7 7M20 12H4" {...p}/>,
    search: <><circle cx="11" cy="11" r="7" {...p}/><path d="M20 20l-3.5-3.5" {...p}/></>,
    user: <><circle cx="12" cy="8" r="4" {...p}/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" {...p}/></>,
    ticket: <><path d="M4 8a2 2 0 012-2h12a2 2 0 012 2v1.5a2.5 2.5 0 000 5V16a2 2 0 01-2 2H6a2 2 0 01-2-2v-1.5a2.5 2.5 0 000-5z" {...p}/><path d="M14 6v12" {...p} strokeDasharray="2 2.5"/></>,
    building: <><rect x="5" y="3" width="14" height="18" rx="2" {...p}/><path d="M9 7h0M12 7h0M15 7h0M9 11h0M12 11h0M15 11h0M9 15h0M15 15h0M10.5 21v-3.5h3V21" {...p}/></>,
    close: <path d="M6 6l12 12M18 6L6 18" {...p}/>,
    sliders: <><path d="M4 7h10M18 7h2M4 17h2M10 17h10" {...p}/><circle cx="16" cy="7" r="2.2" {...p}/><circle cx="8" cy="17" r="2.2" {...p}/></>,
    plus: <path d="M12 5v14M5 12h14" {...p}/>,
    minus: <path d="M5 12h14" {...p}/>,
    camera: <><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z" {...p}/><circle cx="12" cy="13" r="3.4" {...p}/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0, display: 'block' }}>{paths[name]}</svg>;
}

// ── Logo ──
function Logo({ size = 22, color = T.ink }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
      <div style={{
        width: size * 1.14, height: size * 1.14, borderRadius: '50%', background: T.orange,
        flexShrink: 0, position: 'relative', boxShadow: `0 3px 10px ${T.orange}44`,
      }}>
        <div style={{ position: 'absolute', inset: '24%', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.92)' }} />
      </div>
      <span style={{ fontFamily: T.disp, fontWeight: 800, fontSize: size, letterSpacing: -0.6, color }}>Rally</span>
    </div>
  );
}

// ── Avatar ──
function Avatar({ initials, size = 48, tone = 'blue' }) {
  const map = { blue: [T.blueBg, T.blueDk], orange: [T.orangeBg, T.orangeDk], ink: ['#E9ECF3', T.body] };
  const [bg, fg] = map[tone] || map.blue;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0, background: bg, color: fg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: T.disp, fontSize: size * 0.38, fontWeight: 700, letterSpacing: -0.3,
    }}>{initials}</div>
  );
}

// ── Skill chip ──
function SkillChip({ level, big = false }) {
  const map = {
    Beginner: ['#EEF1F6', T.body], Intermediate: [T.blueBg, T.blueDk], Advanced: [T.orangeBg, T.orangeDk],
  };
  const [bg, fg] = map[level] || map.Intermediate;
  return (
    <span style={{
      background: bg, color: fg, fontSize: big ? 13 : 12, fontWeight: 700,
      padding: big ? '5px 11px' : '4px 9px', borderRadius: 8, letterSpacing: -0.1, whiteSpace: 'nowrap',
    }}>{level}</span>
  );
}

// ── Card ──
function Card({ children, style = {}, sel = false, hover = false, onClick, className = '' }) {
  const [h, setH] = React.useState(false);
  return (
    <div onClick={onClick} className={className}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        background: T.card, borderRadius: 18, cursor: onClick ? 'pointer' : 'default',
        border: `1.5px solid ${sel ? T.ink : (hover && h ? T.lineSt : T.line)}`,
        boxShadow: sel ? `0 8px 22px ${T.ink}1f` : (hover && h ? '0 10px 26px rgba(16,20,31,0.09)' : '0 1px 2px rgba(16,20,31,0.04)'),
        transform: hover && h ? 'translateY(-2px)' : 'none',
        transition: 'transform .18s ease, box-shadow .18s ease, border-color .18s ease',
        ...style,
      }}>{children}</div>
  );
}

// ── Buttons ──
function Button({ children, variant = 'primary', size = 'md', full = false, sub = null, icon = null, onClick, disabled = false, style = {} }) {
  const pads = { sm: '9px 14px', md: '12px 20px', lg: '15px 24px' };
  const fonts = { sm: 14, md: 15, lg: 16 };
  const variants = {
    primary: { background: T.orange, color: '#fff', border: '1.5px solid ' + T.orange, boxShadow: `0 8px 20px ${T.orange}3a` },
    dark:    { background: T.ink, color: '#fff', border: '1.5px solid ' + T.ink, boxShadow: `0 8px 20px ${T.ink}33` },
    secondary: { background: T.card, color: T.ink, border: `1.5px solid ${T.lineSt}`, boxShadow: '0 1px 2px rgba(16,20,31,0.04)' },
    ghost:   { background: 'transparent', color: T.body, border: '1.5px solid transparent', boxShadow: 'none' },
  };
  return (
    <button className="tap" onClick={disabled ? undefined : onClick} disabled={disabled} style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9,
      width: full ? '100%' : 'auto', padding: pads[size], borderRadius: 13, cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily: T.sys, fontSize: fonts[size], fontWeight: 600, letterSpacing: -0.2,
      opacity: disabled ? 0.45 : 1, ...variants[variant], ...style,
    }}>
      {icon && <Icon name={icon} size={size === 'lg' ? 19 : 17} color={variants[variant].color} />}
      <span>{children}</span>
      {sub && <span style={{ marginLeft: 'auto', opacity: 0.82, fontWeight: 500 }}>{sub}</span>}
    </button>
  );
}

// ── Placeholder (striped) ──
function Placeholder({ label, height = 120, radius = 14, tone = T.ink }) {
  return (
    <div style={{
      height, borderRadius: radius, overflow: 'hidden', position: 'relative',
      background: `repeating-linear-gradient(135deg, ${tone}12, ${tone}12 9px, ${tone}06 9px, ${tone}06 18px)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {label && <span style={{
        fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace', fontSize: 11, letterSpacing: 0.4,
        color: tone, opacity: 0.75, textTransform: 'uppercase', fontWeight: 500,
      }}>{label}</span>}
    </div>
  );
}

function MetaDot() {
  return <span style={{ color: T.faint, margin: '0 7px' }}>·</span>;
}

// ── Dropdown (popover) — used for filters & onboarding selects ──
function Dropdown({ value, options, onSelect, placeholder = 'Select', title, disabled = false, variant = 'field', activeAccent = false }) {
  const [open, setOpen] = React.useState(false);
  const sel = options.find(o => o.value === value);
  const active = activeAccent && value != null && value !== 'All';

  const trigger = variant === 'pill' ? {
    height: 42, padding: '0 14px', borderRadius: 12,
    border: `1.5px solid ${active ? T.ink : T.lineSt}`, background: active ? T.ink : T.card,
    color: active ? '#fff' : T.body, fontWeight: 600, fontSize: 14,
  } : {
    height: 50, padding: '0 16px', borderRadius: 13, width: '100%',
    border: `1.5px solid ${open ? T.ink : T.line}`, background: disabled ? '#F6F7FA' : T.card,
    color: sel ? T.ink : T.faint, fontWeight: sel ? 500 : 400, fontSize: 15.5,
    opacity: disabled ? 0.6 : 1,
  };

  return (
    <div style={{ position: 'relative', width: variant === 'pill' ? 'auto' : '100%' }}>
      <button className={disabled ? '' : 'tap'} onClick={() => !disabled && setOpen(o => !o)} style={{
        display: 'flex', alignItems: 'center', gap: 8, cursor: disabled ? 'default' : 'pointer',
        fontFamily: T.sys, ...trigger,
      }}>
        <span style={{ flex: variant === 'pill' ? '0 1 auto' : 1, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {sel ? sel.label : placeholder}
        </span>
        <Icon name="down" size={15} color={active ? '#fff' : T.muted} sw={2} />
      </button>
      {open && (
        <React.Fragment>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 40 }} />
          <div style={{
            position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 41,
            minWidth: variant === 'pill' ? 220 : '100%', maxHeight: 280, overflow: 'auto',
            background: '#fff', borderRadius: 15, border: `1px solid ${T.line}`,
            boxShadow: '0 18px 44px rgba(16,20,31,0.16)', padding: 6,
            animation: 'ddIn .14s ease',
          }}>
            {title && <div style={{ fontSize: 11.5, fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: 0.4, padding: '6px 10px 4px' }}>{title}</div>}
            {options.map(o => {
              const s = o.value === value;
              return (
                <div key={String(o.value)} className="tap" onClick={() => { onSelect(o.value); setOpen(false); }} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 11px', borderRadius: 10, cursor: 'pointer',
                  background: s ? T.bg : 'transparent',
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14.5, fontWeight: s ? 600 : 500, color: T.ink }}>{o.label}</div>
                    {o.sub && <div style={{ fontSize: 12.5, color: T.muted, marginTop: 1 }}>{o.sub}</div>}
                  </div>
                  {s && <Icon name="check" size={16} color={T.orange} sw={2.4} />}
                </div>
              );
            })}
          </div>
        </React.Fragment>
      )}
    </div>
  );
}

// ── Form fields (onboarding) ──
function FieldLabel({ children, hint }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
      <span style={{ fontSize: 13.5, fontWeight: 600, color: T.body, letterSpacing: -0.1 }}>{children}</span>
      {hint && <span style={{ fontSize: 12.5, color: T.faint }}>{hint}</span>}
    </div>
  );
}

function TextField({ value, onChange, placeholder, autoFocus }) {
  const [foc, setFoc] = React.useState(false);
  return (
    <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoFocus={autoFocus}
      onFocus={() => setFoc(true)} onBlur={() => setFoc(false)}
      style={{
        width: '100%', boxSizing: 'border-box', height: 50, borderRadius: 13,
        border: `1.5px solid ${foc ? T.ink : T.line}`, background: T.card, padding: '0 16px',
        fontFamily: T.sys, fontSize: 15.5, color: T.ink, outline: 'none', transition: 'border-color .15s',
      }} />
  );
}

function RadioCards({ options, value, onChange, cols = 1 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10 }}>
      {options.map(o => {
        const v = typeof o === 'string' ? o : o.value;
        const label = typeof o === 'string' ? o : o.label;
        const sub = typeof o === 'string' ? null : o.sub;
        const s = value === v;
        return (
          <div key={v} className="tap" onClick={() => onChange(v)} style={{
            border: `1.5px solid ${s ? T.ink : T.line}`, borderRadius: 14, cursor: 'pointer',
            background: s ? T.ink : T.card, padding: cols > 1 ? '14px 14px' : '15px 16px',
            display: 'flex', alignItems: 'center', gap: 12,
            boxShadow: s ? `0 8px 18px ${T.ink}22` : 'none', transition: 'all .15s',
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: s ? '#fff' : T.ink }}>{label}</div>
              {sub && <div style={{ fontSize: 12.5, color: s ? 'rgba(255,255,255,0.72)' : T.muted, marginTop: 2 }}>{sub}</div>}
            </div>
            <div style={{
              width: 21, height: 21, borderRadius: 11, flexShrink: 0, border: `2px solid ${s ? '#fff' : T.lineSt}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{s && <div style={{ width: 10, height: 10, borderRadius: 5, background: '#fff' }} />}</div>
          </div>
        );
      })}
    </div>
  );
}

function Chips({ options, values, onToggle }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
      {options.map(o => {
        const v = typeof o === 'string' ? o : o.value;
        const label = typeof o === 'string' ? o : o.label;
        const s = values.includes(v);
        return (
          <div key={v} className="tap" onClick={() => onToggle(v)} style={{
            padding: '10px 15px', borderRadius: 12, cursor: 'pointer',
            border: `1.5px solid ${s ? T.orange : T.lineSt}`, background: s ? T.orange : T.card,
            color: s ? '#fff' : T.body, fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 7,
          }}>
            {s && <Icon name="check" size={14} color="#fff" sw={2.6} />}
            {label}
          </div>
        );
      })}
    </div>
  );
}

function ProgressBar({ step, total }) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: i <= step ? T.orange : T.line, transition: 'background .3s' }} />
      ))}
    </div>
  );
}

Object.assign(window, {
  T, Icon, Logo, Avatar, SkillChip, Card, Button, Placeholder, MetaDot,
  Dropdown, FieldLabel, TextField, RadioCards, Chips, ProgressBar,
});
