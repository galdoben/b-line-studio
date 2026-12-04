import React, { useState, useEffect } from 'react';
import { MessageCircle, PhoneCall, ArrowUpRight, Sparkles, Cpu, Layers, Zap, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { COPY, PHONE_E164, PHONE_DISPLAY, EMAIL_ADDR } from './blineData';
import { LiveStatusBar, BeforeAfterLab } from './ShowcaseCompare';
import PortfolioShowcase from './PortfolioShowcase';

export default function App() {
  const [lang, setLang] = useState('it');
  const [nodeIdx, setNodeIdx] = useState(0);
  const [name, setName] = useState('');
  const [brief, setBrief] = useState('');
  const [spot, setSpot] = useState({ x: 500, y: 260 });
  const [activeSec, setActiveSec] = useState('studio');
  const t = COPY[lang] || COPY.it;
  useEffect(() => {
    const ids = ['studio', 'servizi', 'progetti', 'contatti'];
    const onScroll = () => {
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
    const num = '393925705204';
    const q = encodeURIComponent(text);
    const isMobile = typeof navigator !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    return isMobile
      ? 'whatsapp' + '://send?phone=' + num + '&text=' + q
      : 'https://' + 'wa.me/' + num + '?text=' + q;
  };
  const waHref = makeWa(t.prefill);

  const sendWa = (e) => {
    e.preventDefault();
    const msg = `${t.prefill}\n\nNome/Azienda: ${name || '-'}\nProgetto: ${brief || '-'}`;
    window.location.href = makeWa(msg);
  };

  return (
    <div onMouseMove={(e) => setSpot({ x: e.clientX, y: e.clientY })} className="min-h-screen bg-[#05070D] text-slate-100 bg-cyber-grid relative overflow-x-hidden">
      <div style={{ background: `radial-gradient(520px circle at ${spot.x}px ${spot.y}px, rgba(0,245,212,0.12), rgba(139,92,246,0.06) 45%, transparent 75%)` }} className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300" />

      <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#05070D]/85 border-b border-white/10 shadow-[0_12px_45px_rgba(0,0,0,0.75)]">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-5 py-3.5 sm:py-5 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#" className="group inline-flex items-center gap-2.5 sm:gap-5 select-none min-w-0">
            <div className="relative flex items-center justify-center">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#00F5D4]/30 via-[#00BBF9]/25 to-[#8B5CF6]/35 blur-xl opacity-85 group-hover:opacity-100 transition-opacity" />
              <svg width="88" height="88" viewBox="6 8 68 64" className="w-10 h-10 sm:w-[84px] sm:h-[84px] shrink-0 relative led-glow-aqua" fill="none">
                <defs>
                  <linearGradient id="spaceGrad" x1="8" y1="10" x2="72" y2="70" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#00F5D4" />
                    <stop offset="50%" stopColor="#00BBF9" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                {/* Orbita spaziale inclinata */}
                <ellipse cx="40" cy="40" rx="34" ry="15" transform="rotate(-24 40 40)" stroke="url(#spaceGrad)" strokeWidth="1.4" strokeOpacity="0.45" />
                <ellipse cx="40" cy="40" rx="34" ry="15" transform="rotate(-24 40 40)" stroke="#00F5D4" strokeWidth="2" className="led-flow-line-fast" />
                {/* Doppio tracciato aperto B fluente */}
                <path d="M24 16V64" stroke="url(#spaceGrad)" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M18 22V58" stroke="#00F5D4" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.55" />
                <path d="M24 18H44C52.5 18 57 22 57 28C57 33 53.5 36.5 48 38C55 39.5 59 43.5 59 49.5C59 56.5 53.5 61 44 61H24" stroke="url(#spaceGrad)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M24 18H44C52.5 18 57 22 57 28C57 33 53.5 36.5 48 38C55 39.5 59 43.5 59 49.5C59 56.5 53.5 61 44 61H24" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="led-flow-line-fast" />
                <path d="M24 38.5H47" stroke="#00F5D4" strokeWidth="2.4" strokeLinecap="round" />
                {/* Nodi orbitali */}
                <circle cx="71" cy="26" r="3" fill="#00F5D4" />
                <circle cx="9" cy="54" r="2.6" fill="#8B5CF6" />
                <circle cx="24" cy="18" r="2.8" fill="#00F5D4" />
                <circle cx="24" cy="61" r="2.8" fill="#8B5CF6" />
              </svg>
            </div>

            <div className="flex items-center gap-4">
              <div>
                <div className="text-2xl sm:text-4xl font-black tracking-[-0.03em] text-white flex items-center gap-1.5 sm:gap-2 leading-none">
                  <span>B</span>
                  <span className="bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] bg-clip-text text-transparent">LINE</span>
                </div>
                <div className="text-[9px] sm:text-xs font-extrabold tracking-[0.1em] sm:tracking-[0.24em] text-[#00F5D4] uppercase mt-1 sm:mt-2 whitespace-nowrap">
                  Benedetta Galdo
                </div>
              </div>
              <div className="hidden lg:block h-9 w-[1px] bg-gradient-to-b from-transparent via-white/25 to-transparent" />
              <div className="hidden lg:block text-[10px] font-bold tracking-[0.18em] text-slate-400 uppercase leading-relaxed">
                Full Stack Web<br />&amp; Systems Studio
              </div>
            </div>
          </a>

          <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0">
            <div className="flex items-center bg-white/5 border border-white/15 rounded-full p-1 text-xs font-black">
              {['it', 'en', 'es'].map((c) => (
                <button key={c} type="button" onClick={() => setLang(c)} className={'px-2 sm:px-3 py-1 sm:py-1.5 rounded-full uppercase cursor-pointer transition-all ' + (lang === c ? 'bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 shadow-[0_0_15px_rgba(0,245,212,0.5)]' : 'text-slate-400 hover:text-white')}>{c}</button>
              ))}
            </div>
            <a href={'tel:' + PHONE_E164} className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#8B5CF6]/60 bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/30 text-xs font-extrabold text-white transition-all">
              <PhoneCall className="w-4 h-4 text-[#00F5D4]" /><span>{t.call}</span>
            </a>
            <a href={waHref} className="inline-flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 text-xs font-black shadow-[0_0_25px_rgba(0,245,212,0.5)] hover:scale-[1.03] transition-transform">
              <MessageCircle className="w-4 h-4" /><span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
        <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#00F5D4]/60 to-transparent" />
        <nav aria-label="Navigazione rapida mobile" className="lg:hidden bg-[#05070D]/95 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-6xl mx-auto px-3.5 py-2 flex items-center justify-between gap-1.5">
            {navItems.map(({ id, href, label, Icon }) => {
              const isAct = activeSec === id;
              return (
                <a
                  key={id}
                  href={href}
                  onClick={() => setActiveSec(id)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-full text-[11px] font-extrabold transition-all ${
                    isAct
                      ? 'bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 shadow-[0_0_16px_rgba(0,245,212,0.4)]'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      </header>

      {/* MENU LATERALE FLUTTUANTE SOLO SU DESKTOP/PC */}
      <aside aria-label="Navigazione rapida desktop" className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5 p-2 rounded-3xl bg-[#080D1B]/90 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
        {navItems.map(({ id, href, label, Icon }) => {
          const isAct = activeSec === id;
          return (
            <a
              key={id}
              href={href}
              onClick={() => setActiveSec(id)}
              className={`group flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
                isAct
                  ? 'bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 shadow-[0_0_20px_rgba(0,245,212,0.45)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isAct ? 'text-slate-950' : 'text-[#00F5D4]'}`} />
              <span>{label}</span>
            </a>
          );
        })}
      </aside>
      <main className="relative z-10 max-w-6xl mx-auto px-5 pt-10 pb-20 space-y-16">
        <section id="studio" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <LiveStatusBar lang={lang} />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00F5D4]/30 bg-[#00F5D4]/10 text-[#00F5D4] text-[11px] font-black tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" /><span>{t.badge}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.06]">
              <span className="block text-white">{t.t1}</span>
              <span className="block bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] bg-clip-text text-transparent">{t.t2}</span>
              <span className="block text-white">{t.t3}</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl whitespace-pre-line">{t.sub}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href={waHref} className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] text-slate-950 font-black text-sm shadow-[0_0_30px_rgba(0,245,212,0.4)]">
                <MessageCircle className="w-4 h-4" /><span>{t.wa}</span><ArrowUpRight className="w-4 h-4" />
              </a>
              <a href={'tel:' + PHONE_E164} className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl border border-[#8B5CF6]/50 bg-[#0C1224]/90 text-white font-extrabold text-sm">
                <PhoneCall className="w-4 h-4 text-[#00F5D4]" /><span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-[#080D1B]/90 backdrop-blur-xl p-6 shadow-[0_0_50px_rgba(139,92,246,0.2)] space-y-5">
            <div>
              <div className="text-xs font-black uppercase tracking-widest text-[#00F5D4]">{t.flowTitle}</div>
              <p className="text-xs text-slate-400 mt-1">{t.flowSub}</p>
            </div>
            <svg viewBox="0 0 360 110" className="w-full h-24 overflow-visible">
              <path d="M 30 55 L 130 22 L 230 85 L 330 55" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2.5" />
              <path d="M 30 55 L 130 22 L 230 85 L 330 55" fill="none" stroke="#00F5D4" strokeWidth="3" className="led-flow-line-fast led-glow-aqua" />
              {[{ x: 30, y: 55 }, { x: 130, y: 22 }, { x: 230, y: 85 }, { x: 330, y: 55 }].map((pt, idx) => (
                <g key={idx} onClick={() => setNodeIdx(idx)} className="cursor-pointer">
                  <circle cx={pt.x} cy={pt.y} r={nodeIdx === idx ? 14 : 9} fill={nodeIdx === idx ? 'rgba(0,245,212,0.2)' : 'rgba(139,92,246,0.2)'} />
                  <circle cx={pt.x} cy={pt.y} r="5.5" fill={nodeIdx === idx ? '#00F5D4' : '#8B5CF6'} stroke="#05070D" strokeWidth="1.5" />
                </g>
              ))}
            </svg>
            <div className="grid grid-cols-2 gap-2">
              {t.nodes.map((n, idx) => (
                <button key={n.id} type="button" onClick={() => setNodeIdx(idx)} className={'text-left px-3 py-2 rounded-xl border text-[11px] font-extrabold cursor-pointer ' + (nodeIdx === idx ? 'border-[#00F5D4] bg-[#00F5D4]/15 text-white' : 'border-white/10 bg-white/[0.03] text-slate-400')}>{n.label}</button>
              ))}
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#110C24] border border-[#00BBF9]/30 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-black text-[#00F5D4] uppercase">
                <span>{activeNode.label}</span><span className="px-2 py-0.5 rounded-full bg-[#8B5CF6]/30 text-violet-200">{activeNode.metric}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{activeNode.desc}</p>
            </div>
          </div>
        </section>
        <BeforeAfterLab lang={lang} />

        <section id="servizi" className="scroll-mt-32 space-y-8">
          <div>
            <span className="text-[11px] font-black tracking-[0.2em] text-[#00F5D4] uppercase">{t.srvTag}</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">{t.srvTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.services.map((srv, idx) => {
              const Icon = [Sparkles, Layers, Cpu, Zap][idx % 4];
              return (
                <div key={srv.title} className="service-card-pro rounded-3xl p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#00F5D4]/25 to-[#8B5CF6]/25 border border-[#00F5D4]/40 shadow-[0_0_20px_rgba(0,245,212,0.2)] flex items-center justify-center"><Icon className="w-5 h-5 text-[#00F5D4]" /></div>
                      <span className="text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[#00BBF9]">{srv.tag}</span>
                    </div>
                    <h3 className="text-lg font-black text-white">{srv.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{srv.desc}</p>
                  </div>
                  <a
                    href="#contatti"
                    onClick={() => setBrief(`Richiesta informazioni per: ${srv.title}`)}
                    className="relative z-10 inline-flex items-center justify-between pt-3 border-t border-white/10 text-xs font-extrabold text-[#00F5D4] hover:text-white transition-colors"
                  >
                    <span>Richiedi questo servizio</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>
        <PortfolioShowcase lang={lang} />

        <section id="contatti" className="scroll-mt-32 rounded-3xl border border-[#00F5D4]/35 bg-gradient-to-br from-[#091122] via-[#0B0D1D] to-[#130A26] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[11px] font-black tracking-[0.2em] text-[#00F5D4] uppercase">{t.contactTag}</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">{t.contactTitle}</h2>
            <p className="text-sm text-slate-300">{t.contactSub}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={waHref} className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#00F5D4] text-slate-950 font-black text-xs"><MessageCircle className="w-4 h-4" /><span>{t.wa}</span></a>
              <a href={'tel:' + PHONE_E164} className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-white/20 bg-white/5 text-white font-extrabold text-xs"><PhoneCall className="w-4 h-4 text-[#00BBF9]" /><span>{PHONE_DISPLAY}</span></a>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#00F5D4]" /> {EMAIL_ADDR}</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#8B5CF6]" /> Pescara (PE)</span>
            </div>
          </div>
          <form onSubmit={sendWa} className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#05070D]/80 p-5 space-y-3.5">
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.fName} className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white outline-none" />
            <textarea rows="3" required value={brief} onChange={(e) => setBrief(e.target.value)} placeholder={t.fMsg} className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white outline-none" />
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] hover:opacity-95 text-slate-950 font-black text-sm shadow-[0_10px_28px_rgba(0,245,212,0.28)] cursor-pointer transition-all"><MessageCircle className="w-4 h-4 shrink-0" /><span>{t.fSend}</span></button>
          </form>
        </section>
      </main>
      <footer className="relative z-10 border-t border-white/10 bg-[#04060B] py-12 px-5 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10 text-center md:text-left">
            <div>
              <div className="text-base font-black tracking-wider text-white">B LINE <span className="text-[#00F5D4]">• Full Stack Studio</span></div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-sm mx-auto md:mx-0">
                Benedetta Galdo — Sviluppo Full Stack, Web App, Software Gestionali su misura e Automazioni ad alte prestazioni.
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#00F5D4] mb-2">Contatti &amp; Operatività</div>
              <div className="text-slate-300">Spoltore • Pescara (PE) • Abruzzo &amp; Remoto</div>
              <div><a href={'mailto:' + EMAIL_ADDR} className="text-slate-200 hover:text-[#00F5D4] font-semibold">{EMAIL_ADDR}</a></div>
              <div><a href={'tel:' + PHONE_E164} className="text-white hover:text-[#00F5D4] font-bold">Tel / WhatsApp: {PHONE_DISPLAY}</a></div>
            </div>
            <div className="flex flex-col items-center md:items-end justify-between gap-3">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#8B5CF6]">Connessione Diretta</div>
              <a href={waHref} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#00F5D4]/60 text-xs font-extrabold text-white transition-all">
                <MessageCircle className="w-4 h-4 text-[#00F5D4]" />
                <span>Avvia Chat su WhatsApp</span>
              </a>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 text-center">
            <span>© {new Date().getFullYear()} B Line Studio — Benedetta Galdo</span>
            <span>{t.footer}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
