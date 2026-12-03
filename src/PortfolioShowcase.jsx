import React, { useState } from 'react';
import { ArrowUpRight, Lock, Heart, Bookmark, Backpack, Coffee, Car, ShieldCheck } from 'lucide-react';

const BEANS = [
  { id: 'eth', name: 'Etiopia Yirgacheffe', note: 'Floreale • Agrumi • 2.000m', roast: 'Light Roast' },
  { id: 'col', name: 'Colombia Huila', note: 'Caramello • Nocciola • 1.850m', roast: 'Medium Roast' },
  { id: 'bra', name: 'Brasile Santos', note: 'Cioccolato • Corpo pieno • 1.200m', roast: 'Medium-Dark' }
];

const PACK_POCKETS = [
  { id: 'main', label: 'Scomparto Principale', items: ['3x T-Shirt merino arrotolate', '1x Giacca antipioggia compatta', 'Beauty case liquidi 100ml'] },
  { id: 'tech', label: 'Tasca Tech & Cavi', items: ['MacBook Pro 14"', 'Powerbank 20.000 mAh', 'Adattatore universale USB-C'] },
  { id: 'docs', label: 'Tasca Documenti', items: ['Passaporto & Carta d’imbarco', 'Assicurazione viaggio', 'Chiavi & AirTag'] }
];

