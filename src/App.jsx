import React, { useState } from 'react';
import { MessageCircle, PhoneCall, ArrowUpRight, Sparkles, Cpu, Layers, Zap, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { COPY, PHONE_E164, PHONE_DISPLAY, EMAIL_ADDR } from './blineData';
import { LiveStatusBar, BeforeAfterLab } from './WowWidgets';

export default function App() {
  const [lang, setLang] = useState('it');
  const [nodeIdx, setNodeIdx] = useState(0);
  const [name, setName] = useState('');
  const [brief, setBrief] = useState('');
  const [spot, setSpot] = useState({ x: 500, y: 260 });
  const t = COPY[lang] || COPY.it;
  const activeNode = t.nodes[nodeIdx] || t.nodes[0];
  const makeWa = (text) => { const p = new URLSearchParams({ phone: '393925705204', text }); return 'https://whatsapp.com' + String.fromCharCode(63) + p.toString(); };
  const waHref = makeWa(t.prefill);

  const sendWa = (e) => {
    e.preventDefault();
    const msg = `${t.prefill}\n\nNome/Azienda: ${name || '-'}\nProgetto: ${brief || '-'}`;
    window.open(makeWa(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div onMouseMove={(e) => setSpot({ x: e.clientX, y: e.clientY })} className="min-h-screen bg-[#05070D] text-slate-100 bg-cyber-grid relative overflow-x-hidden">
      <div style={{ background: `radial-gradient(520px circle at ${spot.x}px ${spot.y}px, rgba(0,245,212,0.12), rgba(139,92,246,0.06) 45%, transparent 75%)` }} className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300" />
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 w-[480px] h-[480px] rounded-full bg-[#8B5CF6]/20 blur-[130px]" />
        <div className="absolute top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-[#00F5D4]/15 blur-[130px]" />
      </div>
      <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#05070D]/85 border-b border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.65)]">
        <div className="max-w-6xl mx-auto px-5 py-4 sm:py-5 flex items-center justify-between gap-4">
          <a href="#" className="group inline-flex items-center gap-3.5 sm:gap-4 select-none">
            <div className="relative">
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-[#00F5D4]/40 via-[#00BBF9]/30 to-[#8B5CF6]/45 blur-md opacity-80 group-hover:opacity-100 transition-opacity" />
              <svg width="54" height="54" viewBox="0 0 60 60" fill="none" className="relative led-glow-aqua">
                <defs>
                  <linearGradient id="blineGrad" x1="6" y1="6" x2="54" y2="54" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#00F5D4" />
                    <stop offset="50%" stopColor="#00BBF9" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <polygon points="30,3 53,16 53,44 30,57 7,44 7,16" fill="#060A15" stroke="url(#blineGrad)" strokeWidth="2.2" />
                <polygon points="30,8 48,18.5 48,41.5 30,52 12,41.5 12,18.5" fill="none" stroke="rgba(0,245,212,0.22)" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M21 17H33.5C37.5 17 40 19.2 40 22.4C40 25 38.2 26.9 35.6 27.6C38.9 28.3 41 30.6 41 33.8C41 37.8 37.8 40.5 33 40.5H21V17Z" stroke="url(#blineGrad)" strokeWidth="3" strokeLinejoin="round" />
                <path d="M21 17H33.5C37.5 17 40 19.2 40 22.4C40 25 38.2 26.9 35.6 27.6C38.9 28.3 41 30.6 41 33.8C41 37.8 37.8 40.5 33 40.5H21V17Z" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" className="led-flow-line-fast" />
                <line x1="21" y1="28" x2="36" y2="28" stroke="#00F5D4" strokeWidth="2.4" />
                <circle cx="21" cy="17" r="2.8" fill="#00F5D4" />
                <circle cx="21" cy="28" r="2.8" fill="#00BBF9" />
                <circle cx="21" cy="40.5" r="2.8" fill="#8B5CF6" />
                <circle cx="40" cy="22.4" r="2.4" fill="#00F5D4" />
                <circle cx="41" cy="33.8" r="2.6" fill="#8B5CF6" />
              </svg>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2 leading-none">
                <span>B</span>
                <span className="bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] bg-clip-text text-transparent">LINE</span>
                <span className="hidden sm:inline-block text-[9px] font-black tracking-[0.2em] px-2 py-0.5 rounded-md bg-[#00F5D4]/15 border border-[#00F5D4]/40 text-[#00F5D4] uppercase align-middle">
                  STUDIO
                </span>
              </div>
              <div className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.24em] text-slate-300 uppercase mt-1.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4]" />
                <span>Benedetta Galdo</span>
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <div className="flex items-center bg-white/5 border border-white/15 rounded-full p-1 text-xs font-black">
              {['it', 'en', 'es'].map((c) => (
                <button key={c} type="button" onClick={() => setLang(c)} className={'px-3 py-1.5 rounded-full uppercase cursor-pointer transition-all ' + (lang === c ? 'bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 shadow-[0_0_15px_rgba(0,245,212,0.5)]' : 'text-slate-400 hover:text-white')}>{c}</button>
              ))}
            </div>
            <a href={'tel:' + PHONE_E164} className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#8B5CF6]/60 bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/30 text-xs font-extrabold text-white transition-all">
              <PhoneCall className="w-4 h-4 text-[#00F5D4]" /><span>{t.call}</span>
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 text-xs font-black shadow-[0_0_25px_rgba(0,245,212,0.5)] hover:scale-[1.03] transition-transform">
              <MessageCircle className="w-4 h-4" /><span>WhatsApp</span>
            </a>
          </div>
        </div>
        <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#00F5D4]/60 to-transparent" />
      </header>
      <main className="relative z-10 max-w-6xl mx-auto px-5 pt-14 pb-24 space-y-24">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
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
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">{t.sub}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] text-slate-950 font-black text-sm shadow-[0_0_30px_rgba(0,245,212,0.4)]">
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

        <section className="space-y-8">
          <div>
            <span className="text-[11px] font-black tracking-[0.2em] text-[#00F5D4] uppercase">{t.srvTag}</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">{t.srvTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.services.map((srv, idx) => {
              const Icon = [Sparkles, Layers, Cpu, Zap][idx % 4];
              return (
                <div key={srv.title} className="led-card-glow rounded-3xl border border-white/10 hover:border-[#00F5D4]/70 hover:-translate-y-1 transition-all duration-300 bg-[#080D1B]/90 p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#00F5D4]/20 to-[#8B5CF6]/20 border border-[#00F5D4]/30 flex items-center justify-center"><Icon className="w-5 h-5 text-[#00F5D4]" /></div>
                    <span className="text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#00BBF9]">{srv.tag}</span>
                  </div>
                  <h3 className="text-lg font-black text-white">{srv.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{srv.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
        <section className="rounded-3xl border border-[#00F5D4]/35 bg-gradient-to-br from-[#091122] via-[#0B0D1D] to-[#130A26] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[11px] font-black tracking-[0.2em] text-[#00F5D4] uppercase">{t.contactTag}</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">{t.contactTitle}</h2>
            <p className="text-sm text-slate-300">{t.contactSub}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#00F5D4] text-slate-950 font-black text-xs"><MessageCircle className="w-4 h-4" /><span>{t.wa}</span></a>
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
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#00F5D4] via-[#00BBF9] to-[#8B5CF6] text-slate-950 font-black text-sm cursor-pointer"><CheckCircle2 className="w-4 h-4" /><span>{t.fSend}</span></button>
          </form>
        </section>
      </main>
      <footer className="relative z-10 border-t border-white/10 bg-[#04060B] py-8 px-5 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-bold text-slate-300"><span className="text-white font-black">B Line</span> — Benedetta Galdo • {t.footer}</div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={'mailto:' + EMAIL_ADDR} className="hover:text-[#00F5D4]">{EMAIL_ADDR}</a>
            <a href={'tel:' + PHONE_E164} className="hover:text-[#00F5D4]">{PHONE_DISPLAY}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
