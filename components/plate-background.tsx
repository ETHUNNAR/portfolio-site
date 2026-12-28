"use client";

import { useEffect, useRef } from "react";

const CELL = 48;
const SPEED = 80; // pixels per second
const TAIL = 180;
const POINTER_RADIUS = 170;
const COPPER = "232, 166, 115";
const TEXT_SELECTOR = "main :is(h1, h2, h3, h4, p, ul, dl)";
const TEXT_MARGIN = 6;
const DIRECTIONS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

interface Runner {
  /** Corners passed so far, oldest first, ending with the hole it left last */
  path: { x: number; y: number }[];
  direction: number;
  /** Distance travelled since the last hole */
  offset: number;
  holesLeft: number;
  /** Seconds to wait before it starts */
  wait: number;
  opacity: number;
}

const randomInt = (max: number) => Math.floor(Math.random() * max);

function createRunner(width: number, height: number, wait: number): Runner {
  return {
    path: [
      {
        x: (randomInt(Math.ceil(width / CELL)) + 0.5) * CELL,
        y: (randomInt(Math.ceil(height / CELL)) + 0.5) * CELL,
      },
    ],
    direction: randomInt(4),
    offset: 0,
    holesLeft: 8 + randomInt(10),
    wait,
    opacity: 0,
  };
}

/**
 * A faint drilled plate behind the page, with copper lines running from hole to hole.
 * The holes are plain CSS, so they stay when the lines are off for reduced motion.
 */
