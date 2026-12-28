// Adapted from stage.js in MotionSites' 3d-website-builder skill (MIT License, see LICENSE-motionsites.txt)
import * as THREE from "three";

export interface Frame {
  dt: number;
  time: number;
  pointer: { x: number; y: number };
  reduced: boolean;
  width: number;
  height: number;
}

interface StageOptions {
  canvas: HTMLCanvasElement;
  fov: number;
  maxRatio: number;
  setup: (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) => void;
  frame: (frame: Frame) => void;
  onLost: () => void;
}

/** A small, safe base for a 3D scene: adapts sharpness, sleeps off screen and respects reduced motion. */
export async function createStage({ canvas, fov, maxRatio, setup, frame, onLost }: StageOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let ratio = Math.min(window.devicePixelRatio || 1, maxRatio);
  let width = 0;
  let height = 0;
  let visible = true;
  let stopped = false;
  let raf = 0;
  let last = 0;
  let time = 0;
  let dirty = true;
  let slow = 0;
  let seen = 0;

  const fit = () => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    dirty = true;
  };

  const draw = (dt: number) => {
    const ease = 1 - Math.exp(-dt * 6);
    pointer.x += (pointer.tx - pointer.x) * ease;
    pointer.y += (pointer.ty - pointer.y) * ease;
    frame({ dt, time, pointer, reduced: media.matches, width, height });
    renderer.render(scene, camera);
  };

  // Lowers the sharpness when frames stay slow. It never goes back up, so it cannot flicker.
  const watch = (ms: number) => {
    if (++seen < 40 || ms > 250) return;
    slow = ms > 22 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 30 && ratio > 0.75) {
      ratio = Math.max(0.75, ratio * 0.8);
      slow = 0;
      seen = 0;
      fit();
      draw(0);
    }
  };

  const loop = (now: number) => {
    raf = 0;
    if (!visible || document.hidden || stopped) return;
    const ms = last ? now - last : 16;
    last = now;
    if (media.matches) {
      if (dirty) {
        dirty = false;
        pointer.tx = pointer.ty = 0;
        draw(1);
      }
    } else {
      const dt = Math.min(ms / 1000, 0.05);
      time += dt;
      draw(dt);
      watch(ms);
    }
    raf = requestAnimationFrame(loop);
  };

  const wake = () => {
    if (raf || stopped) return;
    last = 0;
    seen = 0;
    raf = requestAnimationFrame(loop);
  };
  const redraw = () => {
    dirty = true;
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
  };
  const leave = () => {
    pointer.tx = pointer.ty = 0;
  };
  const lost = (event: Event) => {
    event.preventDefault();
    if (stopped) return;
    stopped = true;
    onLost();
  };

  const sizes = new ResizeObserver(() => {
    fit();
    if (width && !stopped) draw(0);
  });
  const views = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    },
    { rootMargin: "100px" }
  );

  const stop = () => {
    stopped = true;
    cancelAnimationFrame(raf);
    sizes.disconnect();
    views.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("scroll", redraw);
    document.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", wake);
    media.removeEventListener("change", redraw);
    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      for (const material of [object.material].flat()) material.dispose();
    });
    renderer.dispose();
  };

  canvas.addEventListener("webglcontextlost", lost);
  setup(renderer, scene, camera);
  fit();

  return {
    camera,
    redraw,
    stop,
    /** Prepares the shaders, draws the first frame and starts the loop. */
    async start() {
      await renderer.compileAsync(scene, camera).catch(() => undefined);
      if (stopped) return false;
      draw(1);
      sizes.observe(canvas);
      views.observe(canvas);
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("scroll", redraw, { passive: true });
      document.addEventListener("pointerleave", leave);
      document.addEventListener("visibilitychange", wake);
      media.addEventListener("change", redraw);
      wake();
      return true;
    },
  };
}

/** Value at p, coming to rest at every key. */
export function keys(p: number, list: [number, number][]) {
  if (p <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) {
    const [end, to] = list[i];
    if (p > end) continue;
    const [start, from] = list[i - 1];
    const t = end === start ? 1 : (p - start) / (end - start);
    return from + (to - from) * t * t * (3 - 2 * t);
  }
  return list[list.length - 1][1];
}
