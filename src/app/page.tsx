'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { SocialLinks } from './social-links';

type HomeState = { slide?: number; mode?: 'gaps' | 'owned'; stage?: number; menu?: boolean };

// Google Calendar appointment schedule (owned by anish.pantha@fuelmails.com, so Google
// emails every booking there). Change availability in Google Calendar, not here.
const BOOKING_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1Z2AUzLJyTCBkeEzL4Ze2liSS7uBrG1LrQsBHommJ9KMjsLvIuYcUlK5zDgJ76NOt_aS0HGFNl?gv=true';

const accent = '#5CE1FF';
const blue = '#7B2FF7';

export default function HomePage() {
  const [st, setSt] = useState<HomeState>({});
  const setState = (patch: Partial<HomeState>) => setSt((s) => ({ ...s, ...patch }));
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const startSlides = () => {
    timer.current = setInterval(() => setSt((s) => ({ ...s, slide: (s.slide || 0) + 1 })), 3000);
  };
  const stopSlides = () => {
    if (timer.current) clearInterval(timer.current);
  };

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    startSlides();
    return stopSlides;
  }, []);

  const sd5 = [['5,600+', 'prospects sourced from scratch'], ['13', 'partnerships, including Fortune 500 companies'], ['$64,263', 'in one-time revenue'], ['$30K/mo', 'in new recurring revenue'], ['$0', 'spent on paid media']];
  const sIdx = (st.slide || 0) % 5;
  const slides = sd5.map((x, i) => ({ v: x[0], l: x[1], on: i === sIdx, done: i < sIdx, aria: 'Show ' + x[0] + ' ' + x[1], pick: () => { stopSlides(); setState({ slide: i }); startSlides(); } }));
  const slideNo = '0' + (sIdx + 1);
  const words = 'One vendor finds leads. Another sends emails. Your team decides who is qualified. Nobody owns what happens between a reply and a closed deal, so nobody can tell you what a lead is worth.'.split(' ');
  const mode = st.mode || 'gaps';
  const isGaps = mode === 'gaps';
  const isOwned = !isGaps;
  const gapBg = isGaps ? accent : 'transparent';
  const gapFg = isGaps ? '#11131F' : '#4A4E5A';
  const ownBg = isGaps ? 'transparent' : accent;
  const ownFg = isGaps ? '#4A4E5A' : '#11131F';
  const showGaps = () => setState({ mode: 'gaps' });
  const showOwned = () => setState({ mode: 'owned' });
  const gapRows = [
    { s: 'Lead gen', t: 'A list vendor sends a spreadsheet. Nobody checks it fits your buyers.' },
    { s: 'First touch', t: 'An agency or a tool sends the emails. You get open rates.' },
    { s: 'Qualify', t: 'Replies land in a shared inbox. Whoever has time decides who is worth a call.' },
    { s: 'Convert', t: 'Follow-up depends on memory. Deals stall with no next step.' },
    { s: 'Revenue', t: 'A deal closes, and nobody can trace it back to where it started.' },
  ];
  const ownedRows = [
    { s: 'Lead gen', t: 'We source and verify accounts that match your ideal buyer.' },
    { s: 'First touch', t: 'We reach out personally on LinkedIn and email, and answer every reply.' },
    { s: 'Qualify', t: 'We confirm need, authority and timing before a lead reaches your closer.' },
    { s: 'Convert', t: 'We stay in the deal: follow-up, objections and proposal support.' },
    { s: 'Revenue', t: 'Every closed deal is traced back to the first message that started it.' },
  ];
  const services = [
    { n: '01', t: 'Growth marketing', d: 'Targeted demand programs, content and campaigns that bring in-market accounts to you and feed qualified leads into the pipeline.', m: 'Qualified leads created, cost per qualified lead, pipeline value sourced, closed revenue by campaign', cta: 'Review my growth marketing', bg: '#EEF3F7', fg: '#11131F', rule: 'rgba(17,19,31,0.15)', top: 'calc(96*var(--u))' },
    { n: '02', t: 'Growth hacking', d: 'Fast, structured experiments on targeting, messaging, channels and offers. We keep what lifts pipeline and cut what does not, and log every result.', m: 'Lift in stage conversion, positive reply rate, meetings per 100 prospects, revenue per winning play', cta: 'See my highest-impact experiments', bg: accent, fg: '#11131F', rule: 'rgba(17,19,31,0.2)', top: 'calc(120*var(--u))' },
    { n: '03', t: 'Business development', d: 'Outbound, partnerships and relationship-led sales that turn conversations into meetings, opportunities and signed deals.', m: 'Sales-ready leads, opportunities opened, partnerships signed, closed-won revenue', cta: 'Talk through my pipeline', bg: blue, fg: '#FFFFFF', rule: 'rgba(255,255,255,0.3)', top: 'calc(144*var(--u))' }
  ];
  const stages = [
    { n: '01', name: 'Lead generation', what: 'Source and verify accounts and contacts that match a written ICP.', kpi: 'Prospects sourced, verified contact rate', bg: '#FFFFFF', fg: '#11131F' },
    { n: '02', name: 'First touch', what: 'Personal outreach across email and LinkedIn on the same accounts, sent by a real person.', kpi: 'Reply rate, positive reply rate', bg: blue, fg: '#FFFFFF' },
    { n: '03', name: 'Qualification', what: 'Written MQL and SQL definitions, so only sales-ready buyers reach your closers.', kpi: 'MQL-to-SQL rate, time to qualify', bg: '#FFFFFF', fg: '#11131F' },
    { n: '04', name: 'Conversion', what: 'Meetings booked and held, then opportunities opened in your CRM with a next step.', kpi: 'Show rate, pipeline value', bg: accent, fg: '#11131F' },
    { n: '05', name: 'Closed revenue', what: 'Follow-up, objection handling and proposal support through to close.', kpi: 'Closed-won revenue, win rate', bg: '#FFFFFF', fg: '#11131F' }
  ];
  const sd = [
    ['ICP and target market', 'Agree exactly who is worth selling to: industries, company size, roles, buying triggers. We turn this into a scoring model, not a slide.', 'ICP document, persona sheet, trigger and signal list, disqualifier list', 'Share of pipeline from ICP-fit accounts'],
    ['Prospect', 'Source and enrich accounts and contacts that match the ICP. Verify emails and titles, remove duplicates, add context for personalisation.', 'List-building method, data sources, verification and cleaning rules', 'Prospects sourced, verified contact rate'],
    ['Lead', 'A prospect who engages: replies, accepts a connection, clicks, books, fills a form or responds to a partner introduction. Outreach runs across email, LinkedIn and other channels on the same accounts.', 'Channel plan, sequences, messaging by persona, sending and compliance rules', 'Reply rate, positive reply rate, cost per lead'],
    ['MQL', 'A lead that fits the ICP and has shown enough interest to be worth a sales conversation, based on a written score of fit plus engagement.', 'Lead scoring model, MQL definition, routing rules', 'MQLs created, lead-to-MQL rate'],
    ['SQL', 'An MQL confirmed in conversation to have a real problem, the right authority and a workable timeline. This is where the buyer is accepted by sales.', 'Qualification criteria and call guide, SQL acceptance rules, disqualification reasons', 'SQLs created, MQL-to-SQL rate, time to qualify'],
    ['Meeting held', 'The qualified meeting is booked, confirmed and actually held. We manage scheduling, reminders and no-show recovery.', 'Booking flow, reminder cadence, meeting brief template, handoff note', 'Meetings booked, show rate, SQL-to-meeting rate'],
    ['Opportunity', 'A deal with a named problem, a buyer, a next step and an estimated value is opened in your CRM.', 'Opportunity entry criteria, stage definitions, CRM fields and hygiene rules', 'Opportunities opened, pipeline value, meeting-to-opportunity rate'],
    ['Closed-won revenue', 'We keep deals moving: follow-up, proposal support, objection handling and stakeholder mapping, working alongside whoever closes on your side.', 'Follow-up sequences, objection guide, proposal and close playbook, lost-deal reasons', 'Closed-won revenue, win rate, sales cycle length, average deal size'],
    ['Expansion and referrals', 'Where it fits, we use won accounts for referrals, partnerships and upsell introductions.', 'Referral and partner programme, expansion triggers', 'Revenue per account, referral-sourced pipeline']
  ];
  const si = st.stage ?? 0;
  const explorer = sd.map((d, i) => ({ n: '0' + (i + 1), name: d[0], on: i === si ? 'true' : 'false', bg: i === si ? blue : '#FFFFFF', fg: i === si ? '#FFFFFF' : '#11131F', arrow: i === si ? '→' : '', pick: (e: React.MouseEvent<HTMLButtonElement>) => { setState({ stage: i }); e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); } })) as Array<{ n: string; name: string; on: 'true' | 'false'; bg: string; fg: string; arrow: string; pick: (e: React.MouseEvent<HTMLButtonElement>) => void }>;
  const cur = { n: '0' + (si + 1), name: sd[si][0], what: sd[si][1], doc: sd[si][2], rep: sd[si][3] };
  const layers = [
    { t: 'Revenue', d: 'What the pipeline is worth and what it has closed', e: 'Closed-won revenue, pipeline value, win rate, average deal size, sales cycle length', bg: accent, fg: '#11131F' },
    { t: 'Pipeline', d: 'Whether qualified deals are being created', e: 'Opportunities opened, SQLs, SQL-to-opportunity rate, pipeline coverage', bg: blue, fg: '#FFFFFF' },
    { t: 'Conversion', d: 'Where prospects move forward or drop out', e: 'Lead-to-MQL, MQL-to-SQL, SQL-to-meeting, meeting-to-opportunity, opportunity-to-won', bg: '#FFFFFF', fg: '#11131F' },
    { t: 'Activity', d: 'Whether the engine is running', e: 'Prospects contacted, reply rate, positive reply rate, meetings booked and held', bg: '#FFFFFF', fg: '#11131F' }
  ];
  const dd = [['ICP and persona document', 'Who we target, and who we do not'], ['Lead scoring model', 'What makes a lead an MQL'], ['Qualification criteria', 'What a sales-ready buyer looks like'], ['Sequence library', 'What we send, to whom, in what order'], ['Handoff and response rules', 'Who owns a lead and how fast they act'], ['CRM stage definitions', 'How deals are tracked'], ['Experiment log', 'What we tested, learned and kept'], ['Revenue forecast model', 'What the pipeline is likely to produce']];
  const rots = ['-7deg', '5deg', '-3deg', '8deg', '6deg', '-6deg', '4deg', '-5deg'];
  const xs = ['calc(30*var(--u))', 'calc(-20*var(--u))', 'calc(10*var(--u))', 'calc(-30*var(--u))', 'calc(25*var(--u))', 'calc(-15*var(--u))', 'calc(20*var(--u))', 'calc(-25*var(--u))'];
  const docs = dd.map((d, i) => ({ n: '0' + (i + 1), t: d[0], q: d[1], r: rots[i], x: xs[i], bg: i === 2 ? accent : (i === 5 ? blue : '#FFFFFF'), fg: i === 5 ? '#FFFFFF' : '#11131F' }));
  const pd = [
    ['Pipeline review', 'We look at who you sell to, how you sell today and where deals stall. Yours to keep, whether or not we work together.'],
    ['Revenue map', 'We agree the revenue goal, deal size and sales cycle, then work backwards to the opportunities and leads the pipeline needs.'],
    ['Foundation', 'ICP, scoring rules, qualification criteria, messaging, handoff rules, CRM and dashboard. Nothing launches until the definitions are agreed.'],
    ['Build the pipeline', 'We source and verify prospects, then prepare channels, sequences and booking flows.'],
    ['Launch and run', 'Outreach goes live. Replies are handled by a real person, qualified, booked and handed over with a brief.'],
    ['Convert', 'We stay in the deal: follow-up, objections, stakeholder mapping and proposal support.'],
    ['Measure and optimise', 'Each month we read the funnel, run structured experiments and move effort to what produces revenue.'],
    ['Scale', 'Once a play is proven, we add volume, segments, channels or markets, and update the documentation.']
  ];
  const process = pd.map((p, i) => ({ n: '0' + (i + 1), t: p[0], d: p[1], bg: i === 0 ? accent : (i === 7 ? blue : (i % 2 ? '#FFFFFF' : '#F3FBFF')), fg: i === 7 ? '#FFFFFF' : '#11131F' }));
  const faq = [
    { q: 'What is the difference between growth marketing, growth hacking and business development?', a: 'Growth marketing builds the programs that bring qualified buyers in. Growth hacking runs structured experiments to find what works fastest. Business development opens conversations and moves them to meetings, deals and partnerships. We run all three as one system, aimed at revenue.' },
    { q: 'Do you only book meetings?', a: 'No. A booked meeting is one stage. We own the pipeline from lead generation through qualification, meetings and opportunities to closed revenue, and we report on every stage.' },
    { q: 'What are MQLs and SQLs, and how do you define them?', a: 'An MQL is a lead that fits your ICP and has shown enough interest to justify a sales conversation. An SQL is a lead confirmed in conversation to have a real need, the right authority and a workable timeline. We write both definitions with you before we launch, so everyone counts the same thing.' },
    { q: 'Will I own what you build?', a: 'Yes. ICP, scoring model, sequences, playbooks, CRM structure, dashboards and the experiment log are documented and shared with your team.' },
    { q: 'Who sends the outreach?', a: 'A real person on the team, in a natural voice. Messages are written and sent by hand, not blasted from a tool.' },
    { q: 'Do you run paid ads?', a: 'Our core work is outbound, partnerships and relationship-led growth. Our case study results came with no paid media. If paid channels would help a specific goal, we will say so on the review.' },
    { q: 'How do you report results?', a: 'A weekly update, a monthly funnel and revenue report, and a quarterly strategy review. Revenue and pipeline value come first, then conversion rates, then activity.' },
    { q: 'Can you guarantee results?', a: 'No one honestly can. We guarantee clear definitions, full visibility and documented work, and we share what we have achieved so far, including the context behind it.' },
    { q: 'What do you need from me?', a: 'Access to your CRM or a place to build one, a view of your best customers, and a few hours in the first weeks to agree the ICP, qualification rules and messaging.' }
  ];
  const odo = (str: string, a: string, b: string) => ({ a, b, chars: str.split('').map((ch) => { const dig = /[0-9]/.test(ch); return { ch, dig, nd: !dig, d: dig ? Number(ch) : 0 }; }) });
  const chapters = [
    { lead: true, k: 'Week 0 · The starting point', t: 'No list. No CRM. No process.', d: 'A global health nonprofit had no prospect list, no CRM structure, no outreach process and no organised view of institutional funding. Its relationships were inherited, not the result of a repeatable system.', a: '0%', b: '18%' },
    { k: 'Step 1 · Lead generation', t: 'Sourced 5,600+ prospects from scratch.', d: 'Two lists, built from public records and organisational research: 5,000+ individuals and 600+ organisations.', a: '16%', b: '35%' },
    { k: 'Step 2 · Qualification', t: 'Every contact cleaned and enriched.', d: 'De-duplicated, with a verified email, title and organisation for each one.', a: '33%', b: '52%' },
    { k: 'Step 3 · Outreach', t: 'Email and LinkedIn, together.', d: 'Both channels ran on the same contacts so each reinforced the other, alongside relationships with key industry voices on Twitter.', a: '50%', b: '69%' },
    { k: 'Step 4 · Conversion', t: 'Warm meetings became partnerships and revenue.', d: 'We booked meetings with warmed contacts, turned them into partnerships, and built a structured tracker for institutional funding.', a: '67%', b: '86%' },
    { k: 'Week 12 · The result', t: '13 partnerships. No paid media.', d: 'The same four steps, lead generation, qualification, outreach and conversion, are how we work with B2B companies.', a: '84%', b: '100%', last: true }
  ].map((c) => ({ ...c, cls: c.last ? 'last' : (c.lead ? 'lead' : '') }));
  const pros = odo('5,600', '18%', '32%');
  const part = odo('13', '68%', '82%');
  const one = odo('$64,263', '74%', '86%');
  const rec = odo('$30,000', '78%', '90%');
  const menuOpen = !!st.menu;
  const toggleMenu = () => setState({ menu: !menuOpen });
  const closeMenu = () => setState({ menu: false });

  return (
    <div className="fm-home" style={{ fontFamily: "'DM Sans', sans-serif", color: "#11131F", background: "#FFFFFF", WebkitFontSmoothing: "antialiased", textRendering: "optimizeLegibility", width: "100%", overflowX: "clip", timelineScope: "--proc" } as CSSProperties}>

    <header style={{ position: "sticky", top: "0", zIndex: "60", padding: "calc(14*var(--u)) calc(16*var(--u)) 0", pointerEvents: "none" }}>
    <div className="lg hdr" style={{ pointerEvents: "auto", maxWidth: "calc(1240*var(--u))", margin: "0 auto", borderRadius: "calc(999*var(--u))", padding: "calc(8*var(--u)) calc(8*var(--u)) calc(8*var(--u)) calc(22*var(--u))", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "calc(8*var(--u)) calc(20*var(--u))", minHeight: "calc(64*var(--u))" }}>
    <a href="#top" className="disp" style={{ position: "relative", fontSize: "calc(22*var(--u))", fontWeight: "700", textDecoration: "none", display: "flex", alignItems: "center", gap: "calc(10*var(--u))" }}><img src="/images/logo.png" alt="" width={36} height={36} style={{ width: "calc(36*var(--u))", height: "calc(36*var(--u))", objectFit: "contain", flex: "none" }} />FuelMails</a>
    <nav className="lgnav" style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "2px", fontSize: "calc(15*var(--u))", fontWeight: "500" }}>
    <a href="#pipeline">The Pipeline</a>
    <a href="#services">Services</a>
    <a href="#revenue">Revenue and Reporting</a>
    <a href="#process">How We Work</a>
    <div className="navdd">
    <a href="#results" aria-haspopup="true">Results<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>
    <div className="navdd-menu">
    <div className="navdd-panel">
    <a href="#results"><span className="navdd-t">Results on this page</span><span className="navdd-d">The case study highlights, as you scroll</span></a>
    <a href="/case-study" target="_blank" rel="noopener noreferrer"><span className="navdd-t">Read the full case study<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span><span className="navdd-d">Every number, step and result in one page</span></a>
    </div>
    </div>
    </div>
    </nav>
    <a href="#review" className="btn hdr-cta" style={{ position: "relative", background: blue, color: "#FFFFFF", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)" }}>Free Pipeline Review</a>
    <button type="button" className={`menu-btn${menuOpen ? ' open' : ''}`} onClick={toggleMenu} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'}><span></span><span></span></button>
    <div id="mobile-menu" className={`lg mnav${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
    {[['#pipeline', 'The Pipeline'], ['#services', 'Services'], ['#revenue', 'Revenue and Reporting'], ['#process', 'How We Work'], ['#results', 'Results']].map(([href, label], i) => (
    <a key={href} href={href} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1} style={{ '--i': i } as CSSProperties}>{label}</a>
    ))}
    <a href="/case-study" target="_blank" rel="noopener noreferrer" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1} style={{ '--i': 5 } as CSSProperties}>Full Case Study</a>
    <a href="#review" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1} className="btn" style={{ '--i': 6, background: blue, color: "#FFFFFF", justifyContent: "center" } as CSSProperties}>Free Pipeline Review</a>
    </div>
    <div style={{ position: "absolute", left: "calc(28*var(--u))", right: "calc(28*var(--u))", bottom: "0", height: "2px", borderRadius: "2px", overflow: "hidden" }} aria-hidden="true"><div className="prog" style={{ height: "2px", background: blue }}></div></div>
    </div>
    </header>

    <section id="top" style={{ padding: "calc(72*var(--u)) 0 calc(104*var(--u))", background: "#FFFFFF" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "calc(56*var(--u))", alignItems: "center" }}>
    <div className="hx" style={{ flex: "1 1 calc(520*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(26*var(--u))" }}>
    <p className="eyebrow up" style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "calc(8*var(--u))", padding: "calc(8*var(--u)) calc(14*var(--u))", borderRadius: "calc(999*var(--u))", background: "#E1F7FF", color: "#3A3E4A" }}><span style={{ width: "calc(8*var(--u))", height: "calc(8*var(--u))", borderRadius: "50%", background: blue }}></span>Growth marketing · Growth hacking · Business development</p>
    <h1 className="disp" style={{ fontSize: "clamp(calc(52*var(--u)), 7vw, calc(100*var(--u)))", lineHeight: "0.96", fontWeight: "700" }}><span className="ln"><span style={{ animationDelay: "0.1s" }}>Fueling your</span></span><span className="ln"><span style={{ animationDelay: "0.25s" }}><span className="sweep" style={{ display: "inline-block", lineHeight: "1", background: `linear-gradient(${accent}, ${accent}) left / 0% 100% no-repeat`, padding: "0.06em 0.16em 0.16em", borderRadius: "0.18em" }}>growth.</span></span></span></h1>
    <p className="ser up" style={{ fontSize: "calc(34*var(--u))", margin: "0", animationDelay: "0.4s" }}>Leads in. Revenue out.</p>
    <p className="up" style={{ fontSize: "calc(19*var(--u))", lineHeight: "1.55", color: "#4A4E5A", margin: "0", maxWidth: "calc(560*var(--u))", animationDelay: "0.5s" }}>We build and run your B2B pipeline end to end, from lead generation and first touch to closed deals. One team, accountable for revenue rather than activity.</p>
    <div className="up" style={{ display: "flex", flexWrap: "wrap", gap: "calc(12*var(--u))", animationDelay: "0.6s" }}>
    <a href="#review" className="btn" style={{ background: blue, color: "#FFFFFF" }}>Get your free pipeline review<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
    <a href="#pipeline" className="btn" style={{ border: "1.5px solid #11131F", color: "#11131F" }}>See how the pipeline works</a>
    </div>
    <p className="up" style={{ margin: "0", fontSize: "calc(14*var(--u))", color: "#545866", animationDelay: "0.7s" }}>Built for B2B founders and growth leaders who want pipeline they can forecast.</p>
    </div>

    <div className="hxc" style={{ flex: "1 1 calc(440*var(--u))", minWidth: "0" }}>
    <div className="up" style={{ animationDelay: "0.3s", background: accent, color: "#11131F", borderRadius: "calc(32*var(--u))", padding: "clamp(calc(28*var(--u)), 3.4vw, calc(44*var(--u)))", minHeight: "calc(440*var(--u))", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "calc(28*var(--u))" }}>
    <div className="mono" style={{ display: "flex", justifyContent: "space-between", gap: "calc(12*var(--u))", fontSize: "calc(12*var(--u))" }}><span>Case study · 12 weeks from zero</span><span>{slideNo} / 05</span></div>
    <div aria-live="polite" style={{ minHeight: "calc(160*var(--u))", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
    {(slides).map((f, f_i) => (<Fragment key={f_i}>
    {(f.on) && (<Fragment>
    <div>
    <div style={{ overflow: "hidden" }}><p className="disp slide-in" style={{ fontSize: "clamp(calc(56*var(--u)), 6.4vw, calc(94*var(--u)))", fontWeight: "700", lineHeight: "1", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{f.v}</p></div>
    <div style={{ overflow: "hidden" }}><p className="ser slide-in" style={{ fontSize: "calc(24*var(--u))", lineHeight: "1.25", margin: "calc(10*var(--u)) 0 0", animationDelay: "0.08s" }}>{f.l}</p></div>
    </div>
    </Fragment>)}
    </Fragment>))}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(14*var(--u))" }}>
    <div style={{ display: "flex", gap: "calc(6*var(--u))" }}>
    {(slides).map((f, f_i) => (<Fragment key={f_i}>
    <button type="button" className="tab" onClick={f.pick} aria-label={f.aria} style={{ flex: "1", padding: "calc(12*var(--u)) 0", minHeight: "calc(44*var(--u))", display: "flex", alignItems: "center" }}>
    <span style={{ display: "block", width: "100%", height: "calc(3*var(--u))", borderRadius: "calc(3*var(--u))", background: "rgba(17,19,31,0.2)", overflow: "hidden" }}>{(f.on) && (<Fragment><span className="tick" style={{ display: "block", height: "calc(3*var(--u))", background: "#11131F" }}></span></Fragment>)}{(f.done) && (<Fragment><span style={{ display: "block", height: "calc(3*var(--u))", background: "#11131F" }}></span></Fragment>)}</span>
    </button>
    </Fragment>))}
    </div>
    <p style={{ margin: "0", fontSize: "calc(14*var(--u))", lineHeight: "1.5" }}>A global health nonprofit with no list and no process. Outbound and relationships only.</p>
    </div>
    </div>
    </div>
    </div>
    </section>

    <section id="problem" style={{ background: "#E1F7FF", color: "#11131F", padding: "calc(112*var(--u)) 0" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "calc(56*var(--u))", alignItems: "center" }}>
    <div style={{ flex: "1 1 calc(500*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(28*var(--u))" }}>
    <p className="eyebrow rv" style={{ color: blue }}>The problem</p>
    <h2 className="disp rh" style={{ fontSize: "clamp(calc(36*var(--u)), 4.3vw, calc(58*var(--u)))", lineHeight: "1.04", fontWeight: "700" }}>Most pipelines break <span className="ser" style={{ color: blue }}>in the gaps.</span></h2>
    <p className="disp" style={{ fontSize: "clamp(calc(22*var(--u)), 2.2vw, calc(30*var(--u)))", lineHeight: "1.35", fontWeight: "500" }}>{(words).map((w, w_i) => (<Fragment key={w_i}><span className="wd">{w} </span></Fragment>))}</p>
    <p className="ser rv" style={{ margin: "0", fontSize: "calc(28*var(--u))", color: blue }}>The result is a lot of activity and very little you can forecast.</p>
    </div>
    <div className="rv" style={{ flex: "1 1 calc(460*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(16*var(--u))" }}>
    <div role="group" aria-label="Compare pipeline setups" style={{ display: "inline-flex", alignSelf: "flex-start", padding: "calc(4*var(--u))", borderRadius: "calc(999*var(--u))", background: "#FFFFFF" }}>
    <button type="button" className="tab" onClick={showGaps} aria-pressed={isGaps} style={{ padding: "calc(10*var(--u)) calc(18*var(--u))", minHeight: "calc(44*var(--u))", borderRadius: "calc(999*var(--u))", fontWeight: "600", fontSize: "calc(14*var(--u))", background: gapBg, color: gapFg }}>The usual setup</button>
    <button type="button" className="tab" onClick={showOwned} aria-pressed={isOwned} style={{ padding: "calc(10*var(--u)) calc(18*var(--u))", minHeight: "calc(44*var(--u))", borderRadius: "calc(999*var(--u))", fontWeight: "600", fontSize: "calc(14*var(--u))", background: ownBg, color: ownFg }}>With FuelMails</button>
    </div>
    <div className="panel gap-card" key={mode} style={{ border: "1px solid #BCE6F5", borderRadius: "calc(24*var(--u))", padding: "calc(24*var(--u))", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "calc(14*var(--u))", background: "#FFFFFF" }}>
    <h3 className="disp" style={{ margin: "0 0 calc(4*var(--u))", fontSize: "clamp(calc(22*var(--u)), 2vw, calc(26*var(--u)))", lineHeight: "1.15", fontWeight: "700" }}>
    {isGaps ? (<Fragment>Pieces everywhere. <span className="ser" style={{ color: blue, fontWeight: "400" }}>Nobody in charge.</span></Fragment>) : (<Fragment>One team. Every stage. <span className="ser" style={{ color: blue, fontWeight: "400" }}>Tied to revenue.</span></Fragment>)}
    </h3>
    <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column" }}>
    {(isGaps ? gapRows : ownedRows).map((r, r_i) => (<li key={r.s} className="gap-row" style={{ animationDelay: `${0.08 + r_i * 0.07}s`, display: "grid", gridTemplateColumns: "calc(20*var(--u)) calc(104*var(--u)) minmax(0, 1fr)", alignItems: "start", gap: "calc(12*var(--u))", padding: "calc(12*var(--u)) 0", borderTop: r_i ? "1px solid #D3EEF9" : "0" }}>
    {isGaps
      ? (<span aria-hidden="true" style={{ width: "calc(14*var(--u))", height: "calc(14*var(--u))", marginTop: "calc(3*var(--u))", borderRadius: "50%", border: "2px dashed #9DB7C4", boxSizing: "border-box" }}></span>)
      : (<span aria-hidden="true" style={{ width: "calc(18*var(--u))", height: "calc(18*var(--u))", marginTop: "1px", borderRadius: "50%", background: accent, display: "grid", placeItems: "center" }}><svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#11131F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.2l2.3 2.3 4.7-5"></path></svg></span>)}
    <span className="mono gap-stage" style={{ fontSize: "calc(12*var(--u))", lineHeight: "1.6", color: isGaps ? "#545866" : blue, fontWeight: "600" }}>{r.s}</span>
    <span className="gap-text" style={{ fontSize: "calc(15*var(--u))", lineHeight: "1.5", color: isGaps ? "#4A4E5A" : "#11131F" }}>{r.t}</span>
    </li>))}
    </ol>
    {isGaps
      ? (<div className="gap-row" style={{ animationDelay: ".45s", border: `2px dashed ${accent}`, borderRadius: "calc(16*var(--u))", padding: "calc(14*var(--u)) calc(16*var(--u))", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "calc(6*var(--u)) calc(12*var(--u))", flexWrap: "wrap" }}><p className="disp" style={{ margin: "0", fontSize: "calc(16*var(--u))", fontWeight: "700" }}>What is a lead worth?</p><span className="ser" style={{ fontSize: "calc(22*var(--u))", color: blue }}>Nobody can tell you.</span></div>)
      : (<div className="gap-row" style={{ animationDelay: ".45s", background: blue, color: "#FFFFFF", borderRadius: "calc(16*var(--u))", padding: "calc(14*var(--u)) calc(16*var(--u))", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "calc(6*var(--u)) calc(12*var(--u))", flexWrap: "wrap" }}><p className="disp" style={{ margin: "0", fontSize: "calc(16*var(--u))", fontWeight: "700" }}>What is a lead worth?</p><span className="ser" style={{ fontSize: "calc(22*var(--u))", color: accent }}>A number you can forecast.</span></div>)}
    </div>
    <p style={{ margin: "0", fontSize: "calc(14*var(--u))", color: "#4A4E5A" }}>Every stage has an owner, a written definition and a number.</p>
    </div>
    </div>
    </section>

    <section id="services" style={{ padding: "calc(112*var(--u)) 0 calc(120*var(--u))", background: "#FFFFFF" }}>
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "calc(24*var(--u))" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(14*var(--u))", maxWidth: "calc(760*var(--u))", marginBottom: "calc(24*var(--u))" }}>
    <p className="eyebrow rv" style={{ color: blue }}>What we do</p>
    <h2 className="disp rh" style={{ fontSize: "clamp(calc(36*var(--u)), 4.3vw, calc(58*var(--u)))", lineHeight: "1.04", fontWeight: "700" }}>One team. Every stage. <span className="ser">Tied to revenue.</span></h2>
    <p className="rv" style={{ margin: "0", fontSize: "calc(18*var(--u))", lineHeight: "1.55", color: "#4A4E5A" }}>We run the full path a prospect takes, from stranger to customer.</p>
    </div>
    {(services).map((v, v_i) => (<Fragment key={v_i}>
    <article className="svc" style={{ position: "sticky", top: v.top, background: v.bg, color: v.fg, borderRadius: "calc(32*var(--u))", padding: "clamp(calc(28*var(--u)), 4vw, calc(52*var(--u)))", minHeight: "calc(380*var(--u))", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "calc(28*var(--u)) calc(56*var(--u))", boxShadow: "0 calc(-18*var(--u)) calc(44*var(--u)) rgba(17,19,31,0.12)", border: "1px solid rgba(17,19,31,0.06)" }}>
    <div className="stk" style={{ flex: "1 1 calc(320*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "calc(24*var(--u))" }}>
    <span className="ser" style={{ fontSize: "calc(88*var(--u))", lineHeight: "0.8" }}>{v.n}</span>
    <h3 className="disp" style={{ fontSize: "clamp(calc(38*var(--u)), 4.4vw, calc(62*var(--u)))", lineHeight: "0.98", fontWeight: "700" }}>{v.t}</h3>
    </div>
    <div className="stk" style={{ flex: "1 1 calc(360*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "calc(22*var(--u))" }}>
    <p style={{ margin: "0", fontSize: "calc(19*var(--u))", lineHeight: "1.6" }}>{v.d}</p>
    <div style={{ borderTop: `1px solid ${v.rule}`, paddingTop: "calc(16*var(--u))", display: "flex", flexDirection: "column", gap: "calc(6*var(--u))" }}><span style={{ fontSize: "calc(12*var(--u))", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", opacity: "0.75" }}>How we measure it</span><span style={{ fontSize: "calc(16*var(--u))", lineHeight: "1.5" }}>{v.m}</span></div>
    <a href="#review" className="btn" style={{ alignSelf: "flex-start", border: "1.5px solid currentColor", color: v.fg }}>{v.cta}</a>
    </div>
    </article>
    </Fragment>))}
    </div>
    </section>

    <section id="pipeline" className="pin" style={{ background: "#F3F7FA" }}>
    <div className="pin-stick" style={{ padding: "calc(112*var(--u)) 0 calc(64*var(--u))", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", gap: "calc(22*var(--u))", overflow: "hidden" }}>
    <div className="wrap" style={{ width: "100%", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "calc(24*var(--u))" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(10*var(--u))", maxWidth: "calc(920*var(--u))" }}>
    <p className="eyebrow" style={{ color: blue }}>The pipeline</p>
    <h2 className="disp" style={{ fontSize: "clamp(calc(30*var(--u)), 3.3vw, calc(46*var(--u)))", lineHeight: "1.05", fontWeight: "700" }}>We own every stage, <span className="ser">and write each one down.</span></h2>
    <p style={{ margin: "0", fontSize: "calc(16*var(--u))", lineHeight: "1.5", color: "#4A4E5A" }}>Lead generation, first touch, qualification, conversion, closed revenue. For each stage we define what counts, who owns it, how it is measured and what happens next.</p>
    </div>
    <a href="#stages" className="btn" style={{ border: "1.5px solid #11131F" }}>See every stage</a>
    </div>
    <div className="wrap" style={{ width: "100%" }} aria-hidden="true"><div style={{ position: "relative", height: "calc(18*var(--u))" }}><div style={{ position: "absolute", left: "0", right: "0", top: "calc(8*var(--u))", height: "2px", background: "#DDE5EA" }}><div className="rail" style={{ height: "2px", background: blue }}></div></div><span className="spk" style={{ position: "absolute", top: "1px", left: "0", marginLeft: "calc(-8*var(--u))", width: "calc(16*var(--u))", height: "calc(16*var(--u))", borderRadius: "50%", background: accent, boxShadow: "0 0 0 calc(5*var(--u)) rgba(123,47,247,0.15)" }}></span></div></div>
    <div className="wrap" style={{ width: "100%" }}>
    <div className="pin-track" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(calc(200*var(--u)), 100%), 1fr))", gap: "calc(16*var(--u))" }}>
    {(stages).map((s, s_i) => (<Fragment key={s_i}>
    <div className="lift pin-card" style={{ background: s.bg, color: s.fg, border: "1px solid rgba(17,19,31,0.1)", borderRadius: "calc(24*var(--u))", padding: "calc(22*var(--u))", display: "flex", flexDirection: "column", gap: "calc(12*var(--u))", minHeight: "calc(256*var(--u))", boxSizing: "border-box" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}><span className="ser" style={{ fontSize: "calc(48*var(--u))", lineHeight: "0.8" }}>{s.n}</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></div>
    <p className="disp" style={{ fontSize: "calc(26*var(--u))", fontWeight: "700", lineHeight: "1.05" }}>{s.name}</p>
    <p style={{ margin: "0", fontSize: "calc(15*var(--u))", lineHeight: "1.55", opacity: "0.88", flex: "1" }}>{s.what}</p>
    <div style={{ borderTop: "1px solid rgba(127,127,127,0.35)", paddingTop: "calc(12*var(--u))", display: "flex", flexDirection: "column", gap: "calc(4*var(--u))" }}><span style={{ fontSize: "calc(12*var(--u))", fontWeight: "600", opacity: "0.7" }}>We report</span><span style={{ fontSize: "calc(14*var(--u))", fontWeight: "600" }}>{s.kpi}</span></div>
    </div>
    </Fragment>))}
    </div>
    </div>
    </div>
    </section>

    <section id="stages" style={{ background: "#E1F7FF", padding: "calc(112*var(--u)) 0" }}>
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "calc(40*var(--u))" }}>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "calc(24*var(--u))" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(14*var(--u))", maxWidth: "calc(760*var(--u))" }}>
    <p className="eyebrow rv" style={{ color: blue }}>Every stage. Owned. Documented.</p>
    <h2 className="disp rh" style={{ fontSize: "clamp(calc(36*var(--u)), 4.3vw, calc(58*var(--u)))", lineHeight: "1.04", fontWeight: "700" }}>From the first lead <span className="ser">to the last invoice.</span></h2>
    </div>
    <p className="rv" style={{ margin: "0", fontSize: "calc(17*var(--u))", lineHeight: "1.6", color: "#4A4E5A", maxWidth: "calc(420*var(--u))" }}>Most agencies stop at the booked meeting. We do not. Pick a stage to see what it means, what we write down and what we report.</p>
    </div>
    <div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "calc(20*var(--u))" }}>
    <div role="tablist" className="stage-tabs" aria-label="Pipeline stages" style={{ flex: "1 1 calc(300*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(6*var(--u))" }}>
    {(explorer).map((s, s_i) => (<Fragment key={s_i}>
    <button type="button" role="tab" className="tab stage-tab" onClick={s.pick} aria-selected={s.on} style={{ display: "flex", alignItems: "center", gap: "calc(14*var(--u))", padding: "calc(12*var(--u)) calc(16*var(--u))", minHeight: "calc(50*var(--u))", borderRadius: "calc(14*var(--u))", background: s.bg, color: s.fg, transition: "background-color .25s" }}>
    <span className="mono" style={{ fontSize: "calc(12*var(--u))", opacity: "0.7" }}>{s.n}</span><span style={{ fontSize: "calc(16*var(--u))", fontWeight: "600", flex: "1" }}>{s.name}</span><span aria-hidden="true">{s.arrow}</span>
    </button>
    </Fragment>))}
    </div>
    <div role="tabpanel" className="stage-panel" style={{ flex: "2 1 calc(560*var(--u))", minWidth: "0", background: "#FFFFFF", borderRadius: "calc(28*var(--u))", overflow: "hidden", border: "1px solid #DDE5EA", display: "flex", flexDirection: "column" }}>
    <div key={si} className="panel" style={{ padding: "calc(36*var(--u))", display: "flex", flexDirection: "column", gap: "calc(16*var(--u))", flex: "1" }}>
    <p className="mono" style={{ margin: "0", fontSize: "calc(13*var(--u))", color: blue }}>Stage {cur.n} / 09</p>
    <p className="disp" style={{ fontSize: "clamp(calc(36*var(--u)), 4vw, calc(56*var(--u)))", fontWeight: "700", lineHeight: "1" }}>{cur.name}</p>
    <p style={{ margin: "0", fontSize: "calc(18*var(--u))", lineHeight: "1.6", color: "#3A3E4A" }}>{cur.what}</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(calc(240*var(--u)), 100%), 1fr))" }}>
    <div style={{ padding: "calc(24*var(--u)) calc(36*var(--u))", background: "#E9DFFF", color: "#11131F", display: "flex", flexDirection: "column", gap: "calc(8*var(--u))" }}><p className="eyebrow" style={{ fontSize: "calc(11*var(--u))", color: "#545866" }}>What gets documented</p><p style={{ margin: "0", fontSize: "calc(15*var(--u))", lineHeight: "1.55" }}>{cur.doc}</p></div>
    <div style={{ padding: "calc(24*var(--u)) calc(36*var(--u))", background: accent, display: "flex", flexDirection: "column", gap: "calc(8*var(--u))" }}><p className="eyebrow" style={{ fontSize: "calc(11*var(--u))" }}>What we report</p><p style={{ margin: "0", fontSize: "calc(15*var(--u))", lineHeight: "1.55", fontWeight: "600" }}>{cur.rep}</p></div>
    </div>
    </div>
    </div>
    <p className="rv" style={{ margin: "0", fontSize: "calc(15*var(--u))", color: "#545866" }}>Each row has an owner, a written definition and a number. When revenue is slow, you can see which stage is the problem instead of guessing.</p>
    </div>
    </section>

    <section id="revenue" className="scene" style={{ background: accent }}>
    <div className="stage">
    <div className="stack" style={{ height: "100%", minHeight: "calc(720*var(--u))", display: "flex", flexDirection: "column", justifyContent: "center", gap: "calc(48*var(--u))", padding: "calc(96*var(--u)) calc(32*var(--u)) calc(48*var(--u))", boxSizing: "border-box", maxWidth: "calc(1240*var(--u))", margin: "0 auto", textAlign: "center" }}>
    <div className="ly lead" style={{ '--a': "0%", '--b': "58%", display: "flex", flexDirection: "column", alignItems: "center", gap: "calc(6*var(--u))" } as CSSProperties}>
    <p className="eyebrow" style={{ marginBottom: "calc(18*var(--u))" }}>Why revenue, not meetings</p>
    <p className="disp shr" style={{ fontSize: "clamp(calc(56*var(--u)), 8vw, calc(128*var(--u)))", fontWeight: "700", lineHeight: "1", color: "#545866" }}>Meetings</p>
    <p className="ser" style={{ fontSize: "calc(28*var(--u))", margin: "calc(6*var(--u)) 0 0" }}>are a milestone.</p>
    <p className="disp grw rev-word" style={{ fontSize: "clamp(calc(88*var(--u)), 14vw, calc(220*var(--u)))", fontWeight: "700", lineHeight: "0.9", color: blue }}>Revenue</p>
    <p className="ser" style={{ fontSize: "calc(28*var(--u))", margin: "calc(6*var(--u)) 0 0" }}>is the result.</p>
    </div>
    <div className="ly last" style={{ '--a': "50%", '--b': "100%", maxWidth: "calc(860*var(--u))", display: "flex", flexDirection: "column", gap: "calc(22*var(--u))", alignItems: "center" } as CSSProperties}>
    <h2 className="disp" style={{ fontSize: "clamp(calc(44*var(--u)), 5.6vw, calc(84*var(--u)))", fontWeight: "700", lineHeight: "1" }}>Our work is tied to <span className="ser" style={{ color: blue }}>your revenue.</span></h2>
    <p style={{ margin: "0", fontSize: "calc(20*var(--u))", lineHeight: "1.6" }}>Every lead we generate and every conversation we open is measured against the revenue it brings in. Booked meetings are a step on the way. Closed deals are the result we answer for.</p>
    </div>
    </div>
    </div>
    </section>

    <section style={{ padding: "calc(112*var(--u)) 0", background: "#FFFFFF" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "calc(56*var(--u))", alignItems: "center" }}>
    <div style={{ flex: "1 1 calc(400*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(20*var(--u))" }}>
    <p className="eyebrow rv" style={{ color: blue }}>The revenue scorecard</p>
    <h2 className="disp rh" style={{ fontSize: "clamp(calc(32*var(--u)), 3.4vw, calc(48*var(--u)))", lineHeight: "1.05", fontWeight: "700" }}>Every stage has a number. <span className="ser">Every number ties back to revenue.</span></h2>
    <p className="rv" style={{ margin: "0", fontSize: "calc(18*var(--u))", lineHeight: "1.6", color: "#4A4E5A" }}>One page, shared with your whole team. Revenue sits at the top because it decides whether the work is succeeding. Activity sits at the bottom because it explains why.</p>
    <p className="rv mono" style={{ margin: "0", fontSize: "calc(13*var(--u))", color: "#545866" }}>Weekly update · Monthly funnel report · Quarterly strategy review</p>
    </div>
    <div style={{ flex: "1 1 calc(500*var(--u))", minWidth: "0", border: "1.5px solid #11131F", borderRadius: "calc(26*var(--u))", overflow: "hidden" }}>
    {(layers).map((r, r_i) => (<Fragment key={r_i}>
    <div className="rv layer-row" style={{ display: "flex", gap: "calc(18*var(--u))", padding: "calc(22*var(--u)) calc(26*var(--u))", borderBottom: "1px solid #DDE5EA", background: r.bg, color: r.fg }}>
    <span className="disp" style={{ fontSize: "calc(22*var(--u))", fontWeight: "700", minWidth: "calc(124*var(--u))" }}>{r.t}</span>
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(4*var(--u))" }}><span style={{ fontSize: "calc(15*var(--u))", fontWeight: "600" }}>{r.d}</span><span style={{ fontSize: "calc(14*var(--u))", lineHeight: "1.5", opacity: "0.8" }}>{r.e}</span></div>
    </div>
    </Fragment>))}
    </div>
    </div>
    </section>

    <section id="documented" style={{ padding: "calc(112*var(--u)) 0", background: "#F3F7FA", color: "#11131F" }}>
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "calc(52*var(--u))" }}>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "calc(24*var(--u))" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(14*var(--u))", maxWidth: "calc(720*var(--u))" }}>
    <p className="eyebrow rv" style={{ color: blue }}>Documented, so you own it</p>
    <h2 className="disp rh" style={{ fontSize: "clamp(calc(36*var(--u)), 4.3vw, calc(58*var(--u)))", lineHeight: "1.04", fontWeight: "700" }}>Everything we build, <span className="ser" style={{ color: blue }}>you keep.</span></h2>
    </div>
    <p className="rv" style={{ margin: "0", fontSize: "calc(17*var(--u))", lineHeight: "1.6", color: "#4A4E5A", maxWidth: "calc(400*var(--u))" }}>Written down, versioned and shared with your team from week one. Your pipeline keeps running whoever is in the seat, with or without us.</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(calc(240*var(--u)), 100%), 1fr))", gap: "calc(16*var(--u))" }}>
    {(docs).map((d, d_i) => (<Fragment key={d_i}>
    <div className="fan lift" style={{ '--r': d.r, '--x': d.x, background: d.bg, color: d.fg, borderRadius: "calc(22*var(--u))", padding: "calc(24*var(--u))", minHeight: "calc(176*var(--u))", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "calc(18*var(--u))", border: "1px solid #BCE6F5" } as CSSProperties}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path><path d="M14 3v5h5M9 13h6M9 17h4"></path></svg><span className="mono" style={{ fontSize: "calc(12*var(--u))", opacity: "0.7" }}>{d.n}</span></div>
    <div><p className="disp" style={{ fontSize: "calc(20*var(--u))", fontWeight: "700", lineHeight: "1.15" }}>{d.t}</p><p style={{ margin: "calc(8*var(--u)) 0 0", fontSize: "calc(14*var(--u))", lineHeight: "1.45", opacity: "0.8" }}>{d.q}</p></div>
    </div>
    </Fragment>))}
    </div>
    <p className="ser rv" style={{ margin: "0", fontSize: "calc(32*var(--u))", textAlign: "center", color: blue }}>If it is not written down, it is not a system.</p>
    </div>
    </section>

    <section id="results" className="scene long" style={{ background: "#E1F7FF", color: "#11131F" }}>
    <div className="stage">
    <div style={{ height: "100%", maxWidth: "calc(1240*var(--u))", margin: "0 auto", padding: "calc(88*var(--u)) calc(32*var(--u)) calc(24*var(--u))", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", gap: "calc(30*var(--u))" }}>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "calc(12*var(--u)) calc(24*var(--u))" }}>
    <div style={{ minWidth: "0" }}><p className="eyebrow" style={{ color: blue }}>Case study · Global health nonprofit</p><p className="disp" style={{ fontSize: "clamp(calc(24*var(--u)), 2.4vw, calc(34*var(--u)))", fontWeight: "700", marginTop: "calc(8*var(--u))", lineHeight: "1.1" }}>Building a full outbound pipeline <span className="ser" style={{ color: blue }}>from zero.</span></p></div>
    <div className="disp" style={{ display: "flex", alignItems: "baseline", gap: "calc(8*var(--u))", fontSize: "calc(16*var(--u))", fontWeight: "700", flex: "none" }}><span style={{ color: "#545866" }}>Week</span><span style={{ fontSize: "calc(44*var(--u))" }}><span style={{ display: "inline-flex", lineHeight: "1", height: "1em", overflow: "hidden", fontVariantNumeric: "tabular-nums" }}><span style={{ display: "inline-block", height: "1em", overflow: "hidden" }}><span className="wk-tens" style={{ display: "flex", flexDirection: "column", translate: "0 -1em" }}><span>0</span><span>1</span></span></span><span style={{ display: "inline-block", height: "1em", overflow: "hidden" }}><span className="wk-ones" style={{ display: "flex", flexDirection: "column", translate: "0 -12em" }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2].map((n, i) => (<span key={i}>{n}</span>))}</span></span></span></span><span style={{ color: "#545866" }}>/ 12</span></div>
    </div>
    <div style={{ height: "calc(4*var(--u))", borderRadius: "calc(999*var(--u))", background: "#BCE6F5", overflow: "hidden", flex: "none" }}><div className="cbar" style={{ height: "calc(4*var(--u))", background: accent }}></div></div>
    <div className="res-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "calc(64*var(--u))", alignItems: "center" }}>
    <div className="stack" style={{ display: "flex", flexDirection: "column", gap: "calc(24*var(--u))", minWidth: "0" }}>
    {(chapters).map((c, c_i) => (<Fragment key={c_i}>
    <div className={`ly ${c.cls}`} style={{ '--a': c.a, '--b': c.b, width: "100%", display: "flex", flexDirection: "column", gap: "calc(12*var(--u))" } as CSSProperties}>
    <p className="mono" style={{ margin: "0", fontSize: "calc(12*var(--u))", color: blue }}>{c.k}</p>
    <p className="disp" style={{ fontSize: "clamp(calc(26*var(--u)), 2.4vw, calc(36*var(--u)))", fontWeight: "700", lineHeight: "1.1" }}>{c.t}</p>
    <p style={{ margin: "0", fontSize: "calc(16*var(--u))", lineHeight: "1.55", color: "#4A4E5A" }}>{c.d}</p>
    </div>
    </Fragment>))}
    </div>
    <div className="res-stats" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "calc(16*var(--u))", minWidth: "0" }}>
    <div className="on" style={{ '--a': "18%", '--b': "26%", background: "#FFFFFF", border: "1px solid #BCE6F5", borderRadius: "calc(20*var(--u))", padding: "calc(24*var(--u)) calc(26*var(--u))", boxSizing: "border-box", minHeight: "calc(164*var(--u))", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "calc(10*var(--u))", minWidth: "0" } as CSSProperties}><p style={{ margin: "0", fontSize: "calc(13*var(--u))", color: "#545866" }}>Prospects sourced</p><div><p className="disp" style={{ fontSize: "clamp(calc(34*var(--u)), 3.2vw, calc(48*var(--u)))", whiteSpace: "nowrap", fontWeight: "700" }}><span style={{ display: "inline-flex", lineHeight: "1", height: "1em", overflow: "hidden", fontVariantNumeric: "tabular-nums" }}>{(pros.chars).map((c, c_i) => (<Fragment key={c_i}>{(c.dig) && (<Fragment><span style={{ display: "inline-block", height: "1em", overflow: "hidden" }}><span className="roll" style={{ display: "flex", flexDirection: "column", '--d': c.d, '--a': pros.a, '--b': pros.b, translate: `0 calc(${c.d} * -1em)` } as CSSProperties}><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span></Fragment>)}{(c.nd) && (<Fragment><span>{c.ch}</span></Fragment>)}</Fragment>))}</span><span>+</span></p><p className="mono" style={{ margin: "calc(6*var(--u)) 0 0", fontSize: "calc(11*var(--u))", color: "#545866" }}>5,000+ people · 600+ orgs</p></div></div>
    <div className="on" style={{ '--a': "68%", '--b': "76%", background: accent, color: "#11131F", borderRadius: "calc(20*var(--u))", padding: "calc(24*var(--u)) calc(26*var(--u))", boxSizing: "border-box", minHeight: "calc(164*var(--u))", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "calc(10*var(--u))", minWidth: "0" } as CSSProperties}><p style={{ margin: "0", fontSize: "calc(13*var(--u))", fontWeight: "600" }}>Partnerships</p><div><p className="disp" style={{ fontSize: "clamp(calc(34*var(--u)), 3.2vw, calc(48*var(--u)))", whiteSpace: "nowrap", fontWeight: "700" }}><span style={{ display: "inline-flex", lineHeight: "1", height: "1em", overflow: "hidden", fontVariantNumeric: "tabular-nums" }}>{(part.chars).map((c, c_i) => (<Fragment key={c_i}>{(c.dig) && (<Fragment><span style={{ display: "inline-block", height: "1em", overflow: "hidden" }}><span className="roll" style={{ display: "flex", flexDirection: "column", '--d': c.d, '--a': part.a, '--b': part.b, translate: `0 calc(${c.d} * -1em)` } as CSSProperties}><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span></Fragment>)}{(c.nd) && (<Fragment><span>{c.ch}</span></Fragment>)}</Fragment>))}</span></p>
    <div style={{ display: "flex", gap: "calc(3*var(--u))", height: "calc(8*var(--u))", marginTop: "calc(10*var(--u))" }} aria-label="5 corporate, 3 referral, 5 co-hosting or program"><div className="seg" style={{ '--a': "70%", '--b': "78%", flex: "5", background: "#E1F7FF", borderRadius: "calc(4*var(--u))" } as CSSProperties}></div><div className="seg" style={{ '--a': "73%", '--b': "81%", flex: "3", background: blue, borderRadius: "calc(4*var(--u))" } as CSSProperties}></div><div className="seg" style={{ '--a': "76%", '--b': "84%", flex: "5", background: "#FFFFFF", borderRadius: "calc(4*var(--u))" } as CSSProperties}></div></div>
    <p className="mono" style={{ margin: "calc(6*var(--u)) 0 0", fontSize: "calc(11*var(--u))", lineHeight: "1.5" }}>5 corporate · 3 referral · 5 co-hosting</p></div></div>
    <div className="on" style={{ '--a': "74%", '--b': "82%", background: "#FFFFFF", color: "#11131F", borderRadius: "calc(20*var(--u))", padding: "calc(24*var(--u)) calc(26*var(--u))", boxSizing: "border-box", minHeight: "calc(164*var(--u))", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "calc(10*var(--u))", minWidth: "0" } as CSSProperties}><p style={{ margin: "0", fontSize: "calc(13*var(--u))", color: "#545866" }}>One-time revenue</p><p className="disp" style={{ fontSize: "clamp(calc(34*var(--u)), 3.2vw, calc(48*var(--u)))", whiteSpace: "nowrap", fontWeight: "700" }}><span style={{ display: "inline-flex", lineHeight: "1", height: "1em", overflow: "hidden", fontVariantNumeric: "tabular-nums" }}>{(one.chars).map((c, c_i) => (<Fragment key={c_i}>{(c.dig) && (<Fragment><span style={{ display: "inline-block", height: "1em", overflow: "hidden" }}><span className="roll" style={{ display: "flex", flexDirection: "column", '--d': c.d, '--a': one.a, '--b': one.b, translate: `0 calc(${c.d} * -1em)` } as CSSProperties}><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span></Fragment>)}{(c.nd) && (<Fragment><span>{c.ch}</span></Fragment>)}</Fragment>))}</span></p></div>
    <div className="on" style={{ '--a': "78%", '--b': "86%", background: blue, color: "#FFFFFF", borderRadius: "calc(20*var(--u))", padding: "calc(24*var(--u)) calc(26*var(--u))", boxSizing: "border-box", minHeight: "calc(164*var(--u))", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "calc(10*var(--u))", minWidth: "0" } as CSSProperties}><p style={{ margin: "0", fontSize: "calc(13*var(--u))" }}>Recurring revenue</p><p className="disp" style={{ fontSize: "clamp(calc(34*var(--u)), 3.2vw, calc(48*var(--u)))", whiteSpace: "nowrap", fontWeight: "700" }}><span style={{ display: "inline-flex", lineHeight: "1", height: "1em", overflow: "hidden", fontVariantNumeric: "tabular-nums" }}>{(rec.chars).map((c, c_i) => (<Fragment key={c_i}>{(c.dig) && (<Fragment><span style={{ display: "inline-block", height: "1em", overflow: "hidden" }}><span className="roll" style={{ display: "flex", flexDirection: "column", '--d': c.d, '--a': rec.a, '--b': rec.b, translate: `0 calc(${c.d} * -1em)` } as CSSProperties}><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span></Fragment>)}{(c.nd) && (<Fragment><span>{c.ch}</span></Fragment>)}</Fragment>))}</span><span style={{ fontSize: "calc(16*var(--u))" }}>/mo</span></p></div>
    </div>
    </div>
    </div>
    </div>
    </section>

    <section style={{ background: "#FFFFFF", color: "#11131F", padding: "0 0 calc(104*var(--u))" }}>
    <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "calc(28*var(--u))" }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(calc(260*var(--u)), 100%), 1fr))", gap: "calc(12*var(--u))" }}>
    <div className="rv" style={{ borderTop: `2px solid ${accent}`, paddingTop: "calc(18*var(--u))" }}><p className="ser" style={{ fontSize: "calc(30*var(--u))", margin: "0", lineHeight: "1.15" }}>13 partnerships in 12 weeks, including Fortune 500 companies</p></div>
    <div className="rv" style={{ borderTop: `2px solid ${accent}`, paddingTop: "calc(18*var(--u))" }}><p className="ser" style={{ fontSize: "calc(30*var(--u))", margin: "0", lineHeight: "1.15" }}>Started with no list and no process</p></div>
    <div className="rv" style={{ borderTop: `2px solid ${accent}`, paddingTop: "calc(18*var(--u))" }}><p className="ser" style={{ fontSize: "calc(30*var(--u))", margin: "0", lineHeight: "1.15" }}>No paid ads. Everything came from outbound and relationships.</p></div>
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "calc(16*var(--u))", borderTop: "1px solid #BCE6F5", paddingTop: "calc(22*var(--u))" }}>
    <p style={{ margin: "0", fontSize: "calc(13*var(--u))", color: "#545866", maxWidth: "calc(760*var(--u))", lineHeight: "1.5" }}>This client was a nonprofit, and revenue came from donations and partnerships rather than product sales. Results vary by business and are not guaranteed.</p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "calc(12*var(--u))" }}><a href="/case-study" target="_blank" rel="noopener noreferrer" className="btn" style={{ background: blue, color: "#FFFFFF" }}>See the full case study<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a><a href="#review" className="btn" style={{ background: accent, color: "#11131F" }}>Starting from zero? Get your free pipeline review</a></div>
    </div>
    </div>
    </section>

    <section id="process" style={{ padding: "calc(112*var(--u)) 0 calc(96*var(--u))", background: "#F3F7FA" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "calc(24*var(--u))", marginBottom: "calc(40*var(--u))" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(14*var(--u))", maxWidth: "calc(900*var(--u))" }}>
    <p className="eyebrow rv" style={{ color: blue }}>How we work</p>
    <h2 className="disp rh" style={{ fontSize: "clamp(calc(36*var(--u)), 4.3vw, calc(58*var(--u)))", lineHeight: "1.04", fontWeight: "700" }}>A clear process from the first call <span className="ser">to compounding revenue.</span></h2>
    </div>
    <p className="rv" style={{ margin: "0", fontSize: "calc(14*var(--u))", fontWeight: "600", color: "#545866" }}>Scroll sideways →</p>
    </div>
    <div className="snap" style={{ display: "flex", gap: "calc(16*var(--u))", padding: "calc(4*var(--u)) max(calc(32*var(--u)), calc((100% - calc(1240*var(--u))) / 2 + calc(32*var(--u)))) calc(8*var(--u))", scrollPaddingInline: "max(calc(32*var(--u)), calc((100% - calc(1240*var(--u))) / 2 + calc(32*var(--u))))" }}>
    {(process).map((p, p_i) => (<Fragment key={p_i}>
    <div className="lift" style={{ flex: "0 0 calc(320*var(--u))", minHeight: "calc(320*var(--u))", padding: "calc(28*var(--u))", borderRadius: "calc(26*var(--u))", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "calc(14*var(--u))", background: p.bg, color: p.fg, border: "1px solid rgba(17,19,31,0.08)" }}>
    <span className="ser" style={{ fontSize: "calc(64*var(--u))", lineHeight: "0.8" }}>{p.n}</span>
    <p className="disp" style={{ fontSize: "calc(26*var(--u))", fontWeight: "700", lineHeight: "1.05" }}>{p.t}</p>
    <p style={{ margin: "0", fontSize: "calc(15*var(--u))", lineHeight: "1.55", opacity: "0.9" }}>{p.d}</p>
    </div>
    </Fragment>))}
    </div>
    <div className="wrap" style={{ marginTop: "calc(20*var(--u))" }}><div style={{ height: "calc(4*var(--u))", borderRadius: "calc(999*var(--u))", background: "#DDE5EA", overflow: "hidden" }}><div className="pbar" style={{ height: "calc(4*var(--u))", background: blue }}></div></div></div>
    <div className="wrap" style={{ marginTop: "calc(40*var(--u))" }}><p className="rv" style={{ margin: "0", fontSize: "calc(17*var(--u))", lineHeight: "1.6", color: "#3A3E4A", maxWidth: "calc(820*var(--u))" }}><strong>What you do:</strong> join qualified meetings, give us feedback on lead quality, and close. Everything else in the pipeline is ours to run.</p></div>
    </section>

    <section id="faq" style={{ padding: "calc(112*var(--u)) 0", background: "#FFFFFF" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "calc(56*var(--u))" }}>
    <div style={{ flex: "1 1 calc(320*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(14*var(--u))" }}>
    <p className="eyebrow rv" style={{ color: blue }}>FAQ</p>
    <h2 className="disp rh" style={{ fontSize: "clamp(calc(36*var(--u)), 4.3vw, calc(58*var(--u)))", lineHeight: "1.04", fontWeight: "700" }}>Straight <span className="ser">answers.</span></h2>
    </div>
    <div style={{ flex: "1.8 1 calc(600*var(--u))", minWidth: "0", borderTop: "1.5px solid #11131F" }}>
    {(faq).map((f, f_i) => (<Fragment key={f_i}>
    <details style={{ borderBottom: "1px solid #D7E0E6" }}>
    <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "calc(16*var(--u))", padding: "calc(22*var(--u)) 0", fontSize: "calc(18*var(--u))", fontWeight: "600" }}>{f.q}<span className="pl" style={{ fontSize: "calc(26*var(--u))", fontWeight: "400", color: blue }} aria-hidden="true">+</span></summary>
    <p style={{ margin: "0 0 calc(24*var(--u))", fontSize: "calc(16*var(--u))", lineHeight: "1.65", color: "#4A4E5A", maxWidth: "calc(720*var(--u))" }}>{f.a}</p>
    </details>
    </Fragment>))}
    </div>
    </div>
    </section>

    <section id="review" style={{ padding: "calc(112*var(--u)) 0", background: "#E1F7FF" }}>
    <div className="circ" style={{ background: accent, margin: "0 calc(16*var(--u))", borderRadius: "calc(40*var(--u))", padding: "clamp(calc(40*var(--u)), 6vw, calc(96*var(--u))) 0" }}>
    <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "calc(56*var(--u))" }}>
    <div style={{ flex: "1 1 calc(420*var(--u))", minWidth: "0", display: "flex", flexDirection: "column", gap: "calc(22*var(--u))" }}>
    <p className="eyebrow">How it starts</p>
    <h2 className="disp" style={{ fontSize: "clamp(calc(44*var(--u)), 5.6vw, calc(84*var(--u)))", lineHeight: "0.98", fontWeight: "700" }}>Start with a free <span className="ser">pipeline review.</span></h2>
    <p style={{ margin: "0", fontSize: "calc(18*var(--u))", lineHeight: "1.6" }}>We look at who you should be targeting, how your current outreach and positioning come across, and where the quickest wins are for more qualified meetings and more revenue. It is yours to keep, whether or not we work together.</p>
    <p style={{ margin: "0", fontSize: "calc(15*var(--u))", lineHeight: "1.55", borderTop: "1.5px solid rgba(17,19,31,0.25)", paddingTop: "calc(18*var(--u))" }}>Founder-led from the start. Co-founders Anish Pantha and Bishalya Gautam stay close to every account, with Apurwa on the team.</p>
    <div className="contact-direct"><p style={{ margin: "0", fontSize: "calc(15*var(--u))", fontWeight: "600" }}>Prefer to reach out directly? Message us on</p><SocialLinks /></div>
    </div>
    <div className="booking" style={{ flex: "1 1 calc(420*var(--u))", minWidth: "0", alignSelf: "flex-start", background: "#FFFFFF", borderRadius: "calc(26*var(--u))", padding: "calc(28*var(--u))", display: "flex", flexDirection: "column", gap: "calc(14*var(--u))", boxShadow: "0 calc(24*var(--u)) calc(50*var(--u)) rgba(17,19,31,0.12)", boxSizing: "border-box" }}>
    <h3 className="disp" style={{ fontSize: "calc(26*var(--u))", fontWeight: "700" }}>Pick a time for your review.</h3>
    <iframe src={BOOKING_URL} title="Book a free pipeline review with FuelMails" loading="lazy" style={{ width: "100%", height: "calc(540*var(--u))", border: "0", borderRadius: "calc(16*var(--u))", background: "#FFFFFF" }}></iframe>
    </div>
    </div>
    </div>
    </section>

    <footer style={{ background: "#F3F7FA", color: "#11131F" }}>
    <div className="wrap" style={{ paddingTop: "calc(72*var(--u))", paddingBottom: "calc(32*var(--u))", display: "flex", flexDirection: "column", gap: "calc(56*var(--u))" }}>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "calc(48*var(--u))" }}>
    <div style={{ flex: "1 1 calc(320*var(--u))", minWidth: "0", maxWidth: "calc(420*var(--u))", display: "flex", flexDirection: "column", gap: "calc(18*var(--u))" }}>
    <a href="#top" className="disp" style={{ fontSize: "calc(24*var(--u))", fontWeight: "700", textDecoration: "none", display: "flex", alignItems: "center", gap: "calc(10*var(--u))" }}><img src="/images/logo.png" alt="" width={36} height={36} style={{ width: "calc(36*var(--u))", height: "calc(36*var(--u))", objectFit: "contain", flex: "none" }} />FuelMails</a>
    <p style={{ margin: "0", fontSize: "calc(15*var(--u))", lineHeight: "1.6", color: "#545866" }}>The growth marketing, growth hacking and business development team that owns your B2B pipeline, from lead generation and first touch to conversion.</p>
    <SocialLinks />
    <a href="#review" className="btn" style={{ alignSelf: "flex-start", background: accent, color: "#11131F" }}>Get your free pipeline review</a>
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "calc(48*var(--u)) calc(72*var(--u))" }}>
    <nav aria-label="Company" style={{ display: "flex", flexDirection: "column", gap: "calc(12*var(--u))", fontSize: "calc(15*var(--u))" }}><p className="eyebrow" style={{ fontSize: "calc(11*var(--u))", color: "#545866", marginBottom: "calc(4*var(--u))" }}>Company</p><a href="#pipeline" style={{ textDecoration: "none", color: "#11131F" }}>The Pipeline</a><a href="#process" style={{ textDecoration: "none", color: "#11131F" }}>How We Work</a><a href="#results" style={{ textDecoration: "none", color: "#11131F" }}>Results</a><a href="#faq" style={{ textDecoration: "none", color: "#11131F" }}>FAQ</a></nav>
    <nav aria-label="Services" style={{ display: "flex", flexDirection: "column", gap: "calc(12*var(--u))", fontSize: "calc(15*var(--u))" }}><p className="eyebrow" style={{ fontSize: "calc(11*var(--u))", color: "#545866", marginBottom: "calc(4*var(--u))" }}>Services</p><a href="#services" style={{ textDecoration: "none", color: "#11131F" }}>Growth Marketing</a><a href="#services" style={{ textDecoration: "none", color: "#11131F" }}>Growth Hacking</a><a href="#services" style={{ textDecoration: "none", color: "#11131F" }}>Business Development</a><a href="#revenue" style={{ textDecoration: "none", color: "#11131F" }}>Revenue and Reporting</a></nav>
    </div>
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "calc(12*var(--u))", borderTop: "1px solid #BCE6F5", paddingTop: "calc(24*var(--u))", fontSize: "calc(13*var(--u))", color: "#545866" }}>
    <span>© 2026 FuelMails</span>
    <span className="ser" style={{ fontSize: "calc(20*var(--u))", color: "#11131F" }}>Pipeline you can forecast.</span>
    </div>
    </div>
    </footer>

    </div>
  );
}
