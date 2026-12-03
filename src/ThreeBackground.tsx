// Lightweight Three.js Christmas background: floating gift boxes, gold
// coins and drifting snow, behind the page content. Decorative only —
// it never touches the trade flow. Pauses when the tab is hidden and
// renders a single static frame if the user prefers reduced motion.
import { useEffect, useRef } from "react";
import * as THREE from "three";

const GIFT_COLORS = [0xd4242c, 0x2fbf71, 0xd4af37, 0x7c3aed, 0x0ea5e9];
const COIN_COLOR = 0xf5c542;

export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.position = "fixed";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.zIndex = "0";
    renderer.domElement.style.pointerEvents = "none";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.z = 14;

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const dir = new THREE.DirectionalLight(0xffe9a8, 1.1);
    dir.position.set(5, 8, 6);
    scene.add(dir);

    const floaters: Array<{ g: THREE.Group; spin: number; bob: number; phase: number }> = [];

    // Gift boxes: a coloured box with a gold ribbon cross.
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.6, roughness: 0.35 });
    for (let i = 0; i < 12; i++) {
      const g = new THREE.Group();
      const color = GIFT_COLORS[i % GIFT_COLORS.length];
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.9, 0.9),
        new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.15 }),
      );
      g.add(box);
      const ribbonV = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.16), ribbonMat);
      g.add(ribbonV);
      const ribbonH = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.95, 0.95), ribbonMat);
      g.add(ribbonH);
      g.position.set((Math.random() - 0.5) * 22, (Math.random() - 0.5) * 12, -2 - Math.random() * 6);
      g.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      scene.add(g);
      floaters.push({ g, spin: 0.15 + Math.random() * 0.25, bob: 0.3 + Math.random() * 0.4, phase: Math.random() * Math.PI * 2 });
    }

    // Spinning gold coins.
    const coinGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.08, 28);
    const coinMat = new THREE.MeshStandardMaterial({ color: COIN_COLOR, metalness: 0.85, roughness: 0.25 });
    for (let i = 0; i < 14; i++) {
      const g = new THREE.Group();
      const coin = new THREE.Mesh(coinGeo, coinMat);
      coin.rotation.x = Math.PI / 2;
      g.add(coin);
      g.position.set((Math.random() - 0.5) * 22, (Math.random() - 0.5) * 12, -1 - Math.random() * 5);
      scene.add(g);
      floaters.push({ g, spin: 0.5 + Math.random() * 0.6, bob: 0.2 + Math.random() * 0.3, phase: Math.random() * Math.PI * 2 });
    }

    // Drifting snow: cheap Points cloud.
    const snowCount = 220;
    const snowPos = new Float32Array(snowCount * 3);
    const snowSpeed: number[] = [];
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 26;
      snowPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      snowPos[i * 3 + 2] = -1 - Math.random() * 6;
      snowSpeed.push(0.15 + Math.random() * 0.35);
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
    const snow = new THREE.Points(
      snowGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0.9 }),
    );
    scene.add(snow);

    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      const time = t / 1000;
      for (const f of floaters) {
        f.g.rotation.y += f.spin * dt;
        f.g.rotation.x += f.spin * 0.4 * dt;
        f.g.position.y += Math.sin(time * f.bob + f.phase) * 0.0025;
      }
      const pos = snowGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < snowCount; i++) {
        let y = pos.getY(i) - snowSpeed[i] * dt;
        if (y < -7.5) y = 7.5;
        pos.setY(i, y);
        pos.setX(i, pos.getX(i) + Math.sin(time + i) * 0.0006);
      }
      pos.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    if (reduced) {
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(tick);
      const onVis = () => {
        if (document.hidden) cancelAnimationFrame(raf);
        else {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      };
      document.addEventListener("visibilitychange", onVis);
      // Cleanup for the visibility listener is wired below via a flag.
      (mount as unknown as { __vis?: () => void }).__vis = onVis;
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      const vis = (mount as unknown as { __vis?: () => void }).__vis;
      if (vis) document.removeEventListener("visibilitychange", vis);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = (mesh as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
    };
  }, []);

  return <div ref={mountRef} aria-hidden="true" />;
}
