import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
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
        <span className="text-[10px] font-bold text-amber-300/90">sorsoscelto.it</span>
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
        <span className="text-[10px] font-bold text-rose-300/90">nidoflow.it</span>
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
  { id: 'ext', name: '01 • Tasca Rapida Esterna', tag: 'Accesso al volo a valigia chiusa', hex: 0x00f5d4, external: true, items: ['Chiavi di casa (agganciate qui!)', 'AirPods + Passaporto & Boarding Pass'] },
  { id: 'mid', name: '02 • Divisorio Interno Zip', tag: 'Pannello centrale imbottito Tech', hex: 0x38bdf8, external: false, items: ['MacBook + Taccuino idee delle 03:00', 'Caricatore + Powerbank 100%'] },
  { id: 'base', name: '03 • Guscio Fondo Principale', tag: 'Vano interno con cinghie elastiche', hex: 0xa78bfa, external: false, items: ['3x Outfit piegati a moduli', 'Scarpe & Borraccia (ricordati di bere!)'] },
  { id: 'pouch', name: '04 • Pochette Interna Zip', tag: 'Astuccio rimovibile anti-caos', hex: 0xf472b6, external: false, items: ['Beauty liquidi 100ml + Occhiali', 'Medicinali + Snack d’emergenza'] }
];

