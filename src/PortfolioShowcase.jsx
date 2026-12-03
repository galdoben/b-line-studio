import React, { useState } from 'react';
import { ArrowUpRight, Lock, Car, ShieldCheck, Coffee, Home, Backpack } from 'lucide-react';
import { CoffeeMiniSite, StayMiniSite, Pack3DMiniSite } from './MiniSiteCards';

export default function PortfolioShowcase({ lang = 'it' }) {
  const [filter, setFilter] = useState('all');
  const metaLiveUrl = ['https://', 'metadrive-rent', '.vercel.app'].join('');
  const showLive = filter === 'all' || filter === 'live';
  const showInteractive = filter === 'all' || filter === 'interactive';

  return (
    <section id="progetti" className="scroll-mt-32 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-black tracking-[0.2em] text-[#8B5CF6] uppercase">
            {lang === 'en' ? 'Selected Engineering & UI' : lang === 'es' ? 'Ingeniería y UI Seleccionada' : 'Progetti Selezionati & Prototipi'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">
            {lang === 'en' ? '5 Real Systems & Interactive Concepts' : lang === 'es' ? '5 Sistemas Reales y Conceptos Interactivos' : '5 Piattaforme & Mini-App Interattive'}
          </h2>
        </div>

        <div className="inline-flex items-center bg-white/5 border border-white/15 rounded-full p-1 text-[11px] font-black self-start">
          {[['all', 'Tutti (5)'], ['live', 'Live & Gestionali'], ['interactive', 'Interactive & 3D']].map(([id, label]) => (
            <button key={id} type="button" onClick={() => setFilter(id)} className={`px-3 py-1.5 rounded-full cursor-pointer transition-all ${filter === id ? 'bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950' : 'text-slate-300 hover:text-white'}`}>{label}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {showLive && (
          <>
            <div className="led-card-glow rounded-3xl border border-white/15 hover:border-[#00F5D4]/70 bg-[#080D1B]/95 p-6 flex flex-col justify-between gap-5 transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00F5D4]"><Car className="w-4 h-4" /> Full Stack Web &amp; Booking</span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> LIVE ONLINE</span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">MetaDrive • Portale Noleggio &amp; Mobilità</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mt-1">Piattaforma multilingua con configuratore preventivo, hub territoriali interattivi Pescara–Spoltore e collegamento diretto WhatsApp &amp; database.</p>
                </div>
                <div className="rounded-2xl bg-[#0D152B] border border-white/10 overflow-hidden">
                  <div className="px-3.5 py-2 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400/80" /><span className="w-2 h-2 rounded-full bg-amber-400/80" /><span className="w-2 h-2 rounded-full bg-emerald-400/80" /></div>
                    <span className="text-[10px] font-bold text-sky-300">metadrive-rent.vercel.app</span>
                    <span className="text-[9px] font-black text-emerald-300">HTTPS</span>
                  </div>
                  <div className="p-3.5 flex items-center justify-between text-xs"><span className="text-slate-300 font-semibold">5 Lingue • 8 Categorie • 4 Hub GPS</span><span className="text-[#00F5D4] font-black">Produzione</span></div>
                </div>
              </div>
              <a href={metaLiveUrl} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] hover:opacity-95 text-slate-950 font-black text-xs sm:text-sm shadow-[0_0_25px_rgba(0,245,212,0.3)] transition-all"><span>Visita il Sito Live</span><ArrowUpRight className="w-4 h-4" /></a>
            </div>

            <div className="led-card-glow rounded-3xl border border-white/15 bg-[#080D1B]/95 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-300"><ShieldCheck className="w-4 h-4 text-[#8B5CF6]" /> Enterprise SaaS &amp; SDI</span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300"><Lock className="w-3 h-3" /> ACCESSO RISERVATO</span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">MetaDrive OS • Gestionale Flotta &amp; Fatturazione</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mt-1">Software proprietario su misura: calendario flotta, contratti digitali con firma, scadenzario manutenzioni e generazione fatture XML SDI.</p>
                </div>
                <div className="rounded-2xl bg-[#0D152B] border border-white/10 p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400"><span>Architettura Privata • IP Protetta</span><span className="text-amber-300 font-bold">RLS + Auth</span></div>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div className="rounded-lg bg-white/5 px-2 py-1.5 text-[10px] font-bold text-slate-300 text-center">Flotta &amp; Turni</div>
                    <div className="rounded-lg bg-white/5 px-2 py-1.5 text-[10px] font-bold text-slate-300 text-center">Contratti PDF</div>
                    <div className="rounded-lg bg-white/5 px-2 py-1.5 text-[10px] font-bold text-slate-300 text-center">XML FatturaPA</div>
                  </div>
                </div>
              </div>
              <div className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-white/[0.04] border border-white/15 text-slate-400 font-extrabold text-xs sm:text-sm select-none"><Lock className="w-4 h-4 text-amber-400" /><span>Sistema Interno Protetto • Accesso Riservato</span></div>
            </div>
          </>
        )}
        {showInteractive && (
          <>
            <div className="led-card-glow rounded-3xl border border-white/15 hover:border-amber-400/60 bg-[#080D1B]/95 p-6 flex flex-col justify-between gap-4 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300"><Coffee className="w-4 h-4" /> Interactive Catalog &amp; E-Commerce</span>
                  <span className="text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200">MINI-SITO LIVE</span>
                </div>
                <h3 className="text-xl font-black text-white">Origin Beans • Atlante Mondiale del Caffè</h3>
                <p className="text-sm text-slate-300 leading-relaxed">Catalogo sensoriale interattivo con chicchi dal mondo, profili aromatici animati, Like e Preferiti integrato per vendita online.</p>
                <CoffeeMiniSite />
              </div>
            </div>

            <div className="led-card-glow rounded-3xl border border-white/15 hover:border-rose-400/60 bg-[#080D1B]/95 p-6 flex flex-col justify-between gap-4 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-300"><Home className="w-4 h-4" /> Hospitality &amp; Short-Rent Companion</span>
                  <span className="text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-200">MINI-SITO LIVE</span>
                </div>
                <h3 className="text-xl font-black text-white">StaySync • Portale Ospiti &amp; Affitti Brevi</h3>
                <p className="text-sm text-slate-300 leading-relaxed">Web app companion pensata per affiancare Airbnb: self check-in guidato, Wi-Fi rapido, regole casa e upselling esperienze locali.</p>
                <StayMiniSite />
              </div>
            </div>

            <div className="md:col-span-2 led-card-glow rounded-3xl border border-white/15 hover:border-[#00BBF9]/60 bg-[#080D1B]/95 p-6 flex flex-col justify-between gap-4 transition-all">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00BBF9]"><Backpack className="w-4 h-4" /> Travel Tech &amp; 3D Spatial UI</span>
                    <span className="text-[10px] font-black tracking-widest px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-200">CONCEPT 3D</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">Pack3D • Organizer Interattivo Valigia &amp; Zaino</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">Concept app di viaggio per visualizzare zaino o valigia, aprire le singole tasche direttamente sullo schema e mappare cosa c’è dentro e in quale ordine.</p>
                </div>
                <div className="lg:col-span-7"><Pack3DMiniSite /></div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
