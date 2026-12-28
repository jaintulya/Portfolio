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
  const [failed, setFailed] = useState(false);
  const name = skill.name;
  return (
    <span className="skill-symbol" aria-hidden="true">
      {failed ? (
        <OfflineLogo name={name} />
      ) : (
        <img src={name === "React" || name === "React Native" ? reactLogo : skill.icon}
          alt="" draggable={false} loading="lazy" onError={() => setFailed(true)} />
      )}
    </span>
  );
}

// A short, damped click. Only create audio after a gesture, and share it across boards.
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

  function play(kind, audible = enabled) {
    if (!audible) return;
    const ctx = prepare();
    if (!ctx) return;
    const [pitch, volume, length] = {
      lift: [780, 0.07, 0.07], tick: [1120, 0.032, 0.038], drop: [510, 0.10, 0.11],
    }[kind];
    const now = ctx.currentTime;
    const click = ctx.createOscillator();
    const gain = ctx.createGain();
    click.type = "triangle";
    click.frequency.setValueAtTime(pitch, now);
    click.frequency.exponentialRampToValueAtTime(pitch * 0.35, now + length);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
    click.connect(gain).connect(ctx.destination);
    click.start(now);
    click.stop(now + length);
  }

  function toggle() {
    setEnabled(!enabled);
    if (!enabled) play("lift", true);
    try { localStorage.setItem("skill-sound", enabled ? "off" : "on"); }
    catch { /* Private browsing may disable storage. */ }
  }

  return { enabled, toggle, prepare: enabled ? prepare : undefined, play };
}

function Engraving({ variant }) {
  return (
    <svg className="skill-engraving" viewBox="0 0 200 150" fill="none" aria-hidden="true"
      preserveAspectRatio="xMaxYMid slice">
      {Array.from({ length: 15 }, (_, i) => (
        <ellipse key={i} cx="175" cy="44" rx="102" ry={32 + i * 2}
          transform={`rotate(${i * 6 + variant * 32} 175 44)`} stroke="currentColor" strokeWidth=".65" />
      ))}
    </svg>
  );
}