export default function PortfolioShowcase({ lang = 'it' }) {
  const [selectedBean, setSelectedBean] = useState(0);
  const [likedBeans, setLikedBeans] = useState({ eth: true });
  const [savedBeans, setSavedBeans] = useState({ col: true });
  const [activePocket, setActivePocket] = useState(0);

  const metaLiveUrl = ['https://', 'metadrive-rent', '.vercel.app'].join('');
  const currentBean = BEANS[selectedBean];
  const currentPocket = PACK_POCKETS[activePocket];

  return (
    <section className="space-y-8">
      <div>
        <span className="text-[11px] font-black tracking-[0.2em] text-[#8B5CF6] uppercase">
          {lang === 'en' ? 'Selected Engineering & UI' : lang === 'es' ? 'Ingeniería y UI Seleccionada' : 'Progetti Selezionati & Prototipi'}
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">
          {lang === 'en' ? 'Platforms, Systems & Interactive Products' : lang === 'es' ? 'Plataformas, Sistemas y Productos Interactivos' : 'Piattaforme Live, Gestionali & Prototipi Interattivi'}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="led-card-glow rounded-3xl border border-white/15 hover:border-[#00F5D4]/70 bg-[#080D1B]/95 p-6 sm:p-7 flex flex-col justify-between gap-5 transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00F5D4]"><Car className="w-4 h-4" /> Full Stack Web &amp; Booking</span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> LIVE ONLINE</span>
            </div>
            <div>
              <h3 className="text-xl font-black text-white">MetaDrive • Portale Noleggio &amp; Mobilità</h3>
              <p className="text-sm text-slate-300 leading-relaxed mt-1.5">Piattaforma multilingua (5 lingue) con configuratore preventivo istantaneo, hub territoriali interattivi, integrazione WhatsApp diretta e acquisizione lead su database.</p>
            </div>
            <div className="rounded-2xl bg-[#0D152B] border border-white/10 p-3.5 flex items-center justify-between text-xs">
              <span className="text-slate-300 font-semibold">Stack: React • Tailwind • Supabase • SEO</span>
              <span className="text-sky-300 font-extrabold">5 Lingue</span>
            </div>
          </div>
          <a href={metaLiveUrl} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] hover:opacity-95 text-slate-950 font-black text-xs sm:text-sm shadow-[0_0_25px_rgba(0,245,212,0.3)] transition-all">
            <span>Visita il Sito Live</span><ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="led-card-glow rounded-3xl border border-white/15 bg-[#080D1B]/95 p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-300"><ShieldCheck className="w-4 h-4 text-[#8B5CF6]" /> Enterprise SaaS &amp; SDI</span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300"><Lock className="w-3 h-3" /> ACCESSO RISERVATO</span>
            </div>
            <div>
              <h3 className="text-xl font-black text-white">MetaDrive OS • Gestionale Flotta &amp; Fatturazione</h3>
              <p className="text-sm text-slate-300 leading-relaxed mt-1.5">Software gestionale proprietario progettato su misura: controllo disponibilità flotta, contratti digitali con firma, scadenzario manutenzioni e generazione fatture XML SDI.</p>
            </div>
            <div className="rounded-2xl bg-[#0D152B] border border-white/10 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-400"><span>Architettura Privata • IP Protetta</span><span className="text-amber-300 font-bold">RLS + Auth</span></div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="rounded-lg bg-white/5 px-2.5 py-1.5 text-[10px] font-bold text-slate-300 text-center">Flotta &amp; Calendario</div>
                <div className="rounded-lg bg-white/5 px-2.5 py-1.5 text-[10px] font-bold text-slate-300 text-center">Contratti PDF</div>
                <div className="rounded-lg bg-white/5 px-2.5 py-1.5 text-[10px] font-bold text-slate-300 text-center">XML FatturaPA</div>
              </div>
            </div>
          </div>
          <div className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-white/[0.04] border border-white/15 text-slate-400 font-extrabold text-xs sm:text-sm select-none">
            <Lock className="w-4 h-4 text-amber-400" /><span>Sistema Interno Protetto • Accesso Riservato</span>
          </div>
        </div>
        <div className="led-card-glow rounded-3xl border border-white/15 hover:border-[#8B5CF6]/70 bg-[#080D1B]/95 p-6 sm:p-7 flex flex-col justify-between gap-5 transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300"><Coffee className="w-4 h-4" /> Interactive Catalog &amp; E-Commerce</span>
              <span className="text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-violet-200">UI INTERATTIVA</span>
            </div>
            <div>
              <h3 className="text-xl font-black text-white">Origin Beans • Atlante Mondiale del Caffè</h3>
              <p className="text-sm text-slate-300 leading-relaxed mt-1.5">Esplorazione interattiva delle varietà di chicchi dal mondo con schede sensoriali animate al passaggio, sistema Like, salvataggio nei Preferiti e architettura pronta per e-commerce.</p>
            </div>
            <div className="rounded-2xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {BEANS.map((b, idx) => (
                  <button key={b.id} type="button" onClick={() => setSelectedBean(idx)} className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition-all ${selectedBean === idx ? 'bg-amber-400 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>{b.name.split(' ')[0]}</button>
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <div>
                  <div className="text-xs font-black text-white">{currentBean.name}</div>
                  <div className="text-[11px] text-amber-200/90">{currentBean.note} • {currentBean.roast}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => setLikedBeans((prev) => ({ ...prev, [currentBean.id]: !prev[currentBean.id] }))} aria-label="Like" className={`p-2 rounded-xl border cursor-pointer transition-all ${likedBeans[currentBean.id] ? 'bg-rose-500/20 border-rose-400 text-rose-400' : 'bg-white/5 border-white/10 text-slate-400'}`}><Heart className="w-3.5 h-3.5 fill-current" /></button>
                  <button type="button" onClick={() => setSavedBeans((prev) => ({ ...prev, [currentBean.id]: !prev[currentBean.id] }))} aria-label="Preferiti" className={`p-2 rounded-xl border cursor-pointer transition-all ${savedBeans[currentBean.id] ? 'bg-[#00F5D4]/20 border-[#00F5D4] text-[#00F5D4]' : 'bg-white/5 border-white/10 text-slate-400'}`}><Bookmark className="w-3.5 h-3.5 fill-current" /></button>
                </div>
              </div>
            </div>
          </div>
          <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between pt-1 border-t border-white/10"><span>Prova a cliccare varietà, Like e Preferiti sopra</span><span className="text-[#00F5D4]">Archivio Studio</span></div>
        </div>

        <div className="led-card-glow rounded-3xl border border-white/15 hover:border-[#00BBF9]/70 bg-[#080D1B]/95 p-6 sm:p-7 flex flex-col justify-between gap-5 transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00BBF9]"><Backpack className="w-4 h-4" /> Travel Tech &amp; Hospitality R&amp;D</span>
              <span className="text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200">PROTOTIPO 3D &amp; WEB</span>
            </div>
            <div>
              <h3 className="text-xl font-black text-white">Pack3D &amp; StaySync • Travel &amp; Short-Rent Suite</h3>
              <p className="text-sm text-slate-300 leading-relaxed mt-1.5">Ecosistema dedicato al viaggio: portale companion per affitti brevi &amp; hospitality e concept app 3D per aprire virtualmente le tasche di valigia o zaino e organizzare ogni oggetto per ordine.</p>
            </div>
            <div className="rounded-2xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {PACK_POCKETS.map((pk, idx) => (
                  <button key={pk.id} type="button" onClick={() => setActivePocket(idx)} className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition-all ${activePocket === idx ? 'bg-[#00BBF9] text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>{pk.label.split(' ')[0]} {pk.label.split(' ')[1]}</button>
                ))}
              </div>
              <ul className="space-y-1 pt-1">
                {currentPocket.items.map((item, i) => (
                  <li key={i} className="text-[11px] text-slate-200 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4]" /><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between pt-1 border-t border-white/10"><span>Seleziona le tasche dello zaino 3D sopra</span><span className="text-sky-300">Concept &amp; Web App</span></div>
        </div>
      </div>
    </section>
  );
}
