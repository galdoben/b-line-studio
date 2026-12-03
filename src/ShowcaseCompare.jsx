import React, { useState } from 'react';
import { MoveHorizontal, Lock, ArrowUpRight, MessageCircle, Activity } from 'lucide-react';

const COMPARE_COPY = {
  it: {
    status: 'DISPONIBILE PER NUOVI PROGETTI • PESCARA, IT',
    tag: 'CONFRONTO DIRETTO',
    title: 'Dal vecchio sito statico a un’esperienza B Line',
    sub: 'Trascina il cursore da sinistra a destra per vedere la differenza tra un sito fermo al passato e una piattaforma veloce, chiara e pensata per convertire.',
    beforeLabel: 'PRIMA • SITO DATATO',
    afterLabel: 'DOPO • B LINE',
    oldTitle: 'BENVENUTI NEL NOSTRO SITO AZIENDALE',
    oldSub: 'Pagina in costruzione. Per informazioni compilare il modulo o inviare un fax.',
    oldBtn: 'Invia Modulo',
    oldFoot: 'Ottimizzato per Internet Explorer 8 • Aggiornato nel 2013',
    newTitle: 'Il tuo Brand, progettato per farsi scegliere.',
    newSub: 'Design su misura, apertura istantanea su smartphone e richieste dirette su WhatsApp senza passaggi inutili.',
    newBtn: 'Parliamone su WhatsApp',
  },
  en: {
    status: 'AVAILABLE FOR NEW PROJECTS • PESCARA, IT',
    tag: 'SIDE-BY-SIDE COMPARISON',
    title: 'From an outdated site to a B Line experience',
    sub: 'Drag the slider left or right to compare a static legacy page with a fast, clear, conversion-focused platform.',
    beforeLabel: 'BEFORE • LEGACY SITE',
    afterLabel: 'AFTER • B LINE',
    oldTitle: 'WELCOME TO OUR COMPANY WEBSITE',
    oldSub: 'Page under construction. For details fill out the form or send a fax.',
    oldBtn: 'Submit Form',
    oldFoot: 'Best viewed in Internet Explorer 8 • Updated 2013',
    newTitle: 'Your Brand, designed to stand out and convert.',
    newSub: 'Bespoke design, instant mobile speed, and direct WhatsApp conversations without friction.',
    newBtn: 'Chat on WhatsApp',
  },
  es: {
    status: 'DISPONIBLE PARA NUEVOS PROYECTOS • PESCARA, IT',
    tag: 'COMPARATIVA EN VIVO',
    title: 'De una web antigua a una experiencia B Line',
    sub: 'Desliza el cursor de izquierda a derecha para ver el salto entre una página estática y una plataforma rápida pensada para atraer clientes.',
    beforeLabel: 'ANTES • WEB ANTIGUA',
    afterLabel: 'DESPUÉS • B LINE',
    oldTitle: 'BIENVENIDOS A NUESTRA PÁGINA WEB',
    oldSub: 'Página en construcción. Para información rellene el formulario o envíe un fax.',
    oldBtn: 'Enviar Formulario',
    oldFoot: 'Optimizado para Internet Explorer 8 • Actualizado en 2013',
    newTitle: 'Tu Marca, diseñada para destacar y convertir.',
    newSub: 'Diseño a medida, carga instantánea en móvil y contacto directo por WhatsApp sin rodeos.',
    newBtn: 'Hablar por WhatsApp',
  },
};

export function LiveStatusBar({ lang }) {
  const t = COMPARE_COPY[lang] || COMPARE_COPY.it;
  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#00F5D4]/35 bg-[#07111E]/90 text-[10px] sm:text-[11px] font-bold tracking-wider text-[#00F5D4]">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00F5D4]" />
      </span>
      <span>{t.status}</span>
    </div>
  );
}