function ripple(tile) {
  const origin = tile.getBoundingClientRect();
  for (const logo of tile.closest(".skill-board").querySelectorAll(".skill-symbol")) {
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

function SkillBoard({ group, index, sounds }) {
  const [items, setItems] = useState(() => {
    const names = priority[group.cat] || [];
    return [...names.map(name => group.items.find(item => item.name === name)).filter(Boolean),
      ...group.items.filter(item => !names.includes(item.name))];
  });
  const [picked, setPicked] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const grid = useRef(null);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = grid.current;
    // Horizontal swipes use pan-y. Only a deliberate hold takes over vertical motion.
    function onTouchMove(event) {
      if (gesture.current?.dragging && event.cancelable) event.preventDefault();
    }
    element.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      element.removeEventListener("touchmove", onTouchMove);
      clearTimeout(gesture.current?.timer);
    };
  }, []);

  function swap(from, to, origin) {
    const tiles = grid.current.children;
    const next = items.slice();
    [next[from], next[to]] = [next[to], next[from]];
    setItems(next);
    setPicked(null);
    setAnnouncement(`Swapped ${items[from].name} and ${items[to].name}`);
    sounds.play("drop");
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
    setPicked(picked === slot ? null : slot);
  }

  function lift(g) {
    g.dragging = true;
    suppressClick.current = true;
    setPicked(null);
    g.rects = Array.from(grid.current.children, tile => tile.getBoundingClientRect());
    g.tile.classList.add("is-lifted");
    sounds.play("lift");
  }

  function beginSwipe(g) {
    clearTimeout(g.timer);
    suppressClick.current = true;
    setPicked(null);
    const tiles = Array.from(grid.current.children);
    const row = tiles.filter(tile => tile.offsetTop === g.tile.offsetTop);
    g.swipe = {
      row, first: tiles.indexOf(row[0]), steps: 0, lastX: g.x,
      stride: grid.current.clientWidth / row.length,
    };
  }

  function swipe(g, x) {
    const s = g.swipe;
    const dx = x - s.lastX;
    const direction = Math.sign(dx);
    const count = s.row.length;
    // A short flick advances once. Keep moving to step through the rest of the row.
    const threshold = direction === s.direction ? s.stride * 0.75 : 23;
    if (Math.abs(dx) < threshold || Math.abs(s.steps + direction) >= count) return;
    s.steps += direction;
    s.direction = direction;
    s.lastX = x;
    setItems(current => {
      const next = current.slice();
      for (let i = 0; i < count; i++) {
        next[s.first + (i + direction + count) % count] = current[s.first + i];
      }
      return next;
    });
    sounds.play("tick");
    if (reduced) return;

    // Use fixed slot positions so quick reversals don't accumulate transform offsets.
    s.row.forEach((tile, i) => {
      const source = s.row[i - direction];
      const distance = source
        ? source.offsetLeft - tile.offsetLeft + (source.offsetWidth - tile.offsetWidth) / 2
        : -direction * 14;
      tile.getAnimations().filter(a => a.id === "skill-swipe").forEach(a => a.cancel());
      tile.animate([
        { transform: `translateX(${distance}px) scale(${source ? 0.95 : 0.78})`, opacity: source ? 0.85 : 0.2 },
        { transform: "none", opacity: 1 },
      ], { id: "skill-swipe", duration: 285, easing: "cubic-bezier(.18,.84,.27,1.13)" });
    });
  }

  function start(event, slot) {
    if (event.button !== 0 || !event.isPrimary || gesture.current) return;
    const tile = event.currentTarget;
    const g = { tile, slot, id: event.pointerId, x: event.clientX, y: event.clientY };
    gesture.current = g;
    suppressClick.current = false;
    sounds.prepare?.();
    tile.setPointerCapture(event.pointerId);
    if (event.pointerType === "touch") g.timer = setTimeout(() => lift(g), 260);
  }

  function move(event) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    const dx = event.clientX - g.x;
    const dy = event.clientY - g.y;
    if (g.swipe) {
      swipe(g, event.clientX);
      return;
    }
    if (!g.dragging) {
      if (Math.hypot(dx, dy) < 8) return;
      if (event.pointerType === "touch") {
        if (Math.abs(dx) > Math.abs(dy) * 1.25) {
          beginSwipe(g);
          swipe(g, event.clientX);
        } else {
          finish(event, true);
        }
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
      sounds.play("tick");
    }
  }

  function finish(event, cancel = false) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    clearTimeout(g.timer);
    gesture.current = null;
    if (cancel) suppressClick.current = true;
    if (g.swipe) {
      if (!cancel) swipe(g, event.clientX);
      if (g.swipe.direction) {
        setAnnouncement(`${group.cat} row shifted ${g.swipe.direction > 0 ? "right" : "left"}`);
        if (!cancel) sounds.play("drop");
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
      if (!cancel) sounds.play("drop");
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

  return (
    <section className="skill-board" aria-label={group.cat}>
      <h3><span>0{index + 1}</span>{group.cat}</h3>
      <div ref={grid} className="skill-grid" onKeyDown={event => {
        if (event.key === "Escape") setPicked(null);
      }}>
        {items.map((skill, slot) => (
          <GoldButton key={slot} type="button"
            className={`skill-tile${slot === index % 2 ? " skill-main" : ""}`}
            style={{ "--accent": colors[skill.name] || "var(--ink)" }}
            aria-pressed={picked === slot}
            onPointerDown={event => start(event, slot)}
            onPointerMove={move}
            onPointerCancel={event => finish(event, true)}
            onLostPointerCapture={event => finish(event, true)}
            onPointerUp={event => finish(event)}
            onContextMenu={event => event.preventDefault()}
            onClick={event => tap(event, slot)}>
            {slot < 2 && <Engraving variant={index + slot} />}
            <SkillLogo key={skill.name} skill={skill} />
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
      <p className="skill-hint">Swipe a row, hold to drag or tap two to swap.</p>
      {groups.map((group, index) => (
        <SkillBoard key={group.cat} group={group} index={index} sounds={sounds} />
      ))}
    </div>
  );
}
