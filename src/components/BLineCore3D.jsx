import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function BLineCore3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    el.innerHTML = '';
    const w = el.clientWidth || 340;
    const h = el.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 50);
    camera.position.z = 6.1;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.domElement.className = 'block mx-auto';
    el.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    scene.add(rig);

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.12, 0),
      new THREE.MeshPhysicalMaterial({ color: 0x0b132b, emissive: 0x0f172a, metalness: 0.85, roughness: 0.15, clearcoat: 1, flatShading: true })
    );
    core.add(new THREE.LineSegments(new THREE.EdgesGeometry(core.geometry), new THREE.LineBasicMaterial({ color: 0x00f5d4 })));
    rig.add(core);

    const orbit1 = new THREE.Group();
    orbit1.rotation.set(1.15, -0.32, 0);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.024, 12, 96), new THREE.MeshBasicMaterial({ color: 0x00f5d4 }));
    const node1 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshBasicMaterial({ color: 0x00f5d4 }));
    node1.position.set(1.62, 0, 0);
    ring1.add(node1);
    orbit1.add(ring1);

    const orbit2 = new THREE.Group();
    orbit2.rotation.set(1.15, -0.32, 0.35);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.018, 12, 96), new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.85 }));
    const node2 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), new THREE.MeshBasicMaterial({ color: 0xa78bfa }));
    node2.position.set(-1.92, 0, 0);
    ring2.add(node2);
    orbit2.add(ring2);

    rig.add(orbit1, orbit2);

    const l1 = new THREE.PointLight(0x00f5d4, 28, 16); l1.position.set(3, 3, 4);
    const l2 = new THREE.PointLight(0x8b5cf6, 24, 16); l2.position.set(-3, -2, 3);
    scene.add(l1, l2, new THREE.AmbientLight(0xffffff, 0.85));

    let mx = 0, my = 0;
    const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 0.7; my = (e.clientY / window.innerHeight - 0.5) * 0.7; };
    window.addEventListener('mousemove', onMove);

    let raf, t = 0;
    const tick = () => {
      t += 0.016;
      core.rotation.y += 0.012;
      core.position.y = Math.sin(t) * 0.07;
      ring1.rotation.z += 0.016;
      ring2.rotation.z -= 0.012;
      rig.rotation.x += (my - rig.rotation.x) * 0.06;
      rig.rotation.y += (mx - rig.rotation.y) * 0.06;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', onMove); renderer.dispose(); };
  }, []);

  return <div ref={mountRef} className="w-80 h-72 sm:w-96 sm:h-80 mx-auto pointer-events-none drop-shadow-[0_0_35px_rgba(0,245,212,0.3)]" aria-hidden="true" />;
}