export function BeforeAfterLab({ lang }) {
  const [split, setSplit] = useState(50);
  const t = COMPARE_COPY[lang] || COMPARE_COPY.it;

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-black tracking-[0.2em] text-[#00F5D4] uppercase">{t.tag}</span>
          <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">{t.title}</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md">{t.sub}</p>
      </div>

      <div className="relative rounded-3xl border border-white/15 overflow-hidden h-[370px] sm:h-[400px] select-none shadow-[0_0_65px_rgba(0,245,212,0.14)]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#050916] via-[#0B132B] to-[#1A0B36] flex flex-col justify-between">
          <div className="bg-white/[0.04] border-b border-white/10 px-4 py-2 flex items-center justify-between text-[11px]">
            <div className="inline-flex items-center gap-2 text-[#00F5D4] font-bold">
              <Lock className="w-3.5 h-3.5" />
              <span>https://tuobrand.it</span>
            </div>
            <span className="px-3 py-0.5 rounded-full bg-[#00F5D4]/15 border border-[#00F5D4]/50 text-[#00F5D4] text-[10px] font-black tracking-widest">
              {t.afterLabel}
            </span>
          </div>

          <div className="p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center my-auto">
            <div className="sm:col-span-7 space-y-3">
              <div className="text-xl sm:text-2xl font-black text-white leading-tight">{t.newTitle}</div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{t.newSub}</p>
              <div className="pt-1 flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 font-black text-xs">
                  <MessageCircle className="w-3.5 h-3.5" /> {t.newBtn} <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <div className="sm:col-span-5 rounded-2xl bg-white/[0.04] border border-[#8B5CF6]/45 p-4 space-y-2.5 backdrop-blur-md">
              <div className="flex items-center justify-between text-[10px] font-black text-[#00F5D4] uppercase">
                <span className="inline-flex items-center gap-1"><Activity className="w-3.5 h-3.5" /> PERFORMANCE</span>
                <span className="text-violet-300">MOBILE FIRST</span>
              </div>
              <div className="flex items-end gap-1.5 h-16 pt-2">
                {[28, 42, 38, 64, 78, 96].map((h, i) => (
                  <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-gradient-to-t from-[#8B5CF6] to-[#00F5D4]" />
                ))}
              </div>
              <div className="text-[10px] text-slate-400 font-bold">Velocità 99/100 • Contatto Diretto • Su Misura</div>
            </div>
          </div>

          <div className="bg-white/[0.03] border-t border-white/10 px-5 py-2.5 text-[11px] font-bold text-[#00F5D4] flex items-center justify-between">
            <span>DESIGNED &amp; BUILT BY B LINE</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#00F5D4] text-slate-950 font-black text-[10px]">LIVE</span>
          </div>
        </div>

        <div
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          className="absolute inset-0 bg-[#D4D0C8] text-black flex flex-col justify-between font-serif border-r-2 border-slate-500"
        >
          <div className="bg-gradient-to-r from-[#0A246A] to-[#A6CAF0] text-white px-4 py-1.5 flex items-center justify-between text-[11px] font-sans font-bold">
            <span>http://vecchiosito-azienda.it</span>
            <span className="bg-[#D4D0C8] text-black px-2 py-0.5 border border-black text-[10px]">{t.beforeLabel}</span>
          </div>

          <div className="p-5 sm:p-7 space-y-3 my-auto">
            <div className="bg-[#EFECE6] border-2 border-slate-400 p-4 space-y-2.5 max-w-xl">
              <div className="text-base sm:text-lg font-bold text-[#000080] underline tracking-tight">{t.oldTitle}</div>
              <p className="text-xs text-slate-700 leading-snug">{t.oldSub}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1 font-sans text-xs">
                <span className="px-2 py-1 bg-white border-2 border-slate-500 text-slate-400 w-36">Nome...</span>
                <span className="px-2 py-1 bg-white border-2 border-slate-500 text-slate-400 w-36">Email...</span>
                <span className="px-3 py-1 bg-[#D4D0C8] border-2 border-white text-black font-bold">{t.oldBtn}</span>
              </div>
            </div>
            <div className="inline-block bg-yellow-200 border border-black px-2.5 py-1 text-[11px] font-mono text-red-700 font-bold">
              ⚠ Flash Player non supportato • Non adatto a smartphone
            </div>
          </div>

          <div className="bg-[#BDB9B0] border-t border-slate-500 px-4 py-2 text-[11px] font-sans text-slate-700 flex justify-between">
            <span>{t.oldFoot}</span>
            <span>Visite: 000412</span>
          </div>
        </div>

        <div style={{ left: `${split}%` }} className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#00F5D4] shadow-[0_0_24px_#00F5D4]">
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#05070D] border-2 border-[#00F5D4] flex items-center justify-center shadow-[0_0_28px_rgba(0,245,212,0.9)]">
            <MoveHorizontal className="w-5 h-5 text-[#00F5D4]" />
          </div>
        </div>

        <input
          type="range"
          min="5"
          max="95"
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Confronto Prima e Dopo B Line"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>
    </section>
  );
}