export function Pack3DMiniSite() {
  const [pocket, setPocket] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [checked, setChecked] = useState({ '0-0': true });
  const mountRef = useRef(null);
  const stateRef = useRef({ pocket: 0, isOpen: false });

  useEffect(() => { stateRef.current = { pocket, isOpen }; }, [pocket, isOpen]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    el.innerHTML = '';
    const w = el.clientWidth || 260;
    const h = el.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 50);
    camera.position.set(0, 0.45, 5.6);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.domElement.className = 'block mx-auto';
    el.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    rig.position.y = -0.15;
    scene.add(rig);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.02, 12, 64), new THREE.MeshBasicMaterial({ color: 0x00f5d4, transparent: true, opacity: 0.7 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.08;
    rig.add(ring);

    const shellMat = new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, metalness: 0.5, roughness: 0.22, clearcoat: 0.9 });
    const darkTrim = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.75, roughness: 0.3 });

    const backShell = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.72, 0.24), shellMat);
    backShell.position.set(0.32, 0, -0.12);
    rig.add(backShell);

    const poleGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.55, 12);
    const poleL = new THREE.Mesh(poleGeo, darkTrim); poleL.position.set(0.1, 1.1, -0.18);
    const poleR = poleL.clone(); poleR.position.x = 0.54;
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.08), darkTrim); grip.position.set(0.32, 1.38, -0.18);
    rig.add(poleL, poleR, grip);

    const wheelGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.07, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    [[-0.16, -0.04], [0.8, -0.04], [-0.16, -0.22], [0.8, -0.22]].forEach(([wx, wz]) => {
      const wh = new THREE.Mesh(wheelGeo, darkTrim);
      wh.position.set(wx, -0.95, wz);
      rig.add(wh);
    });

    const mats = POCKETS.map((pk) => new THREE.MeshPhysicalMaterial({ color: pk.hex, emissive: pk.hex, emissiveIntensity: 0.22, roughness: 0.24 }));

    // 03: Guscio Fondo (interno) + 04: Pochette interna rimovibile
    const baseZone = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.56, 0.07), mats[2]);
    baseZone.position.set(0.32, 0, 0.01);
    const pouchZone = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.12), mats[3]);
    pouchZone.position.set(0.32, 0.38, 0.08);
    rig.add(baseZone, pouchZone);

    // 02: Divisorio Interno Zip
    const midPivot = new THREE.Group();
    midPivot.position.set(-0.27, 0, 0.04);
    const midZone = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.56, 0.05), mats[1]);
    midZone.position.set(0.56, 0, 0);
    midPivot.add(midZone);
    rig.add(midPivot);

    // Coperchio anteriore + 01: Tasca Rapida ESTERNA sul fronte
    const lidPivot = new THREE.Group();
    lidPivot.position.set(-0.27, 0, 0.06);
    const frontShell = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.72, 0.2), shellMat);
    frontShell.position.set(0.59, 0, 0.12);
    const extPocket = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.72, 0.08), mats[0]);
    extPocket.position.set(0.59, -0.18, 0.23);
    lidPivot.add(frontShell, extPocket);
    rig.add(lidPivot);

    const key = new THREE.DirectionalLight(0xffffff, 2.8); key.position.set(4, 6, 6);
    const fill = new THREE.PointLight(0x00f5d4, 20, 16); fill.position.set(-4, 2, 4);
    scene.add(key, fill, new THREE.AmbientLight(0xffffff, 1.25));

    let dragging = false, lastX = 0, rotY = -0.22;
    const onDown = (e) => { dragging = true; lastX = e.clientX || e.touches?.[0]?.clientX || 0; };
    const onMove = (e) => { if (!dragging) return; const cx = e.clientX || e.touches?.[0]?.clientX || 0; rotY += (cx - lastX) * 0.015; lastX = cx; };
    const onUp = () => { dragging = false; };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const zones = [extPocket, midZone, baseZone, pouchZone];
    let raf;
    const tick = () => {
      const { pocket: pk, isOpen: openNow } = stateRef.current;
      const targetLid = openNow ? -2.25 : 0;
      const targetMid = openNow ? (pk === 1 ? -0.35 : -1.55) : 0;
      lidPivot.rotation.y += (targetLid - lidPivot.rotation.y) * 0.1;
      midPivot.rotation.y += (targetMid - midPivot.rotation.y) * 0.1;

      zones.forEach((z, idx) => {
        const active = pk === idx && (idx === 0 ? !openNow : openNow);
        mats[idx].emissiveIntensity += ((active ? 0.95 : 0.16) - mats[idx].emissiveIntensity) * 0.12;
      });
      pouchZone.position.z += ((pk === 3 && openNow ? 0.18 : 0.08) - pouchZone.position.z) * 0.12;

      if (!dragging) rotY += 0.004;
      rig.rotation.y = rotY;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); renderer.dispose(); };
  }, []);

  const selectPocket = (i) => {
    setPocket(i);
    setIsOpen(!POCKETS[i].external);
  };
  const cur = POCKETS[pocket];
  const toggleItem = (key) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="rounded-2xl bg-[#070B16] border border-white/10 overflow-hidden">
      <div className="px-3.5 py-2 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400/80" /><span className="w-2 h-2 rounded-full bg-amber-400/80" /><span className="w-2 h-2 rounded-full bg-emerald-400/80" /></div>
        <span className="text-[10px] font-bold text-[#00F5D4]">brainpocket.app • Trolley 3D</span>
        <button type="button" onClick={() => setIsOpen((v) => !v)} className="text-[9px] font-black text-slate-950 bg-[#00F5D4] hover:opacity-90 px-2.5 py-0.5 rounded-full cursor-pointer transition-all">
          {isOpen ? 'Chiudi Valigia' : 'Apri Valigia'}
        </button>
      </div>
      <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-5 flex flex-col items-center">
          <div ref={mountRef} className="w-full h-56 cursor-grab active:cursor-grabbing select-none" />
        </div>
        <div className="sm:col-span-7 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {POCKETS.map((p, i) => (
              <button key={p.id} type="button" onClick={() => selectPocket(i)} className={`px-2.5 py-1.5 rounded-lg text-[10px] font-black cursor-pointer hover:-translate-y-0.5 active:scale-95 transition-all ${pocket === i ? 'bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] text-slate-950 shadow-[0_0_15px_rgba(0,245,212,0.4)]' : 'bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'}`}>
                {i === 0 ? '01 Esterno' : i === 3 ? '04 Pochette' : `0${i + 1} Interno`}
              </button>
            ))}
          </div>
          <div>
            <div className="text-xs font-black text-[#00F5D4]">{cur.name}</div>
            <div className="text-[10px] text-slate-400 font-semibold">{cur.tag}</div>
          </div>
          <ul className="space-y-1.5">
            {cur.items.map((it, i) => {
              const k = `${pocket}-${i}`;
              const isDone = !!checked[k];
              return (
                <li key={k}>
                  <button type="button" onClick={() => toggleItem(k)} className="w-full text-left text-xs text-slate-200 flex items-center gap-2 py-1.5 px-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] hover:translate-x-0.5 active:scale-[0.99] cursor-pointer transition-all">
                    <span className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${isDone ? 'bg-[#00F5D4] border-[#00F5D4] text-slate-950' : 'border-slate-500'}`}>
                      {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className={isDone ? 'line-through text-slate-400' : ''}>{it}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
