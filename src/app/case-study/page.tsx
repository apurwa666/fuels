'use client';

import { Fragment, useEffect, useState } from 'react';
import { SocialLinks } from '../social-links';

type EngineState = { t: number; hold: number; paused: boolean };

export default function CaseStudyPage() {
  const [st, setSt] = useState<EngineState>({ t: 0, hold: 0, paused: false });

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setSt({ t: reduce ? 1 : 0, hold: 0, paused: !!reduce });
    const timer = setInterval(() => {
      setSt((s) => {
        if (s.paused) return s;
        if (s.t >= 1) {
          const hold = s.hold + 1;
          return hold > 60 ? { ...s, t: 0, hold: 0 } : { ...s, hold };
        }
        return { ...s, t: Math.min(1, s.t + 0.05 / 14) };
      });
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const t = st.t;
  const c = (a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const ease = (x: number) => 1 - Math.pow(1 - x, 3);
  const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
  const dots = (n: number) => Array.from({ length: n }, (_, i) => (-(2.6 / n) * i).toFixed(2) + 's');
  const ranges = [[0, 0.25], [0.25, 0.45], [0.45, 0.68], [0.68, 0.95]];
  const meta = [
    { n: '01', name: 'Lead generation', items: ['5,000+ individuals', '600+ organisations', 'Public records and research'], dots: 8 },
    { n: '02', name: 'Qualification', items: ['Cleaned', 'De-duplicated', 'Verified email, title, org'], dots: 6 },
    { n: '03', name: 'Outreach', items: ['Email', 'LinkedIn, same contacts', 'Twitter relationships'], dots: 5 },
    { n: '04', name: 'Conversion', items: ['Meetings with warmed contacts', 'Partnerships signed', 'Funding tracker built'], dots: 3 }
  ];
  const stages = meta.map((m, i) => {
    const [a, b] = ranges[i];
    const p = c(a, b);
    const active = t >= a && t < b;
    const done = t >= b;
    const items = m.items.map((x, j) => ({ t: x, op: p > (j + 0.5) / 3.5 ? 1 : 0.25, c: p > (j + 0.5) / 3.5 ? '#C9F24D' : '#E2E4DA' }));
    let big = '';
    if (i === 0) big = fmt(5600 * ease(p)) + (p >= 1 ? '+' : '');
    if (i === 1) big = p >= 1 ? 'Clean list' : (p > 0 ? 'Cleaning…' : '—');
    if (i === 2) big = p >= 1 ? '2 channels' : (p > 0 ? 'Sending…' : '—');
    if (i === 3) big = Math.round(13 * c(0.72, 0.95)) + ' signed';
    return {
      n: m.n, name: m.name, items, big, dots: dots(m.dots),
      state: done ? 'Done' : (active ? 'Running' : 'Queued'),
      bg: active ? '#7B2FF7' : '#FFFFFF', fg: active ? '#FFFFFF' : '#11131F',
      bd: active ? '#7B2FF7' : (done ? '#C9F24D' : '#E2E4DA'), tagBg: active ? 'rgba(255,255,255,0.2)' : (done ? '#C9F24D' : '#F4F5EF'),
      cls: active ? 'live' : '', flowOp: active || done ? 1 : 0.2, track: active ? 'rgba(255,255,255,0.35)' : '#E2E4DA', dotC: active ? '#C9F24D' : '#7B2FF7'
    };
  });
  const partners = Math.round(13 * c(0.72, 0.95));
  const tokColor = (i: number) => (i < 5 ? '#7B2FF7' : (i < 8 ? '#C9F24D' : '#FFFFFF'));
  const tokens = Array.from({ length: 13 }, (_, i) => ({ on: i < partners, off: i >= partners, c: tokColor(i) }));
  const oneP = ease(c(0.75, 0.97));
  const recP = ease(c(0.82, 1));
  const did = [
    { n: '01', t: 'Lead generation', d: 'Sourced 5,600+ prospects from scratch across two lists: 5,000+ individuals and 600+ organisations, using public records and organisational research.', bg: '#FFFFFF', fg: '#11131F' },
    { n: '02', t: 'Qualification', d: 'Cleaned, de-duplicated and enriched every contact with a verified email, title and organisation.', bg: '#C9F24D', fg: '#11131F' },
    { n: '03', t: 'Outreach', d: 'Ran email and LinkedIn together on the same contacts so each channel reinforced the other, and built relationships with key industry voices on Twitter.', bg: '#FFFFFF', fg: '#11131F' },
    { n: '04', t: 'Conversion', d: 'Booked meetings with warmed contacts and turned them into partnerships and revenue. Built a structured tracker for institutional funding opportunities.', bg: '#7B2FF7', fg: '#FFFFFF' }
  ];
  const results = [
    { l: 'Prospects sourced and enriched from zero', v: '5,600+' },
    { l: 'New partnerships, including Fortune 500 companies (5 corporate, 3 referral, 5 co-hosting or program)', v: '13' },
    { l: 'One-time revenue', v: '$64,263' },
    { l: 'New recurring revenue', v: '$30,000 a month' },
    { l: 'Paid media', v: 'None' }
  ];
  const week = String(Math.round(12 * t)).padStart(2, '0');
  const pct = (t * 100).toFixed(1) + '%';
  const oneTime = '$' + fmt(64263 * oneP);
  const oneW = (oneP * 100).toFixed(1) + '%';
  const recurring = '$' + fmt(30000 * recP);
  const recW = (recP * 100).toFixed(1) + '%';
  const toggleLabel = st.paused ? 'Play' : 'Pause';
  const toggle = () => setSt((s) => ({ ...s, paused: !s.paused }));
  const replay = () => setSt({ t: 0, hold: 0, paused: false });

  return (
    <div className="fm-case" style={{ fontFamily: "'DM Sans', sans-serif", color: "#11131F", background: "#FFFFFF", width: "100%", WebkitFontSmoothing: "antialiased" }}>

    <header style={{ position: "sticky", top: "0", zIndex: "60", padding: "14px 16px 0", pointerEvents: "none" }}>
    <div className="lg hdr" style={{ pointerEvents: "auto", maxWidth: "1240px", margin: "0 auto", borderRadius: "999px", padding: "8px 8px 8px 22px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px 20px", minHeight: "64px" }}>
    <a href="/" className="disp" style={{ position: "relative", fontSize: "22px", fontWeight: "700", textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}><img src="/images/logo.png" alt="" width={36} height={36} style={{ width: "36px", height: "36px", objectFit: "contain", flex: "none" }} />FuelMails</a>
    <nav className="lgnav" style={{ position: "relative", display: "flex", gap: "2px", fontSize: "15px", fontWeight: "500" }}>
    <a href="/" className="cs-back">← Back to home</a>
    </nav>
    <a href="/#review" className="btn cs-cta" style={{ position: "relative", background: "#7B2FF7", color: "#FFFFFF", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)" }}>Free Pipeline Review</a>
    </div>
    </header>

    <section style={{ padding: "72px 0 48px", background: "#FFFFFF" }}>
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
    <p className="eyebrow up" style={{ color: "#7B2FF7" }}>Case study · Global health organization</p>
    <h1 className="disp up" style={{ fontSize: "clamp(44px, 6vw, 88px)", lineHeight: "0.98", fontWeight: "700", maxWidth: "1080px", animationDelay: ".1s" }}>From no list and no process to <span style={{ color: "#7B2FF7", background: "linear-gradient(transparent 70%, #C9F24D 70%, #C9F24D 90%, transparent 90%)", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>13 partnerships</span> <span className="ser">in 12 weeks.</span></h1>
    <p className="up" style={{ margin: "0", fontSize: "20px", lineHeight: "1.55", color: "#4A4E5A", maxWidth: "760px", animationDelay: ".2s" }}>Building a full outbound pipeline from zero for a global health organization. No paid media. Everything came from outbound and relationship-building.</p>
    <div className="up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "12px", marginTop: "16px", animationDelay: ".3s" }}>
    <div style={{ background: "#F4F5EF", borderRadius: "20px", padding: "22px" }}><p className="disp" style={{ fontSize: "44px", fontWeight: "700" }}>5,600+</p><p style={{ margin: "4px 0 0", color: "#4A4E5A", fontSize: "14px" }}>Prospects sourced from zero</p></div>
    <div style={{ background: "#C9F24D", borderRadius: "20px", padding: "22px" }}><p className="disp" style={{ fontSize: "44px", fontWeight: "700" }}>13</p><p style={{ margin: "4px 0 0", fontSize: "14px" }}>New partnerships, incl. Fortune 500</p></div>
    <div style={{ background: "#F4F5EF", borderRadius: "20px", padding: "22px" }}><p className="disp" style={{ fontSize: "44px", fontWeight: "700" }}>$64,263</p><p style={{ margin: "4px 0 0", color: "#4A4E5A", fontSize: "14px" }}>One-time revenue</p></div>
    <div style={{ background: "#7B2FF7", color: "#FFFFFF", borderRadius: "20px", padding: "22px" }}><p className="disp" style={{ fontSize: "44px", fontWeight: "700" }}>$30K<span style={{ fontSize: "20px" }}>/mo</span></p><p style={{ margin: "4px 0 0", fontSize: "14px" }}>New recurring revenue</p></div>
    </div>
    </div>
    </section>

    <section id="engine" style={{ padding: "56px 0 96px", background: "#FFFFFF" }}>
    <div className="wrap">
    <div style={{ background: "#F4F5EF", border: "1px solid #E2E4DA", borderRadius: "32px", padding: "clamp(24px, 3.5vw, 44px)", display: "flex", flexDirection: "column", gap: "28px" }}>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
    <div><p className="eyebrow" style={{ color: "#7B2FF7" }}>The pipeline engine</p><h2 className="disp" style={{ fontSize: "clamp(30px, 3.4vw, 46px)", fontWeight: "700", marginTop: "8px", lineHeight: "1.05" }}>Watch the 12 weeks run.</h2></div>
    <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
    <div className="disp" style={{ display: "flex", alignItems: "baseline", gap: "8px", fontWeight: "700" }}><span style={{ color: "#545866", fontSize: "15px" }}>Week</span><span style={{ fontSize: "48px", fontVariantNumeric: "tabular-nums" }}>{week}</span><span style={{ color: "#545866", fontSize: "15px" }}>/ 12</span></div>
    <button type="button" className="btn" onClick={toggle} style={{ background: "#11131F", color: "#FFFFFF", minHeight: "44px", padding: "0 18px" }}>{toggleLabel}</button>
    <button type="button" className="btn" onClick={replay} style={{ background: "#FFFFFF", color: "#11131F", minHeight: "44px", padding: "0 18px", border: "1.5px solid #11131F" }}>Replay</button>
    </div>
    </div>
    <div style={{ height: "6px", borderRadius: "999px", background: "#E2E4DA", overflow: "hidden" }}><div className="fillbar" style={{ height: "6px", background: "#7B2FF7", width: pct }}></div></div>

    <div className="eng-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "14px" }}>
    {(stages).map((s, s_i) => (<Fragment key={s_i}>
    <div className={`stage-card ${s.cls}`} style={{ background: s.bg, color: s.fg, border: `1.5px solid ${s.bd}`, borderRadius: "22px", padding: "20px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "250px", boxSizing: "border-box" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span className="mono" style={{ fontSize: "12px", fontWeight: "600" }}>Step {s.n}</span><span className="mono" style={{ fontSize: "11px", fontWeight: "600", padding: "4px 8px", borderRadius: "999px", background: s.tagBg }}>{s.state}</span></div>
    <p className="disp" style={{ fontSize: "24px", fontWeight: "700", lineHeight: "1.1" }}>{s.name}</p>
    <div style={{ position: "relative", height: "22px", overflow: "hidden", opacity: s.flowOp }} aria-hidden="true"><div style={{ position: "absolute", left: "0", right: "0", top: "10px", height: "2px", background: s.track }}></div>{(s.dots).map((d, d_i) => (<Fragment key={d_i}><span className="dot" style={{ background: s.dotC, animationDelay: d }}></span></Fragment>))}</div>
    {(s.items).map((it, it_i) => (<Fragment key={it_i}>
    <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", opacity: it.op, transition: "opacity .3s" }}><span style={{ width: "18px", height: "18px", borderRadius: "50%", background: it.c, flex: "none", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#11131F" strokeWidth="4" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg></span><span>{it.t}</span></div>
    </Fragment>))}
    <p className="disp" style={{ fontSize: "30px", fontWeight: "700", marginTop: "auto", fontVariantNumeric: "tabular-nums" }}>{s.big}</p>
    </div>
    </Fragment>))}
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "14px" }}>
    <div style={{ background: "#FFFFFF", border: "1px solid #E2E4DA", borderRadius: "22px", padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><p style={{ margin: "0", fontWeight: "600" }}>Partnerships signed</p><p className="disp" style={{ fontSize: "40px", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{partners}</p></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(13, minmax(0, 1fr))", gap: "6px" }} aria-label="5 corporate, 3 referral, 5 co-hosting or program partnerships">
    {(tokens).map((k, k_i) => (<Fragment key={k_i}>{(k.on) && (<Fragment><span className="pop" style={{ aspectRatio: "1", borderRadius: "50%", background: k.c, border: "2px solid #11131F" }}></span></Fragment>)}{(k.off) && (<Fragment><span style={{ aspectRatio: "1", borderRadius: "50%", border: "2px dashed #C9CBC0" }}></span></Fragment>)}</Fragment>))}
    </div>
    <div className="mono" style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontSize: "12px" }}><span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#7B2FF7" }}></span>5 corporate</span><span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9F24D", border: "1px solid #11131F" }}></span>3 referral</span><span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FFFFFF", border: "1px solid #11131F" }}></span>5 co-hosting or program</span></div>
    </div>
    <div style={{ background: "#FFFFFF", border: "1px solid #E2E4DA", borderRadius: "22px", padding: "22px", display: "flex", flexDirection: "column", gap: "18px" }}>
    <div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><p style={{ margin: "0", fontWeight: "600" }}>One-time revenue</p><p className="disp" style={{ fontSize: "32px", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{oneTime}</p></div><div style={{ height: "12px", borderRadius: "999px", background: "#F4F5EF", marginTop: "10px", overflow: "hidden" }}><div className="fillbar" style={{ height: "12px", borderRadius: "999px", background: "#C9F24D", width: oneW }}></div></div></div>
    <div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><p style={{ margin: "0", fontWeight: "600" }}>New recurring revenue</p><p className="disp" style={{ fontSize: "32px", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{recurring}<span style={{ fontSize: "16px" }}>/mo</span></p></div><div style={{ height: "12px", borderRadius: "999px", background: "#F4F5EF", marginTop: "10px", overflow: "hidden" }}><div className="fillbar" style={{ height: "12px", borderRadius: "999px", background: "#7B2FF7", width: recW }}></div></div></div>
    <p className="mono" style={{ margin: "0", fontSize: "12px", color: "#545866" }}>Paid media spend: $0</p>
    </div>
    </div>
    <p style={{ margin: "0", fontSize: "13px", color: "#545866" }}>An animated illustration of the 12-week build. The totals shown at the end are the actual results.</p>
    </div>
    </div>
    </section>

    <section style={{ padding: "104px 0", background: "#EEF5DA" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
    <div className="rv" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
    <p className="eyebrow" style={{ color: "#7B2FF7" }}>The starting point</p>
    <h2 className="disp" style={{ fontSize: "clamp(36px, 4.3vw, 58px)", fontWeight: "700", lineHeight: "1.04" }}>No list. No CRM. <span className="ser">No process.</span></h2>
    <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#4A4E5A" }}>A global health nonprofit had no prospect list, no CRM structure, no outreach process and no organised view of institutional funding. Its existing relationships were inherited, not the result of a repeatable system.</p>
    </div>
    <div style={{ flex: "1 1 420px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
    <div className="rv" style={{ background: "#FFFFFF", borderRadius: "20px", padding: "22px", border: "1px solid #D5E2B0" }}><p className="mono" style={{ margin: "0", fontSize: "12px", color: "#545866" }}>Before</p><p className="disp" style={{ fontSize: "22px", fontWeight: "700", marginTop: "8px", textDecoration: "line-through", textDecorationColor: "#7B2FF7", textDecorationThickness: "3px" }}>Prospect list</p></div>
    <div className="rv" style={{ background: "#FFFFFF", borderRadius: "20px", padding: "22px", border: "1px solid #D5E2B0" }}><p className="mono" style={{ margin: "0", fontSize: "12px", color: "#545866" }}>Before</p><p className="disp" style={{ fontSize: "22px", fontWeight: "700", marginTop: "8px", textDecoration: "line-through", textDecorationColor: "#7B2FF7", textDecorationThickness: "3px" }}>CRM structure</p></div>
    <div className="rv" style={{ background: "#FFFFFF", borderRadius: "20px", padding: "22px", border: "1px solid #D5E2B0" }}><p className="mono" style={{ margin: "0", fontSize: "12px", color: "#545866" }}>Before</p><p className="disp" style={{ fontSize: "22px", fontWeight: "700", marginTop: "8px", textDecoration: "line-through", textDecorationColor: "#7B2FF7", textDecorationThickness: "3px" }}>Outreach process</p></div>
    <div className="rv" style={{ background: "#FFFFFF", borderRadius: "20px", padding: "22px", border: "1px solid #D5E2B0" }}><p className="mono" style={{ margin: "0", fontSize: "12px", color: "#545866" }}>Before</p><p className="disp" style={{ fontSize: "22px", fontWeight: "700", marginTop: "8px", textDecoration: "line-through", textDecorationColor: "#7B2FF7", textDecorationThickness: "3px" }}>View of funding</p></div>
    </div>
    </div>
    </section>

    <section style={{ padding: "104px 0", background: "#FFFFFF" }}>
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
    <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}><p className="eyebrow" style={{ color: "#7B2FF7" }}>What we did</p><h2 className="disp" style={{ fontSize: "clamp(36px, 4.3vw, 58px)", fontWeight: "700", lineHeight: "1.04" }}>Four steps, <span className="ser">one pipeline.</span></h2></div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px" }}>
    {(did).map((d, d_i) => (<Fragment key={d_i}>
    <div className="rv" style={{ background: d.bg, color: d.fg, border: "1px solid #E2E4DA", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", gap: "14px", minHeight: "280px", boxSizing: "border-box" }}>
    <span className="ser" style={{ fontSize: "52px", lineHeight: "0.8" }}>{d.n}</span>
    <p className="disp" style={{ fontSize: "26px", fontWeight: "700" }}>{d.t}</p>
    <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6" }}>{d.d}</p>
    </div>
    </Fragment>))}
    </div>
    </div>
    </section>

    <section style={{ padding: "104px 0", background: "#F4F5EF" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "48px" }}>
    <div className="rv" style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}><p className="eyebrow" style={{ color: "#7B2FF7" }}>The results, in 12 weeks</p><h2 className="disp" style={{ fontSize: "clamp(36px, 4.3vw, 58px)", fontWeight: "700", lineHeight: "1.04" }}>Built from zero, <span className="ser">measured in revenue.</span></h2><p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#4A4E5A" }}>We can build a full pipeline where none existed, get meetings with large organisations, and tie the work to revenue. The same four steps are how we work with B2B companies.</p></div>
    <div style={{ flex: "1.3 1 520px", minWidth: "0", background: "#FFFFFF", border: "1px solid #E2E4DA", borderRadius: "24px", overflow: "hidden" }}>
    {(results).map((r, r_i) => (<Fragment key={r_i}>
    <div className="rv" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 24px", padding: "20px 24px", borderBottom: "1px solid #E8EAE2" }}><span style={{ fontSize: "16px", color: "#3A3E4A", flex: "1 1 260px" }}>{r.l}</span><span className="disp" style={{ fontSize: "26px", fontWeight: "700", textAlign: "right" }}>{r.v}</span></div>
    </Fragment>))}
    </div>
    </div>
    </section>

    <section style={{ padding: "96px 0", background: "#FFFFFF" }}>
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px" }}>
    <div className="rv" style={{ borderTop: "3px solid #7B2FF7", paddingTop: "18px" }}><p className="ser" style={{ fontSize: "32px", margin: "0", lineHeight: "1.15" }}>13 partnerships in 12 weeks, including Fortune 500 companies</p></div>
    <div className="rv" style={{ borderTop: "3px solid #C9F24D", paddingTop: "18px" }}><p className="ser" style={{ fontSize: "32px", margin: "0", lineHeight: "1.15" }}>Started with no list and no process</p></div>
    <div className="rv" style={{ borderTop: "3px solid #11131F", paddingTop: "18px" }}><p className="ser" style={{ fontSize: "32px", margin: "0", lineHeight: "1.15" }}>No paid ads</p></div>
    </div>
    <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.5", color: "#545866", maxWidth: "820px" }}>This client was a nonprofit, and revenue came from donations and partnerships rather than product sales. Results vary by business and are not guaranteed.</p>
    </div>
    </section>

    <section style={{ padding: "0 0 104px", background: "#FFFFFF" }}>
    <div className="wrap">
    <div className="rv" style={{ background: "#C9F24D", borderRadius: "36px", padding: "clamp(36px, 5vw, 72px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "28px" }}>
    <div style={{ maxWidth: "640px", display: "flex", flexDirection: "column", gap: "14px" }}><h2 className="disp" style={{ fontSize: "clamp(38px, 4.8vw, 68px)", fontWeight: "700", lineHeight: "1" }}>Starting from zero? <span className="ser">So did they.</span></h2><p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>Start with a free pipeline review. We look at who you should be targeting, how your outreach comes across, and where the quickest wins are.</p></div>
    <a href="/#review" className="btn" style={{ background: "#7B2FF7", color: "#FFFFFF", minHeight: "56px", padding: "0 30px", fontSize: "16px" }}>Get your free pipeline review</a>
    </div>
    </div>
    </section>

    <footer style={{ background: "#F4F5EF", borderTop: "1px solid #E2E4DA" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", paddingTop: "28px", paddingBottom: "28px", fontSize: "14px", color: "#545866" }}>
    <span>© 2026 FuelMails</span>
    <SocialLinks />
    <a href="/" style={{ textDecoration: "none" }}>← Back to the FuelMails home page</a>
    <span className="ser" style={{ fontSize: "20px", color: "#11131F" }}>Pipeline you can forecast.</span>
    </div>
    </footer>

    </div>
  );
}
