import GoldButton from "./GoldButton";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import reactLogo from "./assets/react.svg";

// Reserve the wider rows for featured tools and longer names.
const priority = {
  Frontend: ["React", "Next.js", "JavaScript", "React Native", "Tailwind CSS"],
  Backend: ["MongoDB", "Node.js", "Next.js", "PostgreSQL", "REST APIs"],
  "Tools & Languages": ["Figma", "GitHub", "Postman", "Netlify", "Vercel"],
};

const colors = {
  React: "#60dafb", "Next.js": "#f0ece3", "Node.js": "#80cc68", MongoDB: "#59c66f",
  Figma: "#ff9075", GitHub: "#eee7d9", HTML: "#f67044", CSS: "#5caaff",
  JavaScript: "#f7df1e", Angular: "#ff476c", "Tailwind CSS": "#42d0ed",
  "React Native": "#72caee", PostgreSQL: "#79bada", MySQL: "#8dbed8",
  Redis: "#ff6756", Git: "#f57551", Postman: "#ff874d", Netlify: "#4cd8cd",
  C: "#90c0ed", "C++": "#67abec",
};

const TICK_SCALE = [660, 740, 880, 990, 1175, 1320];

function haptic(pattern) {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
  try { navigator.vibrate(pattern); } catch { /* Unsupported on iOS / blocked */ }
}

function OfflineLogo({ name }) {
  if (name === "Figma") return (
    <svg viewBox="0 0 30 30">
      <path fill="#f24e1e" d="M15 0H10a5 5 0 0 0 0 10h5Z" />
      <path fill="#ff7262" d="M15 0h5a5 5 0 0 1 0 10h-5Z" />
      <path fill="#a259ff" d="M15 10h-5a5 5 0 0 0 0 10h5Z" />
      <circle fill="#1abcfe" cx="20" cy="15" r="5" />
      <path fill="#0acf83" d="M15 20h-5a5 5 0 1 0 5 5Z" />
    </svg>
  );
  if (name === "Next.js") return (
    <svg viewBox="0 0 32 32">
      <circle fill="currentColor" cx="16" cy="16" r="16" />
      <path stroke="#151410" strokeWidth="2.5" fill="none" d="M10 23V9l15 21M22 9v11" />
    </svg>
  );
  if (name === "Node.js") return (
    <svg viewBox="0 0 32 32">
      <path stroke="currentColor" strokeWidth="2" fill="none" d="M16 1 29 8.5v15L16 31 3 23.5v-15Z" />
      <text x="16" y="21" fontSize="14" fontWeight="500" fill="currentColor" textAnchor="middle">JS</text>
    </svg>
  );
  if (name === "MongoDB") return (
    <svg viewBox="0 0 32 32">
      <path fill="currentColor" d="M16 0C17 6 26 9 23 21Q21 27 16 30Q2 19 14 4Z" />
      <path fill="#276d41" d="M16 0Q16 22 15 29L16 32Q18 23 16 0" />
    </svg>
  );
  if (name === "JavaScript") return (
    <svg viewBox="0 0 30 30">
      <rect width="30" height="30" fill="currentColor" />
      <text x="9" y="27" fontSize="16" fontWeight="700" fill="#111">JS</text>
    </svg>
  );
  const initials = {
    "Tailwind CSS": "Tw", PostgreSQL: "Pg", MySQL: "My", "REST APIs": "API", Express: "ex",
  };
  return <span className="skill-initials">{initials[name] || name.replace(/[^A-Z+]/g, "")}</span>;
}

function SkillLogo({ skill }) {
  const [failedName, setFailedName] = useState(null);
  const name = skill.name;
  const failed = failedName === name;
  return (
    <span className="skill-symbol" aria-hidden="true">
      {failed ? (
        <OfflineLogo name={name} />
      ) : (
        <img
          src={name === "React" || name === "React Native" ? reactLogo : skill.icon}
          alt=""
          draggable={false}
          decoding="async"
          onError={() => setFailedName(name)}
        />
      )}
    </span>
  );
}

