"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 7;

    const violet = new THREE.Color(0x7c3aed);
    const pink = new THREE.Color(0xec4899);
    const orange = new THREE.Color(0xf97316);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.55, 0.42, 220, 36),
      new THREE.MeshPhysicalMaterial({
        color: pink, metalness: 1, roughness: 0.08, iridescence: 1, iridescenceIOR: 1.6,
        clearcoat: 1, clearcoatRoughness: 0.12,
        emissive: new THREE.Color(0x4a0e4e), emissiveIntensity: 0.7,
      })
    );
    scene.add(knot);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 1),
      new THREE.MeshStandardMaterial({
        color: orange, metalness: 0.9, roughness: 0.15,
        emissive: pink, emissiveIntensity: 0.45, flatShading: true,
      })
    );
    scene.add(core);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.015, 8, 160),
      new THREE.MeshBasicMaterial({ color: violet, transparent: true, opacity: 0.65 })
    );
    ring.rotation.x = Math.PI / 2.4;
    scene.add(ring);
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.045, 12, 180),
      new THREE.MeshPhysicalMaterial({ color: orange, metalness: 1, roughness: 0.12, emissive: pink, emissiveIntensity: 0.35 })
    );
    ring2.rotation.set(Math.PI / 3, 0.4, 0); ring2.position.set(2.4, 1.1, -1.2);
    scene.add(ring2);
    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.09, 12, 140),
      new THREE.MeshPhysicalMaterial({ color: violet, metalness: 1, roughness: 0.1, emissive: pink, emissiveIntensity: 0.4 })
    );
    ring3.rotation.set(0.6, Math.PI / 3, 0); ring3.position.set(-2.8, -1.2, -0.6);
    scene.add(ring3);
    const orb3d = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 40, 40),
      new THREE.MeshPhysicalMaterial({ color: violet, metalness: 0.2, roughness: 0.05, transmission: 0.55, thickness: 1.2, emissive: orange, emissiveIntensity: 0.35 })
    );
    orb3d.position.set(-2.5, 1.5, 0.4);
    scene.add(orb3d);

    const count = window.innerWidth < 640 ? 350 : 900;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 3.2;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(p);
    }
    const cols = new Float32Array(count * 3);
    const palette = [violet, pink, orange, new THREE.Color(0xfbbf24)];
    for (let i = 0; i < count; i++) {
      const c = palette[i % palette.length];
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    }
    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pgeo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    const particles = new THREE.Points(
      pgeo,
      new THREE.PointsMaterial({ vertexColors: true, size: 0.045, transparent: true, opacity: 0.9 })
    );
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const key = new THREE.DirectionalLight(0xffe4f5, 3);
    key.position.set(4, 5, 6);
    scene.add(key);
    const rim = new THREE.PointLight(violet, 80);
    rim.position.set(-5, -3, 3);
    scene.add(rim);
    const glow = new THREE.PointLight(orange, 55);
    glow.position.set(0, 0, 4);
    scene.add(glow);

    let mx = 0, my = 0;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      if (!reduced) {
        knot.rotation.y = t * 0.28 + mx * 0.35;
        knot.rotation.x = Math.sin(t * 0.4) * 0.25 + my * 0.25;
        knot.position.y = Math.sin(t * 0.9) * 0.12;
        core.rotation.y = -t * 0.6;
        core.rotation.x = t * 0.35;
        core.position.y = knot.position.y;
        const pulse = 1 + Math.sin(t * 2) * 0.06;
        core.scale.setScalar(pulse);
        ring.rotation.z = t * 0.12;
        ring2.rotation.z = t * 0.18; ring2.position.y = 1.1 + Math.sin(t * 0.8) * 0.16;
        ring3.rotation.y = t * 0.4; ring3.position.y = -1.2 + Math.cos(t * 0.7) * 0.14;
        orb3d.position.y = 1.5 + Math.sin(t * 1.1) * 0.18;
        particles.rotation.y = t * 0.03;
      }
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
    };
  }, []);

  return <div ref={ref} className="hero3d" aria-hidden="true" />;
}
