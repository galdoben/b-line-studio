import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, PhoneCall, ArrowUpRight, Sparkles, Cpu, Layers, Mail, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { COPY, PHONE_E164, PHONE_DISPLAY, EMAIL_ADDR } from './blineData';
import { LiveStatusBar, BeforeAfterLab } from './ShowcaseCompare';
import PortfolioShowcase from './PortfolioShowcase';
import BLineCore3D from './components/BLineCore3D';

gsap.registerPlugin(ScrollTrigger);

const PROJ_TYPES = [
  { id: 'site', label: 'Sito Web Su Misura', time: '7–14 giorni' },
  { id: 'app', label: 'Web App / Gestionale', time: '2–4 settimane' },
  { id: 'auto', label: 'Automazione & WhatsApp', time: '3–7 giorni' },
  { id: 'restyling', label: 'Restyling UI & Speed', time: '5–10 giorni' }
];

export default function App() {
  const [lang, setLang] = useState('it');
  const [nodeIdx, setNodeIdx] = useState(0);
  const [projType, setProjType] = useState(PROJ_TYPES[0]);
  const [priority, setPriority] = useState('Standard');
  const [name, setName] = useState('');
  const [brief, setBrief] = useState('');
  const [spot, setSpot] = useState({ x: 500, y: 260 });
  const [activeSec, setActiveSec] = useState('studio');
  const [scrollPct, setScrollPct] = useState(0);
  const pageRef = useRef(null);
  const t = COPY[lang] || COPY.it;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.bl-reveal').forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 26, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity',
            scrollTrigger: { trigger: sec, start: 'top 84%', once: true }
          }
        );
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ids = ['studio', 'servizi', 'progetti', 'contatti'];
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0);
      const y = window.scrollY + 220;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= y) {
          setActiveSec(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'studio', href: '#studio', label: lang === 'en' ? 'Studio' : lang === 'es' ? 'Estudio' : 'Studio', Icon: Sparkles },
    { id: 'servizi', href: '#servizi', label: lang === 'en' ? 'Services' : lang === 'es' ? 'Servicios' : 'Servizi', Icon: Layers },
    { id: 'progetti', href: '#progetti', label: lang === 'en' ? 'Projects' : lang === 'es' ? 'Proyectos' : 'Progetti', Icon: Cpu },
    { id: 'contatti', href: '#contatti', label: lang === 'en' ? 'Contact' : lang === 'es' ? 'Contacto' : 'Contatti', Icon: MessageCircle }
  ];

  const activeNode = t.nodes[nodeIdx] || t.nodes[0];
  const makeWa = (text) => {
    const sl = String.fromCharCode(47);
    const num = '393520447043';
    return `https:${sl}${sl}wa.me${sl}${num}?text=${encodeURIComponent(text)}`;
  };
  const waHref = makeWa(t.prefill);

  const sendWa = (e) => {
    e.preventDefault();
    const msg = [
      t.prefill,
      `• Tipologia: ${projType.label} (${projType.time})`,
      `• Priorità: ${priority}`,
      `• Nome/Azienda: ${name || '-'}`,
      `• Dettagli: ${brief || '-'}`
    ].join('\n');
    window.open(makeWa(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div ref={pageRef} onMouseMove={(e) => setSpot({ x: e.clientX, y: e.clientY })} className="min-h-screen bg-[#05070D] text-slate-100 bg-cyber-grid relative overflow-x-clip">
      <div style={{ background: `radial-gradient(520px circle at ${spot.x}px ${spot.y}px, rgba(0,245,212,0.12), rgba(139,92,246,0.06) 45%, transparent 75%)` }} className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300" />

      <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#05070D]/80 border-b border-white/10 shadow-[0_12px_45px_rgba(0,0,0,0.75)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-6">
          <a href="#" className="group inline-flex items-center gap-3.5 sm:gap-4 select-none min-w-0">
            <div className="relative flex items-center justify-center">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#00F5D4]/30 via-[#00BBF9]/25 to-[#8B5CF6]/35 blur-xl opacity-85 group-hover:opacity-100 transition-opacity" />
              <svg width="74" height="74" viewBox="6 8 68 64" className="w-12 h-12 sm:w-[72px] sm:h-[72px] shrink-0 relative led-glow-aqua transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105" fill="none">
                <defs>
                  <linearGradient id="spaceGrad" x1="8" y1="10" x2="72" y2="70" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#00F5D4" />
                    <stop offset="50%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <ellipse cx="40" cy="40" rx="34" ry="15" transform="rotate(-24 40 40)" stroke="url(#spaceGrad)" strokeWidth="1.6" strokeOpacity="0.55" />
                <ellipse cx="40" cy="40" rx="34" ry="15" transform="rotate(-24 40 40)" stroke="#00F5D4" strokeWidth="2.4" className="led-flow-line-fast" />
                <path d="M24 16V64" stroke="url(#spaceGrad)" strokeWidth="4.6" strokeLinecap="round" />
                <path d="M24 16V64" stroke="#F8FAFC" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.85" />
                <path d="M24 18H44C52.5 18 57 22 57 28C57 33 53.5 36.5 48 38C55 39.5 59 43.5 59 49.5C59 56.5 53.5 61 44 61H24" stroke="url(#spaceGrad)" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M24 18H44C52.5 18 57 22 57 28C57 33 53.5 36.5 48 38C55 39.5 59 43.5 59 49.5C59 56.5 53.5 61 44 61H24" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.85" />
                <path d="M24 38.5H47" stroke="#00F5D4" strokeWidth="3" strokeLinecap="round" />
                <circle cx="71" cy="26" r="3.2" fill="#00F5D4" />
                <circle cx="9" cy="54" r="2.8" fill="#8B5CF6" />
              </svg>
            </div>
            <div>
              <div className="text-2xl sm:text-[32px] font-black tracking-[-0.03em] text-white flex items-center gap-1.5 leading-none">
                <span>B</span>
                <span className="bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] bg-clip-text text-transparent">LINE</span>
              </div>
              <div className="text-[9px] sm:text-[11px] font-extrabold tracking-[0.14em] sm:tracking-[0.18em] text-[#00F5D4] uppercase mt-1.5 whitespace-nowrap">
                Benedetta Galdo<span className="hidden sm:block text-[9px] tracking-[0.22em] text-slate-400 mt-0.5">Full Stack Studio</span>
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map(({ id, href, label }) => (
              <a
                key={id}
                href={href}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-[13px] font-extrabold tracking-wide transition-all duration-200 hover:-translate-y-0.5 after:content-[''] after:absolute after:left-4 after:right-4 after:bottom-1 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#00F5D4] after:to-[#8B5CF6] after:transition-transform after:duration-300 ${
                  activeSec === id
                    ? 'text-white bg-white/[0.08] after:scale-x-100'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.06] after:scale-x-0 hover:after:scale-x-100 after:origin-left'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 rounded-full p-1 text-xs font-black transition-all">
              {['it', 'en', 'es'].map((c) => (
                <button key={c} type="button" onClick={() => setLang(c)} className={'px-2.5 py-1 rounded-full uppercase cursor-pointer transition-all ' + (lang === c ? 'bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 shadow-[0_0_15px_rgba(0,245,212,0.5)]' : 'text-slate-400 hover:text-white')}>{c}</button>
              ))}
            </div>
            <a href={'tel:' + PHONE_E164} className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/10 hover:border-[#00F5D4]/50 hover:-translate-y-0.5 active:scale-95 text-xs font-bold text-slate-200 hover:text-white transition-all">
              <PhoneCall className="w-3.5 h-3.5 text-[#00F5D4]" /><span>{PHONE_DISPLAY}</span>
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 text-xs font-black shadow-[0_0_25px_rgba(0,245,212,0.45)] hover:scale-[1.03] active:scale-95 transition-all">
              <MessageCircle className="w-4 h-4" /><span>WhatsApp</span>
            </a>
          </div>
        </div>
        <div className="h-[3px] w-full bg-white/10 overflow-hidden"><div style={{ width: `${scrollPct}%` }} className="h-full bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] shadow-[0_0_12px_#00F5D4] transition-all duration-150" /></div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-24">
        <section id="studio" className="scroll-mt-32 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <LiveStatusBar lang={lang} />
              <p className="text-xs sm:text-sm font-bold italic text-[#00F5D4]/90">{t.badge}</p>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.05]">
                {t.t1} <span className="bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] bg-clip-text text-transparent">{t.t2}</span> {t.t3}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line max-w-2xl">{t.sub}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 font-black text-sm shadow-[0_0_30px_rgba(0,245,212,0.4)] hover:scale-[1.02] transition-transform">
                  <MessageCircle className="w-4 h-4" /><span>{t.wa}</span><ArrowUpRight className="w-4 h-4" />
                </a>
                <a href="#progetti" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/15 hover:border-[#00F5D4]/60 hover:-translate-y-0.5 active:scale-95 text-white font-extrabold text-sm transition-all">
                  <span>Esplora Progetti &amp; 3D</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <BLineCore3D />
            </div>
          </div>

          <div className="rounded-3xl bg-[#080D1B]/90 border border-white/15 p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-black text-white">{t.flowTitle}</h2>
              <span className="text-xs text-slate-400">{t.flowSub}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {t.nodes.map((n, idx) => (
                <button key={n.id} type="button" onClick={() => setNodeIdx(idx)} className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${nodeIdx === idx ? 'bg-gradient-to-br from-[#00F5D4]/15 to-[#8B5CF6]/15 border-[#00F5D4] shadow-[0_0_25px_rgba(0,245,212,0.18)]' : 'bg-white/[0.03] border-white/10 hover:border-[#00F5D4]/55 hover:bg-white/[0.07] hover:-translate-y-0.5 active:scale-95'}`}>
                  <div className="text-[10px] font-black text-[#00F5D4] uppercase">{n.metric}</div>
                  <div className="text-sm font-extrabold text-white mt-1">{n.label}</div>
                </button>
              ))}
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-sm text-slate-200 leading-relaxed">
              <span className="font-black text-[#00F5D4] mr-2">{activeNode.label}:</span>{activeNode.desc}
            </div>
          </div>
        </section>

        <div className="bl-reveal"><BeforeAfterLab lang={lang} /></div>

        <section id="servizi" className="bl-reveal scroll-mt-32 space-y-7">
          <div>
            <span className="text-[11px] font-black tracking-[0.2em] text-[#00F5D4] uppercase">{t.srvTag}</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">{t.srvTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.services.map((s, idx) => (
              <div key={idx} className="service-card-pro rounded-3xl p-6 sm:p-7 space-y-3">
                <span className="inline-block text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-[#00F5D4]/15 text-[#00F5D4] border border-[#00F5D4]/30">{s.tag}</span>
                <h3 className="text-xl font-black text-white">{s.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="bl-reveal"><PortfolioShowcase lang={lang} /></div>

        <section id="contatti" className="bl-reveal scroll-mt-32 rounded-3xl bg-gradient-to-br from-[#0A1022] via-[#070B16] to-[#130A26] border border-[#00F5D4]/30 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[11px] font-black tracking-[0.2em] text-[#00F5D4] uppercase">{t.contactTag}</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{t.contactTitle}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{t.contactSub}</p>
            <div className="space-y-2.5 pt-2 text-xs text-slate-300 font-semibold">
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#00F5D4]" /><span>Spoltore • Pescara, Abruzzo</span></div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#00F5D4]" /><span>{EMAIL_ADDR}</span></div>
              <div className="flex items-center gap-2"><PhoneCall className="w-4 h-4 text-[#00F5D4]" /><span>{PHONE_DISPLAY}</span></div>
            </div>
          </div>

          <form onSubmit={sendWa} className="lg:col-span-7 space-y-4">
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#00F5D4] mb-2">1. Configura il tipo di progetto</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PROJ_TYPES.map((pt) => (
                  <button key={pt.id} type="button" onClick={() => setProjType(pt)} className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${projType.id === pt.id ? 'bg-[#00F5D4]/15 border-[#00F5D4] text-white' : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-[#00F5D4]/55 hover:bg-white/[0.07] hover:-translate-y-0.5 active:scale-95'}`}>
                    <div className="text-xs font-black">{pt.label}</div>
                    <div className="text-[10px] text-[#00F5D4] font-bold flex items-center gap-1 mt-0.5"><Clock className="w-3 h-3" /> Stima: {pt.time}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5">
              <span className="text-xs font-bold text-slate-300">Priorità consegna:</span>
              <div className="flex gap-1.5 text-xs font-black">
                {['Standard', 'Prioritaria'].map((pr) => (
                  <button key={pr} type="button" onClick={() => setPriority(pr)} className={`px-3 py-1 rounded-full cursor-pointer transition-all ${priority === pr ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'}`}>{pr}</button>
                ))}
              </div>
            </div>

            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.fName} className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00F5D4]" />
            <textarea rows={3} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder={t.fMsg} className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00F5D4]" />

            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 font-black text-sm shadow-[0_0_30px_rgba(0,245,212,0.4)] hover:scale-[1.01] transition-transform cursor-pointer">
              <CheckCircle2 className="w-4 h-4" /><span>Invia Brief Configurato su WhatsApp</span>
            </button>
          </form>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#04060B] py-12 px-5 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10 text-center md:text-left">
            <div>
              <div className="text-base font-black tracking-wider text-white">
                B LINE <span className="text-[#00F5D4]">• Full Stack Studio</span>
              </div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-sm mx-auto md:mx-0">
                Benedetta Galdo — Sviluppo Full Stack, Web App, Software Gestionali su misura e Automazioni ad alte prestazioni.
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#00F5D4] mb-2">
                Contatti &amp; Operatività
              </div>
              <div className="text-slate-300">Spoltore • Pescara (PE) • Abruzzo &amp; Remoto</div>
              <div>
                <a href={'mailto:' + EMAIL_ADDR} className="text-slate-200 hover:text-[#00F5D4] font-semibold">
                  {EMAIL_ADDR}
                </a>
              </div>
              <div>
                <a href={'tel:' + PHONE_E164} className="text-white hover:text-[#00F5D4] font-bold">
                  Tel / WhatsApp: {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-end justify-between gap-3">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#8B5CF6]">
                Connessione Diretta
              </div>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#00F5D4]/60 text-xs font-extrabold text-white transition-all">
                <MessageCircle className="w-4 h-4 text-[#00F5D4]" />
                <span>{t.wa}</span>
              </a>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>© {new Date().getFullYear()} B Line Studio — Benedetta Galdo</span>
            <span>{t.footer}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
