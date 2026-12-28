import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Transparent three.js layer drawn over the hero photograph: an aircraft silhouette climbing
 * out across the sunset, and slow gold motes in the evening air. Loaded lazily in the browser
 * only; if WebGL is unavailable the photograph underneath simply stays as it is.
 *
 * Kept deliberately light so it stays smooth: unlit materials only, pixel ratio capped,
 * and the loop stops whenever the hero is off screen or the tab is hidden.
 */
const SILHOUETTE = 0x0b1510;
const GOLD = 0xe2b566;
const FLIGHT_SECONDS = 30;
const PAUSE_SECONDS = 5;

function buildAircraft() {
  const g = new THREE.Group();
  const body = new THREE.MeshBasicMaterial({ color: SILHOUETTE });

  const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 1.5, 8, 20), body);
  fuselage.rotation.z = -Math.PI / 2;
  g.add(fuselage);

  const wingShape = new THREE.Shape();
  wingShape.moveTo(0.28, 0);
  wingShape.lineTo(-0.42, 1.15);
  wingShape.lineTo(-0.6, 1.15);
  wingShape.lineTo(-0.18, 0);
  wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.025, bevelEnabled: false });
  wingGeo.rotateX(Math.PI / 2); // lay the wing flat: shape Y becomes depth (Z)
  const right = new THREE.Mesh(wingGeo, body);
  right.position.y = -0.03;
  const left = right.clone();
  left.scale.z = -1;
  g.add(right, left);

  const stab = right.clone();
  stab.scale.set(0.42, 1, 0.42);
  stab.position.set(-0.72, 0.03, 0);
  const stabL = stab.clone();
  stabL.scale.z = -0.42;
  g.add(stab, stabL);

  const finShape = new THREE.Shape();
  finShape.moveTo(-0.55, 0.06);
  finShape.lineTo(-0.9, 0.48);
  finShape.lineTo(-1.0, 0.48);
  finShape.lineTo(-0.86, 0.06);
  finShape.closePath();
  const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.02, bevelEnabled: false }), body);
  fin.position.z = -0.01;
  g.add(fin);

  const engineGeo = new THREE.CapsuleGeometry(0.05, 0.16, 4, 10);
  engineGeo.rotateZ(Math.PI / 2);
  for (const z of [0.42, -0.42]) {
    const engine = new THREE.Mesh(engineGeo, body);
    engine.position.set(0.02, -0.11, z);
    g.add(engine);
  }

  const lightMat = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true });
  const lightGeo = new THREE.SphereGeometry(0.022, 8, 8);
  for (const p of [
    [-0.5, -0.03, 1.15],
    [-0.5, -0.03, -1.15],
    [-0.95, 0.5, 0],
  ] as const) {
    const l = new THREE.Mesh(lightGeo, lightMat);
    l.position.set(p[0], p[1], p[2]);
    g.add(l);
  }

  return { group: g, lightMat };
}

function moteTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.4, "rgba(255,255,255,0.35)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(c);
}

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the photograph stays on its own
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.cssText = "display:block;width:100%;height:100%";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 1, 60);
    camera.position.set(0, 0, 12);

    const { group: aircraft, lightMat } = buildAircraft();
    aircraft.rotation.order = "YXZ";
    scene.add(aircraft);

    // Gold motes
    const COUNT = 180;
    const positions = new Float32Array(COUNT * 3);
    const speeds = new Float32Array(COUNT);
    // Deterministic pseudo-random spread so the scene looks the same on every visit.
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (rand() - 0.5) * 26;
      positions[i * 3 + 1] = (rand() - 0.5) * 12;
      positions[i * 3 + 2] = -6 + rand() * 12;
      speeds[i] = 0.04 + rand() * 0.12;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const tex = moteTexture();
    const moteMat = new THREE.PointsMaterial({
      color: GOLD,
      map: tex,
      size: 0.11,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    let halfW = 8;
    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const clock = new THREE.Clock();
    let elapsed = 6; // start with the aircraft already in view
    let raf = 0;
    let running = false;
    let onScreen = true;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      const cycle = elapsed % (FLIGHT_SECONDS + PAUSE_SECONDS);
      const t = Math.min(cycle / FLIGHT_SECONDS, 1);
      const narrow = camera.aspect < 1;
      const span = halfW + 2.5;
      aircraft.position.set(-span + t * span * 2, (narrow ? 0.4 : -0.4) + t * 2.6 + Math.sin(elapsed * 0.6) * 0.04, 0);
      aircraft.scale.setScalar(narrow ? 0.55 : 1);
      aircraft.rotation.set(0.18 + Math.sin(elapsed * 0.4) * 0.03, -0.38, 0.13);
      lightMat.opacity = 0.35 + 0.65 * Math.max(0, Math.sin(elapsed * 4));

      const pos = moteGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < COUNT; i++) {
        let y = pos.getY(i) + (speeds[i] ?? 0.05) * dt;
        if (y > 6) y = -6;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;

      camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    const sync = () => {
      const should = onScreen && !document.hidden;
      if (should && !running) {
        running = true;
        clock.getDelta();
        raf = requestAnimationFrame(frame);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
      sync();
    });
    io.observe(host);
    document.addEventListener("visibilitychange", sync);
    sync();
    host.dataset["ready"] = "true";

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          const m = o.material;
          (Array.isArray(m) ? m : [m]).forEach((x) => x.dispose());
        }
      });
      tex.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      data-testid="hero-scene"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[2000ms] data-[ready=true]:opacity-100"
    />
  );
}