export function PlateBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let runners: Runner[] = [];
    let frame = 0;
    let previous = 0;
    let textBoxes: DOMRect[] = [];
    let measuredAt = -Infinity;
    let measuredScroll = -1;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, active: false };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(6, Math.max(2, Math.round((width * height) / 220000)));
      runners = Array.from({ length: count }, (_, index) =>
        createRunner(width, height, index * 0.9)
      );
    };

    const move = (runner: Runner, seconds: number) => {
      if (runner.wait > 0) {
        runner.wait -= seconds;
        return;
      }
      const ending = runner.holesLeft <= 0;
      runner.opacity = Math.min(1, Math.max(0, runner.opacity + (ending ? -seconds : seconds)));
      runner.offset += SPEED * seconds;

      if (runner.offset >= CELL) {
        runner.offset -= CELL;
        runner.holesLeft -= 1;
        const [dx, dy] = DIRECTIONS[runner.direction];
        const last = runner.path[runner.path.length - 1];
        runner.path.push({ x: last.x + dx * CELL, y: last.y + dy * CELL });
        if (runner.path.length > Math.ceil(TAIL / CELL) + 2) runner.path.shift();
        // Turn left or right now and then, never straight back
        if (Math.random() < 0.3) {
          runner.direction = (runner.direction + (Math.random() < 0.5 ? 1 : 3)) % 4;
        }
      }
    };

    const drawRunner = (runner: Runner) => {
      if (runner.wait > 0 || runner.opacity <= 0) return;
      const [dx, dy] = DIRECTIONS[runner.direction];
      const last = runner.path[runner.path.length - 1];
      let from = { x: last.x + dx * runner.offset, y: last.y + dy * runner.offset };
      const head = from;
      let travelled = 0;

      context.lineWidth = 1.5;
      for (let i = runner.path.length - 1; i >= 0 && travelled < TAIL; i--) {
        const hole = runner.path[i];
        const length = Math.abs(from.x - hole.x) + Math.abs(from.y - hole.y);
        if (length > 0) {
          const start = Math.max(0, 1 - travelled / TAIL);
          const end = Math.max(0, 1 - (travelled + length) / TAIL);
          const gradient = context.createLinearGradient(from.x, from.y, hole.x, hole.y);
          gradient.addColorStop(0, `rgba(${COPPER}, ${0.4 * start * runner.opacity})`);
          gradient.addColorStop(1, `rgba(${COPPER}, ${0.4 * end * runner.opacity})`);
          context.strokeStyle = gradient;
          context.beginPath();
          context.moveTo(from.x, from.y);
          context.lineTo(hole.x, hole.y);
          context.stroke();
        }
        travelled += length;
        const glow = Math.max(0, 1 - travelled / TAIL);
        context.fillStyle = `rgba(${COPPER}, ${0.55 * glow * runner.opacity})`;
        context.beginPath();
        context.arc(hole.x, hole.y, 2.5, 0, Math.PI * 2);
        context.fill();
        from = hole;
      }
      context.fillStyle = `rgba(${COPPER}, ${0.65 * runner.opacity})`;
      context.beginPath();
      context.arc(head.x, head.y, 2, 0, Math.PI * 2);
      context.fill();
    };

    const drawPointer = (seconds: number) => {
      const follow = 1 - Math.exp(-seconds * 8);
      pointer.x += (pointer.targetX - pointer.x) * follow;
      pointer.y += (pointer.targetY - pointer.y) * follow;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * follow;
      if (pointer.strength < 0.01) return;

      const firstColumn = Math.floor((pointer.x - POINTER_RADIUS) / CELL);
      const lastColumn = Math.ceil((pointer.x + POINTER_RADIUS) / CELL);
      const firstRow = Math.floor((pointer.y - POINTER_RADIUS) / CELL);
      const lastRow = Math.ceil((pointer.y + POINTER_RADIUS) / CELL);
      for (let column = firstColumn; column <= lastColumn; column++) {
        for (let row = firstRow; row <= lastRow; row++) {
          const x = (column + 0.5) * CELL;
          const y = (row + 0.5) * CELL;
          const near = 1 - Math.hypot(x - pointer.x, y - pointer.y) / POINTER_RADIUS;
          if (near <= 0) continue;
          context.fillStyle = `rgba(${COPPER}, ${0.5 * near * pointer.strength})`;
          context.beginPath();
          context.arc(x, y, 1.5 + near, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    // A line straight through a sentence reads as crossed out, so fade it behind text
    const fadeBehindText = (time: number) => {
      if (window.scrollY !== measuredScroll || time - measuredAt > 250) {
        measuredScroll = window.scrollY;
        measuredAt = time;
        textBoxes = Array.from(document.querySelectorAll(TEXT_SELECTOR), (element) =>
          element.getBoundingClientRect()
        ).filter((box) => box.bottom > 0 && box.top < height);
      }
      context.beginPath();
      for (const box of textBoxes) {
        context.rect(
          box.left - TEXT_MARGIN,
          box.top - TEXT_MARGIN,
          box.width + TEXT_MARGIN * 2,
          box.height + TEXT_MARGIN * 2
        );
      }
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgba(0, 0, 0, 0.85)";
      context.fill();
      context.globalCompositeOperation = "source-over";
    };

    const draw = (time: number) => {
      // A long gap, such as a hidden tab, should not make the lines jump
      const seconds = Math.min((time - previous) / 1000, 0.05);
      previous = time;
      context.clearRect(0, 0, width, height);
      runners.forEach((runner, index) => {
        move(runner, seconds);
        if (runner.holesLeft <= 0 && runner.opacity <= 0) {
          runners[index] = createRunner(width, height, Math.random() * 2);
        } else {
          drawRunner(runner);
        }
      });
      drawPointer(seconds);
      fadeBehindText(time);
      frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (pointer.strength < 0.01) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      }
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    const resizeObserver = new ResizeObserver(resize);

    const stop = () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      context.clearRect(0, 0, width, height);
    };

    const start = () => {
      stop();
      if (reducedMotion.matches) return;
      resize();
      resizeObserver.observe(canvas);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      previous = performance.now();
      frame = requestAnimationFrame(draw);
    };

    start();
    reducedMotion.addEventListener("change", start);
    return () => {
      reducedMotion.removeEventListener("change", start);
      stop();
    };
  }, []);

  return (
    <div
      className="plate-background pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh print:hidden"
      style={{ backgroundSize: `${CELL}px ${CELL}px` }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