// Crisp tactile game clicks with combo pitch progression. Shared across boards.
function useSkillSounds() {
  const context = useRef(null);
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem("skill-sound") !== "off"; }
    catch { return true; }
  });

  useEffect(() => () => { context.current?.close(); }, []);

  function prepare() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      const ctx = context.current ??= new Audio();
      if (ctx.state !== "running") ctx.resume().catch(() => {});
      return ctx;
    } catch { return; }
  }

  function play(kind, options = {}) {
    const { combo = 0, force = false } = options;
    if (!enabled && !force) return;
    const ctx = prepare();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === "tick") {
      const pitch = TICK_SCALE[Math.min(combo, TICK_SCALE.length - 1)];
      // Warm tactile mechanical detent
      const body = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      body.type = "triangle";
      body.frequency.setValueAtTime(pitch, now);
      body.frequency.exponentialRampToValueAtTime(pitch * 0.42, now + 0.044);
      bodyGain.gain.setValueAtTime(0, now);
      bodyGain.gain.linearRampToValueAtTime(0.052, now + 0.0025);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.044);
      body.connect(bodyGain).connect(ctx.destination);
      body.start(now);
      body.stop(now + 0.046);

      // Subtle crystalline harmonic glint that rises with combo
      const glint = ctx.createOscillator();
      const glintGain = ctx.createGain();
      glint.type = "sine";
      glint.frequency.setValueAtTime(pitch * 1.98, now);
      glintGain.gain.setValueAtTime(0, now);
      glintGain.gain.linearRampToValueAtTime(0.014, now + 0.002);
      glintGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
      glint.connect(glintGain).connect(ctx.destination);
      glint.start(now);
      glint.stop(now + 0.034);
      return;
    }

    if (kind === "lift") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.068);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.068, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.072);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.074);
      return;
    }

    // "drop" — warm magnetic lock-in thock + soft golden harmonic settle
    const thock = ctx.createOscillator();
    const thockGain = ctx.createGain();
    thock.type = "triangle";
    thock.frequency.setValueAtTime(480, now);
    thock.frequency.exponentialRampToValueAtTime(165, now + 0.095);
    thockGain.gain.setValueAtTime(0, now);
    thockGain.gain.linearRampToValueAtTime(0.088, now + 0.003);
    thockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.098);
    thock.connect(thockGain).connect(ctx.destination);
    thock.start(now);
    thock.stop(now + 0.1);

    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = "sine";
    chime.frequency.setValueAtTime(920, now);
    chime.frequency.exponentialRampToValueAtTime(740, now + 0.085);
    chimeGain.gain.setValueAtTime(0, now);
    chimeGain.gain.linearRampToValueAtTime(0.018, now + 0.004);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.088);
    chime.connect(chimeGain).connect(ctx.destination);
    chime.start(now);
    chime.stop(now + 0.09);
  }

  function toggle() {
    setEnabled(!enabled);
    if (!enabled) play("lift", { force: true });
    try { localStorage.setItem("skill-sound", enabled ? "off" : "on"); }
    catch { /* Private browsing may disable storage. */ }
  }

  return { enabled, toggle, prepare: enabled ? prepare : undefined, play };
}

function Engraving({ variant, rotation = 0 }) {
  return (
    <svg
      className="skill-engraving"
      viewBox="0 0 200 150"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMaxYMid slice"
      style={{ "--engrave-rot": `${rotation}deg` }}
    >
      {Array.from({ length: 15 }, (_, i) => (
        <ellipse key={i} cx="175" cy="44" rx="102" ry={32 + i * 2}
          transform={`rotate(${i * 6 + variant * 32} 175 44)`} stroke="currentColor" strokeWidth=".65" />
      ))}
    </svg>
  );
}

