import { useEffect, useRef } from "react";
import { useMotionValueEvent, useReducedMotion, useSpring } from "framer-motion";

const pull = { stiffness: 220, damping: 18, mass: 0.6 };

// Keep the spring independent of the transforms used by menus and carousels.
export default function GoldButton({
  as, ref, className = "", children, forceFill = false, ...props
}) {
  const Control = as || "button";
  const localRef = useRef(null);
  const target = ref || localRef;
  const reduced = useReducedMotion();
  const x = useSpring(0, pull);
  const y = useSpring(0, pull);
  useMotionValueEvent(x, "change", v => target.current?.style.setProperty("--pull-x", v + "px"));
  useMotionValueEvent(y, "change", v => target.current?.style.setProperty("--pull-y", v + "px"));

  useEffect(() => {
    if (forceFill || props.disabled || reduced) {
      x.set(0);
      y.set(0);
    }
  }, [forceFill, props.disabled, reduced, x, y]);

  function setOrigin(event) {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = Math.min(rect.width, Math.max(0, event.clientX - rect.left));
    const py = Math.min(rect.height, Math.max(0, event.clientY - rect.top));
    el.style.setProperty("--fill-origin", `${px}px ${py}px`);
  }

  function move(event) {
    props.onPointerMove?.(event);
    if (reduced || forceFill || props.disabled || event.buttons || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - rect.left - rect.width / 2;
    const dy = event.clientY - rect.top - rect.height / 2;
    x.set(Math.max(-10, Math.min(10, dx * 0.22)));
    y.set(Math.max(-8, Math.min(8, dy * 0.28)));
  }

  function leave(event) {
    if (event.pointerType !== "touch") setOrigin(event);
    delete event.currentTarget.dataset.goldHover;
    x.set(0);
    y.set(0);
  }

  return (
    <Control {...props} ref={target} className={`gold-button ${className}`}
      data-gold-open={forceFill || undefined}
      onPointerDown={event => {
        if (event.pointerType === "touch" && !props.disabled) setOrigin(event);
        props.onPointerDown?.(event);
      }}
      onPointerEnter={event => {
        props.onPointerEnter?.(event);
        if (event.pointerType === "touch" || props.disabled) return;
        setOrigin(event);
        event.currentTarget.dataset.goldHover = "";
      }}
      onPointerMove={move}
      onPointerLeave={event => {
        leave(event);
        props.onPointerLeave?.(event);
      }}
      onPointerCancel={event => {
        leave(event);
        props.onPointerCancel?.(event);
      }}>
      {children != null && <span className="gold-label">{children}</span>}
    </Control>
  );
}
