import * as THREE from "three";
import { createParts, createRoom } from "./model";
import { createStage, keys } from "./stage";

const FOV = 26;
/** World units that fill the height of the screen */
const VIEW = 10;

/** Height of the menu on phones, in pixels */
const MENU = 64;

/** When each part goes in-house, from the top down */
const HANDOVER = [0.48, 0.535, 0.59, 0.645];

interface MachineOptions {
  canvas: HTMLCanvasElement;
  /** The tall section that is scrolled through */
  story: HTMLElement;
  stage: HTMLElement;
  /** The opening text, which the machine must stay clear of on phones */
  opening: HTMLElement;
  labels: HTMLElement[];
  onLost: () => void;
}

export async function createMachine({ canvas, story, stage, opening, labels, onLost }: MachineOptions) {
  const parts = createParts();
  const machine = new THREE.Group();
  const spin = new THREE.Group();
  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 1, 32).translate(0, -0.5, 0),
    new THREE.MeshStandardMaterial({ color: "#c77d4e", emissive: "#d06c34", emissiveIntensity: 1.1 })
  );
  const glow = new THREE.PointLight("#f0924e", 0, 9, 1.6);
  const corner = new THREE.Vector3();
  const drag = { active: false, x: 0, angle: 0, speed: 0 };
  let progress = -1;

  machine.add(spin);
  spin.add(rod, glow, ...parts.map((part) => part.group));

  const base = await createStage({
    canvas,
    fov: FOV,
    maxRatio: 1.75,
    onLost,
    setup(renderer, scene, camera) {
      renderer.toneMappingExposure = 1.05;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      camera.position.z = VIEW / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));

      scene.environment = createRoom(renderer);
      scene.environmentIntensity = 0.62;

      const key = new THREE.DirectionalLight("#fff0e4", 2.1);
      key.position.set(-4, 8, 7);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.normalBias = 0.03;
      key.shadow.radius = 4;
      Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5.5, bottom: -5.5, near: 1, far: 22 });
      const rim = new THREE.DirectionalLight("#f0a46c", 2.2);
      rim.position.set(7, 1, -5);
      const fill = new THREE.DirectionalLight("#fff3ea", 1.5);
      fill.position.set(2, 0.5, 9);
      scene.add(machine, key, rim, fill);
    },
    frame({ dt, time, pointer, reduced, width, height }) {
      const box = story.getBoundingClientRect();
      const target = THREE.MathUtils.clamp(-box.top / Math.max(1, box.height - height), 0, 1);
      progress = progress < 0 || reduced ? target : progress + (target - progress) * (1 - Math.exp(-dt * 8));
      const p = progress;

      const portrait = width < height * 0.95;
      const across = VIEW * (width / height);
      const apart = keys(p, [[0.3, 0], [0.45, 1], [0.72, 1], [0.86, 0]]);
      const idle = reduced ? 0 : 1;

      // Place and size: beside the text on wide screens, above it on phones
      if (portrait) {
        const fit = Math.min(1, across / 4.6);
        // The closed machine fills the room between the menu and the opening text
        const unit = VIEW / height;
        const room = Math.max(120, opening.offsetTop - MENU) * unit;
        const size = Math.min(0.7 * fit, room / 5.3);
        const middle = VIEW / 2 - MENU * unit - room / 2;
        machine.position.x = keys(p, [[0.3, 0], [0.45, -0.75 * fit], [0.72, -0.75 * fit], [0.86, 0]]);
        machine.position.y = keys(p, [[0.3, middle], [0.45, 2.05], [0.72, 2.05], [0.86, middle]]);
        machine.scale.setScalar(keys(p, [[0.3, size], [0.45, 0.45 * fit], [0.72, 0.45 * fit], [0.86, size]]));
      } else {
        const fit = Math.min(1, across / 14.5);
        machine.position.x = across * keys(p, [[0, 0.215], [0.24, 0.2], [0.3, 0.2], [0.45, 0.135], [0.72, 0.135], [0.86, 0.2]]);
        machine.position.y = keys(p, [[0, -0.1], [0.3, 0]]);
        machine.scale.setScalar(fit * keys(p, [[0, 1.28], [0.24, 1.12], [0.3, 1.12], [0.45, 0.94], [0.72, 0.94], [0.86, 1.22]]));
      }
      machine.position.y += Math.sin(time * 0.9) * 0.05 * idle;

      // Dragging turns it and lets go softly; scrolling on brings it back
      if (!drag.active) {
        drag.angle += drag.speed * dt;
        drag.speed *= Math.exp(-dt * 3);
        if (Math.abs(target - progress) > 0.002) drag.angle *= Math.exp(-dt * 3);
      }
      machine.rotation.x = keys(p, [[0, 0.82], [0.24, 0.42], [0.3, 0.42], [0.45, 0.5], [0.72, 0.5], [0.86, 0.66]]) + pointer.y * 0.05;
      spin.rotation.y =
        keys(p, [[0, -0.62], [0.24, 0.5], [0.3, 0.5], [0.45, -0.785], [0.72, -0.785], [0.86, -0.42], [1, -0.55]]) +
        pointer.x * 0.12 +
        Math.sin(time * 0.5) * 0.03 * idle +
        drag.angle;

      let rodEnd = 0;
      let lit = 0;
      parts.forEach((part, index) => {
        const start = HANDOVER[index];
        const owned = keys(p, [[0.1, 1], [0.22, 0], [start, 0], [start + 0.05, 1]]);
        part.group.position.y = THREE.MathUtils.lerp(part.closed, part.open, apart) + Math.sin(time * 1.1 + index) * 0.025 * apart * idle;
        part.setOwned(owned);
        lit += owned / parts.length;
        if (p > 0.4) rodEnd = Math.max(rodEnd, keys(p, [[start, index / 4], [start + 0.05, (index + 1) / 4]]));
      });

      // One light runs down through the parts as they are taken over
      const top = parts[0].group.position.y - 0.1;
      const bottom = parts[3].group.position.y;
      rod.position.y = top;
      rod.scale.y = Math.max(0.001, (top - bottom) * rodEnd);
      rod.visible = apart > 0.01 && rodEnd > 0.001;
      glow.position.y = top - ((top - bottom) * rodEnd) / 2;
      glow.intensity = 26 * rodEnd * apart;
      stage.style.setProperty("--lit", lit.toFixed(3));

      const moment = p < 0.13 ? "0" : p < 0.35 ? "1" : p < 0.75 ? "2" : "3";
      if (stage.dataset.moment !== moment) stage.dataset.moment = moment;

      // Labels follow the right-hand corner of their part
      const showLabels = p > 0.42 && p < 0.75;
      if (apart > 0) {
        machine.updateMatrixWorld();
        parts.forEach((part, index) => {
          let x = -Infinity;
          let y = 0;
          for (let i = 0; i < 4; i++) {
            corner.set(i & 1 ? 1.68 : -1.68, 0, i & 2 ? 1.68 : -1.68);
            part.group.localToWorld(corner).project(base.camera);
            if (corner.x > x) {
              x = corner.x;
              y = corner.y;
            }
          }
          labels[index].style.transform = `translate(${((x + 1) / 2) * width}px, ${((1 - y) / 2) * height}px)`;
          labels[index].dataset.owned = String(p > HANDOVER[index] + 0.03);
        });
      }
      stage.dataset.labels = String(showLabels);
    },
  });

  const down = (event: PointerEvent) => {
    drag.active = true;
    drag.x = event.clientX;
    drag.speed = 0;
    canvas.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent) => {
    if (!drag.active) return;
    const turn = (event.clientX - drag.x) * 0.008;
    drag.x = event.clientX;
    drag.angle += turn;
    drag.speed = THREE.MathUtils.clamp(turn * 40, -5, 5);
    base.redraw();
  };
  const up = () => {
    drag.active = false;
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  return {
    start: base.start,
    stop() {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      base.stop();
    },
  };
}