function ripple(tile) {
  const board = tile.closest(".skill-board");
  if (!board) return;
  const origin = tile.getBoundingClientRect();
  for (const logo of board.querySelectorAll(".skill-symbol")) {
    const target = logo.getBoundingClientRect();
    const dx = target.left + target.width / 2 - origin.left - origin.width / 2;
    const dy = target.top + target.height / 2 - origin.top - origin.height / 2;
    const distance = Math.hypot(dx, dy);
    const scale = tile.contains(logo) ? 1.16 : 0.9;
    logo.animate([
      { transform: "none" },
      { transform: `translate(${dx * 0.018}px, ${dy * 0.018}px) scale(${scale})`, offset: 0.35 },
      { transform: "none" },
    ], { duration: 380, delay: distance * 0.48, easing: "ease-out" });
  }
}

function getRowGroups(tiles) {
  const rows = [];
  for (const tile of tiles) {
    const existing = rows.find(r => Math.abs(r[0].offsetTop - tile.offsetTop) <= 3);
    if (existing) existing.push(tile);
    else rows.push([tile]);
  }
  return rows;
}

function SkillBoard({ group, index, sounds }) {
  const [items, setItems] = useState(() => {
    const names = priority[group.cat] || [];
    return [...names.map(name => group.items.find(item => item.name === name)).filter(Boolean),
      ...group.items.filter(item => !names.includes(item.name))];
  });
  const [picked, setPicked] = useState(null);
  const [shiftCount, setShiftCount] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const grid = useRef(null);
  const gesture = useRef(null);
  const coastTimers = useRef([]);
  const suppressClick = useRef(false);
  const reduced = useReducedMotion();
  const mainSlot = index % 2;

  function stopCoast() {
    for (const id of coastTimers.current) clearTimeout(id);
    coastTimers.current = [];
  }

  useEffect(() => {
    const element = grid.current;
    // Vertical page scrolls use pan-y natively; active horizontal swipes & holds lock scroll.
    function onTouchMove(event) {
      if ((gesture.current?.dragging || gesture.current?.swipe) && event.cancelable) {
        event.preventDefault();
      }
    }
    element.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      element.removeEventListener("touchmove", onTouchMove);
      clearTimeout(gesture.current?.timer);
      stopCoast();
    };
  }, []);

  function clearLiveDragOffsets() {
    if (!grid.current) return;
    grid.current.classList.remove("is-swiping");
    for (const tile of grid.current.children) {
      tile.style.removeProperty("--swipe-x");
      tile.style.removeProperty("--swipe-rot");
    }
  }

  function applyLiveDragOffsets(originRowIndex, delta) {
    if (!grid.current || reduced) return;
    const tiles = Array.from(grid.current.children);
    const rows = getRowGroups(tiles);
    const mainOffset = Math.max(-24, Math.min(24, delta * 0.44));
    rows.forEach((row, rIdx) => {
      const dist = Math.abs(rIdx - originRowIndex);
      const factor = dist === 0 ? 1 : dist === 1 ? 0.38 : 0.2;
      const ox = mainOffset * factor;
      const rot = ox * 0.085;
      for (const tile of row) {
        tile.style.setProperty("--swipe-x", `${ox.toFixed(2)}px`);
        tile.style.setProperty("--swipe-rot", `${rot.toFixed(2)}deg`);
      }
    });
  }

  function snapBackOffsets() {
    if (!grid.current) return;
    const tiles = Array.from(grid.current.children);
    for (const tile of tiles) {
      const prevX = parseFloat(tile.style.getPropertyValue("--swipe-x")) || 0;
      const prevRot = parseFloat(tile.style.getPropertyValue("--swipe-rot")) || 0;
      tile.style.removeProperty("--swipe-x");
      tile.style.removeProperty("--swipe-rot");
      if (!reduced && Math.abs(prevX) > 0.5) {
        tile.animate([
          { transform: `translate3d(${prevX}px, 0, 0) rotate(${prevRot}deg)` },
          { transform: "none" },
        ], { id: "skill-swipe", duration: 240, easing: "cubic-bezier(.22, 1.2, .36, 1)" });
      }
    }
    grid.current.classList.remove("is-swiping");
  }

  function stepBoard(direction, originRowIndex = 0, combo = 0, carryOffset = 0) {
    if (!grid.current) return;
    const tiles = Array.from(grid.current.children);
    const count = tiles.length;
    const rows = getRowGroups(tiles);
    const rowOf = new Map();
    rows.forEach((row, rIdx) => {
      for (const tile of row) rowOf.set(tile, rIdx);
    });

    // Clear inline live-drag offsets right before starting the FLIP glide
    for (const tile of tiles) {
      tile.style.removeProperty("--swipe-x");
      tile.style.removeProperty("--swipe-rot");
    }

    setItems(current => {
      const next = current.slice();
      for (let i = 0; i < current.length; i++) {
        next[(i + direction + current.length) % current.length] = current[i];
      }
      return next;
    });
    setShiftCount(c => c + direction);
    sounds.play("tick", { combo });
    haptic(6);

    if (reduced) return;

    tiles.forEach((tile, i) => {
      const prevIdx = (i - direction + count) % count;
      const source = tiles[prevIdx];
      const tileRow = rowOf.get(tile) ?? 0;
      const sourceRow = rowOf.get(source) ?? 0;
      const sameRow = tileRow === sourceRow;
      const delay = Math.abs(tileRow - originRowIndex) * 18;

      tile.getAnimations().filter(a => a.id === "skill-swipe").forEach(a => a.cancel());

      if (sameRow) {
        const dist = Math.abs(tileRow - originRowIndex);
        const rowCarry = carryOffset * (dist === 0 ? 1 : dist === 1 ? 0.38 : 0.2);
        const startX =
          source.offsetLeft - tile.offsetLeft +
          (source.offsetWidth - tile.offsetWidth) / 2 +
          rowCarry;
        const sx = source.offsetWidth / Math.max(tile.offsetWidth, 1);
        tile.animate([
          {
            transform: `translate3d(${startX.toFixed(1)}px, 0, 0) scaleX(${sx.toFixed(3)}) scaleY(0.95) rotate(${(-direction * 1.9).toFixed(2)}deg)`,
          },
          { transform: "none" },
        ], {
          id: "skill-swipe",
          duration: 310,
          delay,
          easing: "cubic-bezier(.2, 1.16, .34, 1)",
          fill: "backwards",
        });
      } else {
        // Crossed row boundary: glide cleanly in from the leading edge of the new row
        const dist = Math.abs(tileRow - originRowIndex);
        const rowCarry = carryOffset * (dist === 0 ? 1 : dist === 1 ? 0.38 : 0.2);
        const enterX = -direction * 28 + rowCarry * 0.35;
        tile.animate([
          {
            transform: `translate3d(${enterX.toFixed(1)}px, 0, 0) scale(0.86) rotate(${(-direction * 3).toFixed(2)}deg)`,
            opacity: 0.3,
          },
          { transform: "none", opacity: 1 },
        ], {
          id: "skill-swipe",
          duration: 325,
          delay,
          easing: "cubic-bezier(.2, 1.15, .34, 1)",
          fill: "backwards",
        });
      }
    });

    // Spotlight hero card tactile pop + subtle golden sheen sweep
    const mainTile = tiles[mainSlot];
    if (mainTile) {
      const logo = mainTile.querySelector(".skill-symbol");
      if (logo) {
        logo.getAnimations().filter(a => a.id === "skill-pop").forEach(a => a.cancel());
        logo.animate([
          { transform: "scale(0.82)" },
          { transform: "scale(1.12)", offset: 0.48 },
          { transform: "none" },
        ], { id: "skill-pop", duration: 340, easing: "cubic-bezier(.22, 1, .36, 1)" });
      }
      const sheen = mainTile.querySelector(".skill-sheen");
      if (sheen) {
        sheen.getAnimations().forEach(a => a.cancel());
        sheen.animate([
          { transform: `translateX(${direction > 0 ? "-130%" : "130%"})`, opacity: 0.9 },
          { transform: `translateX(${direction > 0 ? "130%" : "-130%"})`, opacity: 0 },
        ], { duration: 440, easing: "cubic-bezier(.16, 1, .3, 1)" });
      }
    }
  }

  function swap(from, to, origin) {
    const tiles = grid.current.children;
    const next = items.slice();
    [next[from], next[to]] = [next[to], next[from]];
    setItems(next);
    setPicked(null);
    setAnnouncement(`Swapped ${items[from].name} and ${items[to].name}`);
    sounds.play("drop");
    haptic([8, 18, 10]);
    if (reduced) return;

    // The grid slots stay in place. Animate their new contents from the old positions.
    const a = tiles[from].getBoundingClientRect();
    const b = tiles[to].getBoundingClientRect();
    function snap(tile, start, end) {
      const x = start.left - end.left + (start.width - end.width) / 2;
      const y = start.top - end.top + (start.height - end.height) / 2;
      tile.animate([
        { transform: `translate(${x}px, ${y}px) scale(${start.width / end.width}, ${start.height / end.height})` },
        { transform: "none" },
      ], { duration: 360, easing: "cubic-bezier(.2,.9,.25,1.17)" });
    }
    snap(tiles[from], b, a);
    snap(tiles[to], origin || a, b);
    ripple(tiles[to]);
  }

  function tap(event, slot) {
    if (suppressClick.current && event.detail) return;
    if (picked !== null && picked !== slot) {
      swap(picked, slot);
      return;
    }
    if (!reduced) ripple(event.currentTarget);
    sounds.play(picked === slot ? "drop" : "lift");
    haptic(8);
    setPicked(picked === slot ? null : slot);
  }

  function lift(g) {
    g.dragging = true;
    suppressClick.current = true;
    setPicked(null);
    g.rects = Array.from(grid.current.children, tile => tile.getBoundingClientRect());
    g.tile.classList.add("is-lifted");
    sounds.play("lift");
    haptic(12);
  }

  function beginSwipe(g) {
    clearTimeout(g.timer);
    suppressClick.current = true;
    setPicked(null);
    const tiles = Array.from(grid.current.children);
    const rows = getRowGroups(tiles);
    const rowIndex = Math.max(0, rows.findIndex(r => r.includes(g.tile)));
    grid.current.classList.add("is-swiping");
    g.swipe = {
      rowIndex,
      anchorX: g.x,
      combo: 0,
      lastDir: 0,
    };
  }

  function updateSwipe(g, x) {
    const s = g.swipe;
    const delta = x - s.anchorX;
    const direction = Math.sign(delta);
    // Snappy first detent (22px), then smooth rhythmic ratcheting every 52px with no step cap
    const threshold = s.combo === 0 ? 22 : direction === s.lastDir ? 52 : 24;

    if (Math.abs(delta) >= threshold) {
      const carry = Math.max(-24, Math.min(24, delta * 0.44));
      s.anchorX = x;
      s.lastDir = direction;
      const comboIdx = s.combo;
      s.combo += 1;
      stepBoard(direction, s.rowIndex, comboIdx, carry);
    } else {
      applyLiveDragOffsets(s.rowIndex, delta);
    }
  }

  function computeVelocity(samples, now) {
    // Keep velocity window fresh (last ~90ms)
    const cutoff = now - 95;
    let first = samples[0];
    for (let i = samples.length - 1; i >= 0; i--) {
      if (samples[i].t <= cutoff) {
        first = samples[i];
        break;
      }
      first = samples[i];
    }
    const last = samples[samples.length - 1];
    const dt = last.t - first.t;
    if (dt < 8) return 0;
    return (last.x - first.x) / dt; // px/ms
  }

  function start(event, slot) {
    if (event.button !== 0 || !event.isPrimary || gesture.current) return;
    stopCoast();
    const tile = event.currentTarget;
    const now = event.timeStamp;
    const g = {
      tile,
      slot,
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      samples: [{ x: event.clientX, t: now }],
    };
    gesture.current = g;
    suppressClick.current = false;
    sounds.prepare?.();
    try { tile.setPointerCapture(event.pointerId); } catch { /* Ignore capture rejection */ }
    g.timer = setTimeout(() => lift(g), 250);
  }

  function move(event) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    const now = event.timeStamp;
    g.samples.push({ x: event.clientX, t: now });
    if (g.samples.length > 8) g.samples.shift();

    const dx = event.clientX - g.x;
    const dy = event.clientY - g.y;

    if (g.swipe) {
      updateSwipe(g, event.clientX);
      return;
    }

    if (!g.dragging) {
      if (Math.hypot(dx, dy) < 7) return;
      clearTimeout(g.timer);
      // Generous horizontal angle so natural thumb swipes work effortlessly
      if (Math.abs(dx) >= Math.abs(dy) * 0.92) {
        beginSwipe(g);
        updateSwipe(g, event.clientX);
        return;
      }
      if (event.pointerType === "touch") {
        // Yield immediately to native smooth vertical scroll
        finish(event, true);
        return;
      }
      lift(g);
    }

    g.tile.style.translate = `${dx}px ${dy}px`;
    const target = g.rects.findIndex(r => event.clientX >= r.left && event.clientX <= r.right &&
      event.clientY >= r.top && event.clientY <= r.bottom);
    if (target === g.target) return;
    grid.current.children[g.target]?.classList.remove("is-target");
    g.target = target;
    if (target >= 0 && target !== g.slot) {
      grid.current.children[target].classList.add("is-target");
      sounds.play("tick", { combo: 2 });
      haptic(6);
    }
  }

  function finish(event, cancel = false) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    clearTimeout(g.timer);
    gesture.current = null;
    try {
      if (g.tile.hasPointerCapture?.(event.pointerId)) {
        g.tile.releasePointerCapture(event.pointerId);
      }
    } catch { /* Already released */ }

    if (cancel) suppressClick.current = true;

    if (g.swipe) {
      const s = g.swipe;
      const now = event.timeStamp;
      const vx = cancel ? 0 : computeVelocity(g.samples, now);
      const residual = event.clientX - s.anchorX;

      if (!cancel) {
        const absV = Math.abs(vx);
        let extraSteps = reduced ? 0 : absV >= 1.55 ? 3 : absV >= 1.0 ? 2 : absV >= 0.56 ? 1 : 0;
        const coastDir = Math.sign(vx || s.lastDir || residual);
        const carry = Math.max(-24, Math.min(24, residual * 0.44));

        // Guarantee a light, fast thumb flick always advances at least once,
        // and carry forward momentum seamlessly instead of bouncing back first.
        if (s.combo === 0 && (Math.abs(residual) >= 14 || absV >= 0.22)) {
          const dir = Math.sign(vx || residual);
          s.lastDir = dir;
          s.combo = 1;
          stepBoard(dir, s.rowIndex, 0, carry);
        } else if (extraSteps > 0 && coastDir !== 0) {
          s.lastDir = coastDir;
          stepBoard(coastDir, s.rowIndex, s.combo, carry);
          s.combo += 1;
          extraSteps -= 1;
        } else {
          snapBackOffsets();
        }

        // Momentum flick coasting — like spinning a satisfying game dial
        if (extraSteps > 0 && coastDir !== 0) {
          clearLiveDragOffsets();
          const delays = [105, 240, 415];
          for (let step = 0; step < extraSteps; step++) {
            const comboIdx = s.combo + step;
            const id = setTimeout(() => {
              stepBoard(coastDir, s.rowIndex, comboIdx, 0);
            }, delays[step]);
            coastTimers.current.push(id);
          }
          const settleId = setTimeout(() => {
            sounds.play("drop");
            haptic(8);
          }, delays[extraSteps - 1] + 95);
          coastTimers.current.push(settleId);
        } else if (s.combo > 0) {
          clearLiveDragOffsets();
          const settleId = setTimeout(() => {
            sounds.play("drop");
          }, 75);
          coastTimers.current.push(settleId);
        }

        if (s.lastDir) {
          setAnnouncement(`${group.cat} cycled ${s.lastDir > 0 ? "right" : "left"}`);
        }
      } else {
        snapBackOffsets();
      }
      return;
    }

    if (!g.dragging) return;
    const origin = g.tile.getBoundingClientRect();
    g.tile.style.removeProperty("translate");
    g.tile.classList.remove("is-lifted");
    grid.current.children[g.target]?.classList.remove("is-target");
    if (!cancel && g.target >= 0 && g.target !== g.slot) {
      swap(g.slot, g.target, origin);
    } else {
      if (!cancel) {
        sounds.play("drop");
        haptic(8);
      }
      if (!reduced) {
        const home = g.tile.getBoundingClientRect();
        const x = origin.left - home.left;
        const y = origin.top - home.top;
        g.tile.animate([
          { translate: `${x}px ${y}px`, zIndex: 3 },
          { translate: "0px 0px", zIndex: 3 },
        ], { duration: 300, easing: "cubic-bezier(.2,.85,.3,1.15)" });
        if (!cancel) ripple(g.tile);
      }
    }
  }

  const activePip = ((shiftCount % items.length) + items.length) % items.length;

  return (
    <section className="skill-board" aria-label={group.cat}>
      <div className="skill-board-head">
        <h3><span>0{index + 1}</span>{group.cat}</h3>
        <div className="skill-pips" aria-hidden="true">
          {items.map((_, pipIdx) => (
            <span
              key={pipIdx}
              className={`skill-pip${pipIdx === activePip ? " is-active" : ""}`}
            />
          ))}
        </div>
      </div>
      <div ref={grid} className="skill-grid" onKeyDown={event => {
        if (event.key === "Escape") setPicked(null);
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepBoard(1, 0, 0);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepBoard(-1, 0, 0);
        }
      }}>
        {items.map((skill, slot) => (
          <GoldButton key={slot} type="button"
            className={`skill-tile${slot === mainSlot ? " skill-main" : ""}`}
            style={{ "--accent": colors[skill.name] || "var(--ink)" }}
            aria-pressed={picked === slot}
            onPointerDown={event => start(event, slot)}
            onPointerMove={move}
            onPointerCancel={event => finish(event, true)}
            onLostPointerCapture={event => finish(event, true)}
            onPointerUp={event => finish(event)}
            onContextMenu={event => event.preventDefault()}
            onClick={event => tap(event, slot)}>
            {slot < 2 && <Engraving variant={index + slot} rotation={shiftCount * 22} />}
            {slot === mainSlot && <span className="skill-sheen" aria-hidden="true" />}
            <SkillLogo skill={skill} />
            <span className="skill-name">{skill.name}</span>
          </GoldButton>
        ))}
      </div>
      <span className="skill-status" role="status">{announcement}</span>
    </section>
  );
}

export default function MobileSkills({ groups, children }) {
  const sounds = useSkillSounds();
  return (
    <div className="mobile-skills">
      <div className="skills-intro">
        {children}
        <GoldButton className="skill-sound" type="button" aria-label="Skill sounds"
          aria-pressed={sounds.enabled} onClick={sounds.toggle}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 9h4l5-4v14l-5-4H3Z" />
            <path d={sounds.enabled ? "M16 8q4 4 0 8M19 5q7 7 0 14" : "M16 10l5 5m0-5-5 5"} />
          </svg>
          Sound {sounds.enabled ? "on" : "off"}
        </GoldButton>
      </div>
      <p className="skill-hint">Swipe to cycle · hold to drag · tap two to swap.</p>
      {groups.map((group, index) => (
        <SkillBoard key={group.cat} group={group} index={index} sounds={sounds} />
      ))}
    </div>
  );
}
