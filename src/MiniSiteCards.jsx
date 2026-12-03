import React, { useState } from 'react';
import { Heart, Bookmark, KeyRound, Wifi, Compass, Check } from 'lucide-react';

const BEANS = [
  { id: 'eth', name: 'Etiopia Yirgacheffe', origin: '2.000m • Lavato', aroma: 92, body: 68, acidity: 88, color: '#F59E0B' },
  { id: 'col', name: 'Colombia Huila', origin: '1.850m • Honey', aroma: 84, body: 82, acidity: 72, color: '#D97706' },
  { id: 'bra', name: 'Brasile Santos', origin: '1.200m • Naturale', aroma: 76, body: 95, acidity: 48, color: '#B45309' }
];

export function CoffeeMiniSite() {
  const [idx, setIdx] = useState(0);
  const [likes, setLikes] = useState({ eth: true });
  const [favs, setFavs] = useState({ col: true });
  const b = BEANS[idx];

  return (
    <div className="rounded-2xl bg-[#070B16] border border-white/10 overflow-hidden">
      <div className="px-3.5 py-2 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400/80" /><span className="w-2 h-2 rounded-full bg-amber-400/80" /><span className="w-2 h-2 rounded-full bg-emerald-400/80" /></div>
        <span className="text-[10px] font-bold text-slate-400">originbeans.app</span>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setLikes((p) => ({ ...p, [b.id]: !p[b.id] }))} className={`p-1 rounded-lg cursor-pointer transition-all ${likes[b.id] ? 'text-rose-400 bg-rose-500/15' : 'text-slate-400'}`}><Heart className="w-3.5 h-3.5 fill-current" /></button>
          <button type="button" onClick={() => setFavs((p) => ({ ...p, [b.id]: !p[b.id] }))} className={`p-1 rounded-lg cursor-pointer transition-all ${favs[b.id] ? 'text-[#00F5D4] bg-[#00F5D4]/15' : 'text-slate-400'}`}><Bookmark className="w-3.5 h-3.5 fill-current" /></button>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex gap-1.5">
          {BEANS.map((item, i) => (
            <button key={item.id} type="button" onClick={() => setIdx(i)} className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-black cursor-pointer transition-all ${idx === i ? 'bg-amber-400 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>{item.name.split(' ')[0]}</button>
          ))}
        </div>
        <div className="grid grid-cols-12 gap-3 items-center">
          <div className="col-span-4 flex flex-col items-center justify-center rounded-xl bg-amber-500/10 border border-amber-400/20 p-2.5">
            <svg viewBox="0 0 64 64" className="w-11 h-11 transition-transform duration-300" style={{ transform: `rotate(${idx * 18 - 12}deg)` }}>
              <ellipse cx="32" cy="32" rx="18" ry="25" fill={b.color} />
              <path d="M32 9 C27 22, 37 42, 32 55" stroke="#1E1107" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
            <span className="text-[9px] font-extrabold text-amber-200 mt-1 text-center">{b.origin}</span>
          </div>
          <div className="col-span-8 space-y-2">
            <div className="text-xs font-black text-white">{b.name}</div>
            {[['Aroma', b.aroma], ['Corpo', b.body], ['Acidità', b.acidity]].map(([lbl, val]) => (
              <div key={lbl} className="space-y-0.5">
                <div className="flex justify-between text-[10px] text-slate-300"><span>{lbl}</span><span className="font-bold text-amber-300">{val}%</span></div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500" style={{ width: `${val}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const STAY_TABS = [
  { id: 'checkin', label: 'Check-in', icon: KeyRound, title: 'Accesso Smart & Self Check-in', desc: 'Codice tastierino generato in automatico + documenti verificati prima dell’arrivo.' },
  { id: 'wifi', label: 'Guida Casa', icon: Wifi, title: 'Wi-Fi 1-Tap & Regole Struttura', desc: 'Connessione immediata, manuali climatizzazione e contatti host sempre attivi.' },
  { id: 'local', label: 'Esperienze', icon: Compass, title: 'Mappa Consigli Host & Extra', desc: 'Ristoranti selezionati, transfer aeroporto e late check-out prenotabili.' }
];

export function StayMiniSite() {
  const [tab, setTab] = useState(0);
  const cur = STAY_TABS[tab];
  const Icon = cur.icon;
  return (
    <div className="rounded-2xl bg-[#070B16] border border-white/10 overflow-hidden">
      <div className="px-3.5 py-2 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400/80" /><span className="w-2 h-2 rounded-full bg-amber-400/80" /><span className="w-2 h-2 rounded-full bg-emerald-400/80" /></div>
        <span className="text-[10px] font-bold text-slate-400">staysync.guest</span>
        <span className="text-[9px] font-black text-rose-300 bg-rose-500/15 px-2 py-0.5 rounded-full">Host Suite</span>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex gap-1.5">
          {STAY_TABS.map((t, i) => (
            <button key={t.id} type="button" onClick={() => setTab(i)} className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-black cursor-pointer transition-all ${tab === i ? 'bg-rose-500 text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>{t.label}</button>
          ))}
        </div>
        <div className="rounded-xl bg-gradient-to-br from-rose-500/10 to-violet-500/10 border border-rose-400/25 p-3.5 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center shrink-0"><Icon className="w-4 h-4" /></div>
          <div>
            <div className="text-xs font-black text-white">{cur.title}</div>
            <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">{cur.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const POCKETS = [
  { id: 'top', name: 'Tasca Superiore', items: ['Passaporto & Boarding Pass', 'Cuffie ANC & Occhiali'] },
  { id: 'main', name: 'Scomparto Principale', items: ['3x Outfit piegati a moduli', 'Beauty case 100ml + Scarpe'] },
  { id: 'front', name: 'Tasca Frontale Tech', items: ['MacBook 14" + Caricatore', 'Powerbank & Cavi USB-C'] }
];

export function Pack3DMiniSite() {
  const [pocket, setPocket] = useState(1);
  const cur = POCKETS[pocket];
  return (
    <div className="rounded-2xl bg-[#070B16] border border-white/10 overflow-hidden">
      <div className="px-3.5 py-2 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400/80" /><span className="w-2 h-2 rounded-full bg-amber-400/80" /><span className="w-2 h-2 rounded-full bg-emerald-400/80" /></div>
        <span className="text-[10px] font-bold text-slate-400">pack3d.travel</span>
        <span className="text-[9px] font-black text-sky-300 bg-sky-500/15 px-2 py-0.5 rounded-full">Tocca tasca</span>
      </div>
      <div className="p-4 grid grid-cols-12 gap-3 items-center">
        <div className="col-span-5 flex justify-center">
          <svg viewBox="0 0 110 130" className="w-24 h-28 overflow-visible">
            <rect x="22" y="16" width="66" height="102" rx="18" fill="#111C38" stroke="#38BDF8" strokeWidth="2" />
            {/* Tasca Superiore cliccabile */}
            <rect x="30" y="22" width="50" height="22" rx="8" onClick={() => setPocket(0)} className="cursor-pointer transition-all" fill={pocket === 0 ? '#00F5D4' : '#1E293B'} fillOpacity={pocket === 0 ? 0.35 : 0.9} stroke={pocket === 0 ? '#00F5D4' : '#64748B'} strokeWidth="1.8" />
            {/* Scomparto Principale cliccabile */}
            <rect x="28" y="48" width="54" height="32" rx="8" onClick={() => setPocket(1)} className="cursor-pointer transition-all" fill={pocket === 1 ? '#00BBF9' : '#1E293B'} fillOpacity={pocket === 1 ? 0.35 : 0.9} stroke={pocket === 1 ? '#00BBF9' : '#64748B'} strokeWidth="1.8" />
            {/* Tasca Frontale Tech cliccabile */}
            <rect x="32" y="84" width="46" height="26" rx="8" onClick={() => setPocket(2)} className="cursor-pointer transition-all" fill={pocket === 2 ? '#8B5CF6' : '#1E293B'} fillOpacity={pocket === 2 ? 0.45 : 0.9} stroke={pocket === 2 ? '#A78BFA' : '#64748B'} strokeWidth="1.8" />
          </svg>
        </div>
        <div className="col-span-7 space-y-2">
          <div className="text-[10px] font-black uppercase tracking-wider text-[#00F5D4]">{cur.name}</div>
          <ul className="space-y-1.5">
            {cur.items.map((it, i) => (
              <li key={i} className="text-[11px] text-slate-200 flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#00F5D4] shrink-0" /><span>{it}</span></li>
            ))}
          </ul>
          <div className="flex gap-1 pt-1">
            {POCKETS.map((p, i) => (
              <button key={p.id} type="button" onClick={() => setPocket(i)} className={`px-2 py-1 rounded text-[9px] font-extrabold cursor-pointer ${pocket === i ? 'bg-[#00BBF9] text-slate-950' : 'bg-white/5 text-slate-400'}`}>0{i + 1}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
