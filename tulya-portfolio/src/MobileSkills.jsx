import GoldButton from "./GoldButton";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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

// Tactile mechanical clicks & harmonic settle chime. Shared across boards.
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
      const body = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      body.type = "triangle";
      body.frequency.setValueAtTime(pitch, now);
      body.frequency.exponentialRampToValueAtTime(pitch * 0.44, now + 0.042);
      bodyGain.gain.setValueAtTime(0, now);
      bodyGain.gain.linearRampToValueAtTime(0.05, now + 0.0025);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
      body.connect(bodyGain).connect(ctx.destination);
      body.start(now);
      body.stop(now + 0.045);

      const glint = ctx.createOscillator();
      const glintGain = ctx.createGain();
      glint.type = "sine";
      glint.frequency.setValueAtTime(pitch * 1.98, now);
      glintGain.gain.setValueAtTime(0, now);
      glintGain.gain.linearRampToValueAtTime(0.013, now + 0.002);
      glintGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
      glint.connect(glintGain).connect(ctx.destination);
      glint.start(now);
      glint.stop(now + 0.032);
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
  const board = tile?.closest(".skill-board");
  if (!board) return;
  const origin = tile.getBoundingClientRect();
  for (const logo of board.querySelectorAll(".skill-symbol")) {
    const target = logo.getBoundingClientRect();
    const dx = target.left + target.width / 2 - origin.left - origin.width / 2;
    const dy = target.top + target.height / 2 - origin.top - origin.height / 2;
    const distance = Math.hypot(dx, dy);
    const scale = tile.contains(logo) ? 1.15 : 0.91;
    logo.animate([
      { transform: "none" },
      { transform: `translate(${dx * 0.018}px, ${dy * 0.018}px) scale(${scale})`, offset: 0.35 },
      { transform: "none" },
    ], { duration: 360, delay: distance * 0.45, easing: "ease-out" });
  }
}

function triggerSheen(tile, dir = 1) {
  const sheen = tile?.querySelector(".skill-sheen");
  if (!sheen) return;
  sheen.getAnimations().forEach(a => a.cancel());
  sheen.animate([
    { transform: `translateX(${dir >= 0 ? "-130%" : "130%"})`, opacity: 0.9 },
    { transform: `translateX(${dir >= 0 ? "130%" : "-130%"})`, opacity: 0 },
  ], { duration: 430, easing: "cubic-bezier(.16, 1, .3, 1)" });
}

// Find the immediate adjacent tile in any of the 4 directions (left, right, up, down).
function findNeighbor(rects, slot, dx, dy, touchX) {
  const src = rects[slot];
  if (!src) return -1;
  const cx = src.left + src.width / 2;
  const cy = src.top + src.height / 2;

  if (Math.abs(dx) >= Math.abs(dy)) {
    const dir = Math.sign(dx);
    if (!dir) return -1;
    let best = -1;
    let bestDist = Infinity;
    for (let i = 0; i < rects.length; i++) {
      if (i === slot) continue;
      const r = rects[i];
      const rcy = r.top + r.height / 2;
      if (Math.abs(rcy - cy) > Math.max(src.height, r.height) * 0.48) continue;
      const rcx = r.left + r.width / 2;
      if (dir > 0 && rcx <= cx + 2) continue;
      if (dir < 0 && rcx >= cx - 2) continue;
      const dist = dir > 0 ? r.left - src.right : src.left - r.right;
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    return best;
  }

  const dir = Math.sign(dy);
  if (!dir) return -1;

  // Group tiles into visual rows sorted top-to-bottom.
  const rows = [];
  rects.forEach((r, idx) => {
    const row = rows.find(entry => Math.abs(entry.top - r.top) <= 6);
    if (row) row.indices.push(idx);
    else rows.push({ top: r.top, indices: [idx] });
  });
  rows.sort((a, b) => a.top - b.top);

  const srcRowIdx = rows.findIndex(row => row.indices.includes(slot));
  const targetRow = rows[srcRowIdx + dir];
  if (!targetRow) return -1;

  // Prefer the tile directly above/below the user's thumb X coordinate.
  const probeX = Math.max(src.left + 4, Math.min(src.right - 4, touchX));
  let best = -1;
  let bestScore = Infinity;
  for (const idx of targetRow.indices) {
    const r = rects[idx];
    const edgeGap = probeX < r.left ? r.left - probeX : probeX > r.right ? probeX - r.right : 0;
    const centerDist = Math.abs((r.left + r.right) / 2 - probeX);
    const score = edgeGap * 1000 + centerDist;
    if (score < bestScore) {
      bestScore = score;
      best = idx;
    }
  }
  return best;
}

function flipTile(tile, fromRect, toRect, options = {}) {
  const { duration = 310, easing = "cubic-bezier(.2, 1.14, .3, 1)", zIndex } = options;
  const dx = fromRect.left - toRect.left + (fromRect.width - toRect.width) / 2;
  const dy = fromRect.top - toRect.top + (fromRect.height - toRect.height) / 2;
  const sx = fromRect.width / Math.max(toRect.width, 1);
  const sy = fromRect.height / Math.max(toRect.height, 1);
  tile.getAnimations().filter(a => a.id === "skill-flip").forEach(a => a.cancel());
  const startFrame = {
    transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
  };
  const endFrame = { transform: "none" };
  if (zIndex != null) {
    startFrame.zIndex = zIndex;
    endFrame.zIndex = zIndex;
  }
  tile.animate([startFrame, endFrame], { id: "skill-flip", duration, easing });
}

function SkillBoard({ group, index, sounds }) {
  const [items, setItems] = useState(() => {
    const names = priority[group.cat] || [];
    return [...names.map(name => group.items.find(item => item.name === name)).filter(Boolean),
      ...group.items.filter(item => !names.includes(item.name))];
  });
  const [picked, setPicked] = useState(null);
  const [drag, setDrag] = useState(null); // { slot, skill, startRect, fromTop }
  const [engraveTurn, setEngraveTurn] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  const grid = useRef(null);
  const floatingRef = useRef(null);
  const gesture = useRef(null);
  const pendingFlip = useRef(null);
  const suppressClick = useRef(false);
  const itemsRef = useRef(items);
  const reduced = useReducedMotion();
  const mainSlot = index % 2;

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  // Run queued FLIP animations synchronously after React commits new slot contents, before paint.
  useLayoutEffect(() => {
    const plan = pendingFlip.current;
    if (!plan || !grid.current) return;
    pendingFlip.current = null;
    if (reduced) return;

    const tiles = grid.current.children;
    for (const move of plan.moves) {
      const tile = tiles[move.slot];
      if (!tile) continue;
      const toRect = move.toRect || tile.getBoundingClientRect();
      flipTile(tile, move.fromRect, toRect, move.options);
    }
    if (plan.placeholderSlot != null) {
      const slotEl = tiles[plan.placeholderSlot];
      if (slotEl) {
        slotEl.getAnimations().filter(a => a.id === "skill-flip").forEach(a => a.cancel());
        slotEl.animate([
          { transform: "scale(0.92)", opacity: 0.45 },
          { transform: "none", opacity: 1 },
        ], { id: "skill-flip", duration: 220, easing: "cubic-bezier(.22, 1, .36, 1)" });
      }
    }
    if (plan.rippleSlot != null) {
      ripple(tiles[plan.rippleSlot]);
    }
    if (plan.sheenSlot != null) {
      triggerSheen(tiles[plan.sheenSlot], plan.sheenDir ?? 1);
    }
  }, [items, drag, reduced]);

  useEffect(() => {
    const element = grid.current;
    // Block native scroll while actively gesturing on a tile (4-way swipe or hold-drag).
    function onTouchMove(event) {
      const g = gesture.current;
      if (g && !g.passthroughScroll && event.cancelable) {
        event.preventDefault();
      }
    }
    element.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      element.removeEventListener("touchmove", onTouchMove);
      clearTimeout(gesture.current?.timer);
    };
  }, []);

  function clearPullStyles(animateBack = false) {
    if (!grid.current) return;
    for (const tile of grid.current.children) {
      const prevX = parseFloat(tile.style.getPropertyValue("--pull-tx")) || 0;
      const prevY = parseFloat(tile.style.getPropertyValue("--pull-ty")) || 0;
      tile.style.removeProperty("--pull-tx");
      tile.style.removeProperty("--pull-ty");
      tile.style.removeProperty("--pull-scale");
      tile.classList.remove("is-pulling", "is-swap-target");
      if (animateBack && !reduced && (Math.abs(prevX) > 0.5 || Math.abs(prevY) > 0.5)) {
        tile.animate([
          { transform: `translate3d(${prevX}px, ${prevY}px, 0)` },
          { transform: "none" },
        ], { id: "skill-flip", duration: 220, easing: "cubic-bezier(.22, 1.2, .36, 1)" });
      }
    }
  }

  function swapPair(from, to, customFromRect, customToRect, dirHint = 1) {
    if (from === to || from < 0 || to < 0 || !grid.current) return;
    const tiles = grid.current.children;
    const current = itemsRef.current;
    const rectA = customFromRect || tiles[from].getBoundingClientRect();
    const rectB = customToRect || tiles[to].getBoundingClientRect();

    clearPullStyles(false);

    const next = current.slice();
    [next[from], next[to]] = [next[to], next[from]];

    pendingFlip.current = {
      moves: [
        { slot: from, fromRect: rectB, options: { duration: 330, zIndex: 2 } },
        { slot: to, fromRect: rectA, options: { duration: 330, zIndex: 3 } },
      ],
      rippleSlot: to,
      sheenSlot: from === mainSlot || to === mainSlot ? mainSlot : null,
      sheenDir: dirHint,
    };

    itemsRef.current = next;
    setItems(next);
    setPicked(null);
    if (from === mainSlot || to === mainSlot) setEngraveTurn(v => v + 1);
    setAnnouncement(`Swapped ${current[from].name} and ${current[to].name}`);
    sounds.play("drop");
    haptic([6, 16, 10]);
  }

  function liveReorder(g, targetSlot) {
    const fromSlot = g.dragSlot;
    if (targetSlot === fromSlot || targetSlot < 0 || targetSlot >= g.rects.length) return;

    const current = itemsRef.current;
    const next = current.slice();
    const [moved] = next.splice(fromSlot, 1);
    next.splice(targetSlot, 0, moved);

    // Every tile between fromSlot and targetSlot shifts by 1 slot to open space right under the finger.
    const moves = [];
    if (fromSlot < targetSlot) {
      for (let s = fromSlot; s < targetSlot; s++) {
        moves.push({
          slot: s,
          fromRect: g.rects[s + 1],
          toRect: g.rects[s],
          options: { duration: 280, easing: "cubic-bezier(.2, 1.1, .3, 1)" },
        });
      }
    } else {
      for (let s = targetSlot + 1; s <= fromSlot; s++) {
        moves.push({
          slot: s,
          fromRect: g.rects[s - 1],
          toRect: g.rects[s],
          options: { duration: 280, easing: "cubic-bezier(.2, 1.1, .3, 1)" },
        });
      }
    }

    pendingFlip.current = {
      moves,
      placeholderSlot: targetSlot,
    };

    g.dragSlot = targetSlot;
    g.reorderCombo = (g.reorderCombo || 0) + 1;
    itemsRef.current = next;
    setItems(next);
    setDrag(prev => (prev ? { ...prev, slot: targetSlot } : null));
    sounds.play("tick", { combo: g.reorderCombo - 1 });
    haptic(7);
  }

  function lift(g) {
    g.mode = "drag";
    g.dragSlot = g.slot;
    g.liftX = g.lastX;
    g.liftY = g.lastY;
    g.reorderCombo = 0;
    g.lastMoveTime = 0;
    suppressClick.current = true;
    setPicked(null);
    clearPullStyles(false);

    const startRect = g.rects[g.slot];
    setDrag({
      slot: g.slot,
      skill: itemsRef.current[g.slot],
      startRect,
      fromTop: g.slot < 2,
      isMain: g.slot === mainSlot,
    });
    sounds.play("lift");
    haptic(14);
  }

  function updateFloatingTransform(dx, dy, vx = 0, fromTop = false) {
    const el = floatingRef.current;
    if (!el) return;
    const scale = fromTop ? 0.86 : 1.05;
    const tilt = Math.max(-5, Math.min(5, -1.8 + vx * 3.2));
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale}) rotate(${tilt.toFixed(2)}deg)`;
  }

  function updateSwipePreview(g, dx, dy) {
    const tiles = grid.current?.children;
    if (!tiles) return;
    const neighbor = findNeighbor(g.rects, g.slot, dx, dy, g.x);
    g.neighbor = neighbor;

    // Clear previous target highlight if direction shifted
    for (let i = 0; i < tiles.length; i++) {
      if (i !== g.slot && i !== neighbor) {
        tiles[i].style.removeProperty("--pull-tx");
        tiles[i].style.removeProperty("--pull-ty");
        tiles[i].style.removeProperty("--pull-scale");
        tiles[i].classList.remove("is-swap-target");
      }
    }

    const horizontal = Math.abs(dx) >= Math.abs(dy);
    const axisDelta = horizontal ? dx : dy;
    const srcTile = tiles[g.slot];

    if (neighbor >= 0) {
      const pull = Math.max(-28, Math.min(28, axisDelta * 0.56));
      const tx = horizontal ? pull : dx * 0.14;
      const ty = horizontal ? dy * 0.14 : pull;
      srcTile.classList.add("is-pulling");
      srcTile.style.setProperty("--pull-tx", `${tx.toFixed(1)}px`);
      srcTile.style.setProperty("--pull-ty", `${ty.toFixed(1)}px`);
      srcTile.style.setProperty("--pull-scale", "1.03");

      const targetTile = tiles[neighbor];
      const push = -pull * 0.36;
      targetTile.classList.add("is-swap-target");
      targetTile.style.setProperty("--pull-tx", `${(horizontal ? push : 0).toFixed(1)}px`);
      targetTile.style.setProperty("--pull-ty", `${(horizontal ? 0 : push).toFixed(1)}px`);
      targetTile.style.setProperty("--pull-scale", "0.96");
    } else {
      // Soft elastic wall bump if swiping off the outer edge
      const bump = Math.max(-12, Math.min(12, axisDelta * 0.22));
      srcTile.classList.add("is-pulling");
      srcTile.style.setProperty("--pull-tx", `${(horizontal ? bump : 0).toFixed(1)}px`);
      srcTile.style.setProperty("--pull-ty", `${(horizontal ? 0 : bump).toFixed(1)}px`);
      srcTile.style.setProperty("--pull-scale", "0.98");
    }
  }

  function start(event) {
    if (event.button !== 0 || !event.isPrimary || gesture.current) return;
    const tile = event.target.closest(".skill-tile");
    if (!tile || !grid.current?.contains(tile)) return;
    const slot = Number(tile.dataset.slot);
    if (Number.isNaN(slot)) return;

    const rects = Array.from(grid.current.children, el => el.getBoundingClientRect());
    const g = {
      slot,
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      lastT: event.timeStamp,
      vx: 0,
      vy: 0,
      rects,
      mode: "pending",
      neighbor: -1,
      swapped: false,
      passthroughScroll: false,
    };
    gesture.current = g;
    suppressClick.current = false;
    sounds.prepare?.();

    try { grid.current.setPointerCapture(event.pointerId); } catch { /* Ignore */ }
    g.timer = setTimeout(() => lift(g), 210);
  }

  function move(event) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;

    const dt = Math.max(1, event.timeStamp - g.lastT);
    const stepX = event.clientX - g.lastX;
    const stepY = event.clientY - g.lastY;
    g.vx = g.vx * 0.4 + (stepX / dt) * 0.6;
    g.vy = g.vy * 0.4 + (stepY / dt) * 0.6;
    g.lastX = event.clientX;
    g.lastY = event.clientY;
    g.lastT = event.timeStamp;

    const dx = event.clientX - g.x;
    const dy = event.clientY - g.y;

    if (g.mode === "drag") {
      updateFloatingTransform(event.clientX - g.liftX, event.clientY - g.liftY, g.vx, g.slot < 2);
      // Detect which grid slot the floating card is over and open space live BEFORE release.
      const target = g.rects.findIndex(r =>
        event.clientX >= r.left + 2 && event.clientX <= r.right - 2 &&
        event.clientY >= r.top + 2 && event.clientY <= r.bottom - 2
      );
      if (target >= 0 && target !== g.dragSlot && event.timeStamp - g.lastMoveTime > 55) {
        g.lastMoveTime = event.timeStamp;
        liveReorder(g, target);
      }
      return;
    }

    if (g.swapped) return;

    if (g.mode === "pending") {
      if (Math.hypot(dx, dy) < 8) return;
      clearTimeout(g.timer);
      suppressClick.current = true;

      // If swiping vertically outward past the top or bottom row edge (no neighbor), scroll the page smoothly.
      const initialNeighbor = findNeighbor(g.rects, g.slot, dx, dy, g.x);
      if (Math.abs(dy) > Math.abs(dx) && initialNeighbor === -1) {
        g.mode = "edge-scroll";
        g.passthroughScroll = true;
        window.scrollBy(0, -stepY);
        return;
      }

      g.mode = "swipe";
    }

    if (g.mode === "edge-scroll") {
      window.scrollBy(0, -stepY);
      return;
    }

    if (g.mode === "swipe") {
      updateSwipePreview(g, dx, dy);
      const axisDist = Math.max(Math.abs(dx), Math.abs(dy));
      if (g.neighbor >= 0 && axisDist >= 30) {
        const tiles = grid.current.children;
        const fromRect = tiles[g.slot].getBoundingClientRect();
        const toRect = tiles[g.neighbor].getBoundingClientRect();
        const dirHint = Math.abs(dx) >= Math.abs(dy) ? Math.sign(dx) : 1;
        g.swapped = true;
        swapPair(g.slot, g.neighbor, fromRect, toRect, dirHint);
      }
    }
  }

  function finish(event, cancel = false) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    clearTimeout(g.timer);
    gesture.current = null;

    try {
      if (grid.current?.hasPointerCapture?.(event.pointerId)) {
        grid.current.releasePointerCapture(event.pointerId);
      }
    } catch { /* Already released */ }

    if (cancel) suppressClick.current = true;

    if (g.mode === "drag") {
      const landedSlot = g.dragSlot;
      const fromRect = floatingRef.current?.getBoundingClientRect() || g.rects[landedSlot];
      const toRect = g.rects[landedSlot];
      pendingFlip.current = {
        moves: [
          {
            slot: landedSlot,
            fromRect,
            toRect,
            options: { duration: 290, easing: "cubic-bezier(.2, 1.12, .3, 1)", zIndex: 4 },
          },
        ],
        rippleSlot: cancel ? null : landedSlot,
        sheenSlot: !cancel && landedSlot === mainSlot ? mainSlot : null,
      };
      setDrag(null);
      if (!cancel) {
        if (landedSlot === mainSlot || g.slot === mainSlot) setEngraveTurn(v => v + 1);
        setAnnouncement(`Moved ${itemsRef.current[landedSlot].name}`);
        sounds.play("drop");
        haptic([8, 16, 10]);
      }
      return;
    }

    if (g.mode === "swipe" && !g.swapped) {
      const dx = event.clientX - g.x;
      const dy = event.clientY - g.y;
      const axisDist = Math.max(Math.abs(dx), Math.abs(dy));
      const speed = Math.hypot(g.vx, g.vy);
      if (!cancel && g.neighbor >= 0 && (axisDist >= 15 || speed >= 0.24)) {
        const tiles = grid.current.children;
        const fromRect = tiles[g.slot].getBoundingClientRect();
        const toRect = tiles[g.neighbor].getBoundingClientRect();
        const dirHint = Math.abs(dx) >= Math.abs(dy) ? Math.sign(dx) : 1;
        swapPair(g.slot, g.neighbor, fromRect, toRect, dirHint);
      } else {
        clearPullStyles(true);
      }
      return;
    }

    clearPullStyles(false);
  }

  function tap(event, slot) {
    if (suppressClick.current && event.detail) return;
    if (picked !== null && picked !== slot) {
      swapPair(picked, slot);
      return;
    }
    if (!reduced) ripple(event.currentTarget);
    sounds.play(picked === slot ? "drop" : "lift");
    haptic(8);
    setPicked(picked === slot ? null : slot);
  }

  return (
    <section className="skill-board" aria-label={group.cat}>
      <h3><span>0{index + 1}</span>{group.cat}</h3>
      <div
        ref={grid}
        className={`skill-grid${drag ? " is-reordering" : ""}`}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={event => finish(event, false)}
        onPointerCancel={event => finish(event, true)}
        onLostPointerCapture={event => finish(event, true)}
        onKeyDown={event => {
          if (event.key === "Escape") setPicked(null);
        }}
      >
        {items.map((skill, slot) => {
          const isPlaceholder = drag?.slot === slot;
          return (
            <GoldButton
              key={slot}
              type="button"
              data-slot={slot}
              className={`skill-tile${slot === mainSlot ? " skill-main" : ""}${isPlaceholder ? " is-placeholder" : ""}`}
              style={{ "--accent": colors[skill.name] || "var(--ink)" }}
              aria-pressed={picked === slot}
              onContextMenu={event => event.preventDefault()}
              onClick={event => tap(event, slot)}
            >
              {slot < 2 && <Engraving variant={index + slot} rotation={engraveTurn * 22} />}
              {slot === mainSlot && <span className="skill-sheen" aria-hidden="true" />}
              <SkillLogo skill={skill} />
              <span className="skill-name">{skill.name}</span>
            </GoldButton>
          );
        })}
      </div>

      {drag && typeof document !== "undefined" && createPortal(
        <div
          ref={floatingRef}
          aria-hidden="true"
          className={`skill-tile skill-floating is-lifted${drag.isMain ? " skill-main" : ""}${drag.fromTop ? " skill-floating-top" : ""}`}
          style={{
            "--accent": colors[drag.skill.name] || "var(--ink)",
            left: drag.startRect.left,
            top: drag.startRect.top,
            width: drag.startRect.width,
            height: drag.startRect.height,
          }}
        >
          {drag.fromTop && <Engraving variant={index + (drag.isMain ? mainSlot : 1 - mainSlot)} rotation={engraveTurn * 22} />}
          <SkillLogo skill={drag.skill} />
          <span className="skill-name">{drag.skill.name}</span>
        </div>,
        document.body
      )}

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
      {groups.map((group, index) => (
        <SkillBoard key={group.cat} group={group} index={index} sounds={sounds} />
      ))}
    </div>
  );
}
