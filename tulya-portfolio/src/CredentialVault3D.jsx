import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import { useModalScrollLock } from "./modalScrollLock";
import { useSlideshow } from "./useSlideshow";

const AnimatedImage = motion.img;

const VAULT_CSS = `
.vault-btn {
  font-synthesis: none;
}
.vault-btn:hover {
  opacity: 1 !important;
  transform: translateY(-1px) !important;
}
`;

function FlipIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <path
        d="M2.75 8a5.25 5.25 0 0 1 9.05-3.62L13.25 5.8M13.25 2.6v3.2h-3.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.25 8a5.25 5.25 0 0 1-9.05 3.62L2.75 10.2M2.75 13.4v-3.2h3.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <path
        d="M9.75 2.75h3.5v3.5M13.25 2.75L8.9 7.1M6.25 13.25h-3.5v-3.5M2.75 13.25L7.1 8.9"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function wrapSignedDelta(rawDelta, total) {
  if (total <= 0) return 0;
  let d = rawDelta % total;
  if (d > total / 2) d -= total;
  if (d < -total / 2) d += total;
  return d;
}

function wrapIndex(idx, total) {
  if (total <= 0) return 0;
  return ((Math.round(idx) % total) + total) % total;
}

function VaultLightbox({ cert, isMobile, onClose }) {
  const [imgIndex, setImgIndex] = useSlideshow(cert.imgs);
  useModalScrollLock(onClose);

  if (typeof document === "undefined") return null;

  const images = cert.imgs?.length ? cert.imgs : cert.img ? [cert.img] : [];
  const currentSrc = images[imgIndex] || cert.img;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99990,
        background: "rgba(13,12,10,0.94)",
        backdropFilter: "blur(16px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "1rem" : "1.75rem",
      }}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: "100%",
          maxWidth: 880,
          background: "var(--bg)",
          border: "1px solid rgba(201,168,76,0.28)",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 30px 90px rgba(0,0,0,0.75)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            padding: isMobile ? "10px 14px" : "12px 18px",
            borderBottom: "1px solid var(--rule)",
            background: "var(--bg2)",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: isMobile ? "1.08rem" : "1.28rem",
                color: "var(--gold)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {cert.name}
            </div>
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.6rem",
                letterSpacing: "0.12em",
                color: "var(--ink3)",
                textTransform: "uppercase",
              }}
            >
              {cert.org} · {cert.year}
            </div>
          </div>

          <button
            type="button"
            className="vault-btn"
            data-cur
            onClick={onClose}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.66rem",
              fontWeight: 400,
              letterSpacing: "0.12em",
              color: "var(--ink2)",
              background: "rgba(240,236,227,0.03)",
              border: "1px solid var(--rule)",
              padding: "6px 14px",
              borderRadius: 5,
              cursor: "pointer",
              flexShrink: 0,
              textTransform: "uppercase",
            }}
          >
            Close ×
          </button>
        </div>

        <div
          style={{
            padding: isMobile ? "0.9rem" : "1.75rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            background:
              "radial-gradient(circle at center, rgba(201,168,76,0.05) 0%, var(--bg2) 75%)",
          }}
        >
          <AnimatedImage
            key={currentSrc}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={currentSrc}
            alt={cert.name}
            style={{
              maxWidth: "100%",
              maxHeight: isMobile ? "62vh" : "70vh",
              objectFit: "contain",
              borderRadius: 6,
              border: "1px solid rgba(240,236,227,0.1)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            }}
          />

          {images.length > 1 && (
            <div style={{ display: "flex", gap: 8 }}>
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="vault-btn"
                  data-cur
                  aria-label={`View image ${idx + 1}`}
                  onClick={() => setImgIndex(idx)}
                  style={{
                    width: idx === imgIndex ? 22 : 8,
                    height: 6,
                    borderRadius: 99,
                    border: "none",
                    background:
                      idx === imgIndex ? "var(--gold)" : "rgba(240,236,227,0.25)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

/**
 * Pure analog 3D monolith — ZERO discrete boolean style jumps during rotation!
 * Uses smooth C∞ azimuth spacing so adjacent cards at d = ±0.5 never overlap when zIndex swaps.
 */
const VaultMonolith = React.memo(function VaultMonolith({
  cert,
  index,
  total,
  rotation,
  isCardFlipped,
  isMobile,
  inView,
  reducedMotion,
  onCardEnter,
  onCardLeave,
  onCardClick,
}) {
  const [imgIndex] = useSlideshow(
    cert.imgs,
    inView && !isCardFlipped && !reducedMotion
  );
  const src = cert.imgs?.length ? cert.imgs[imgIndex] : cert.img;

  // Native 1:1 dimensions sized so d = ±0.5 has zero horizontal overlap (no zIndex swap pop!)
  const cardW = isMobile ? 222 : 362;
  const cardH = isMobile ? 160 : 260;

  const computePose = (rot) => {
    const d = wrapSignedDelta(index - rot, total);
    const halfN = Math.max(1, total / 2);
    const u = d / halfN; // [-1, 1]

    // C∞ smooth periodic azimuth expansion around front center so cards glide apart cleanly
    const k1 = isMobile
      ? total > 10 ? 0.82 : 0.42
      : total > 10 ? 0.68 : 0.34;
    const k2 = isMobile
      ? total > 10 ? 0.24 : 0.1
      : total > 10 ? 0.22 : 0.08;
    const phi =
      u * Math.PI + k1 * Math.sin(u * Math.PI) + k2 * Math.sin(2 * u * Math.PI);

    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi); // +1 at front center, -1 at back crown
    const depthNorm = (cosP + 1) * 0.5; // 1 at front, 0 at back

    const radiusX = isMobile
      ? total > 10 ? 236 : 210
      : total > 10 ? 515 : 465;

    const x = sinP * radiusX;
    const y = cosP * (isMobile ? 38 : 58) - (isMobile ? 4 : 6);
    // z <= 0 everywhere: 0px at front (1:1 crisp), receding smoothly to back crown
    const z = (cosP - 1) * (isMobile ? 150 : 245);

    const rotY = -sinP * (isMobile ? 32 : 30);
    const rotX = -(1 - depthNorm) * 5.5;
    const rotZ = -sinP * 1.8 * (1 - depthNorm * 0.7);
    const scale = (isMobile ? 0.78 : 0.82) + depthNorm * (isMobile ? 0.22 : 0.18);

    return { x, y, z, rotX, rotY, rotZ, scale, cosP, depthNorm };
  };

  const transform = useTransform(rotation, (rot) => {
    const p = computePose(rot);
    return `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, ${p.z.toFixed(2)}px) rotateY(${p.rotY.toFixed(2)}deg) rotateX(${p.rotX.toFixed(2)}deg) rotateZ(${p.rotZ.toFixed(2)}deg) scale(${p.scale.toFixed(4)})`;
  });

  const cardOpacity = useTransform(rotation, (rot) => {
    const p = computePose(rot);
    return 0.56 + p.depthNorm * 0.44;
  });

  // Continuous analog gold border glow peaking smoothly at front center — zero boolean snap!
  const focusRingOpacity = useTransform(rotation, (rot) => {
    const p = computePose(rot);
    return Math.pow(p.depthNorm, 8);
  });

  const zIndex = useTransform(rotation, (rot) => {
    const p = computePose(rot);
    return Math.round((p.cosP + 2) * 200);
  });

  return (
    <motion.div
      data-cur
      onMouseEnter={() => onCardEnter(index)}
      onMouseLeave={() => onCardLeave(index)}
      onClick={(e) => {
        e.stopPropagation();
        onCardClick(index);
      }}
      style={{
        position: "absolute",
        left: "50%",
        top: "44%",
        width: cardW,
        height: cardH,
        marginLeft: -cardW / 2,
        marginTop: -cardH / 2,
        transform,
        opacity: cardOpacity,
        zIndex,
        transformStyle: "preserve-3d",
        cursor: "pointer",
      }}
    >
      {/* Stationary transparent hit-plane so 90° mid-flip zero-width never triggers a false mouseleave */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.001)",
          zIndex: 5,
        }}
      />

      {/* 180-degree 3D Flip Slab */}
      <motion.div
        animate={{ rotateY: isCardFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 125, damping: 20, mass: 0.95 }}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          pointerEvents: "none",
        }}
      >
        {/* ─── FRONT FACE: PURE UNOBSTRUCTED CERTIFICATE ─── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "rotateY(0deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            borderRadius: 10,
            overflow: "hidden",
            background: "#12100d",
            border: "1px solid rgba(240,236,227,0.16)",
            boxShadow: "0 20px 48px rgba(0,0,0,0.62)",
          }}
        >
          <img
            src={src}
            alt={cert.name}
            loading="lazy"
            draggable={false}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              userSelect: "none",
              pointerEvents: "none",
            }}
          />

          {/* Smooth analog gold rim highlight (always mounted, never pops/flickers!) */}
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 10,
              border: "1px solid rgba(201,168,76,0.62)",
              boxShadow: "inset 0 0 18px rgba(201,168,76,0.10)",
              opacity: focusRingOpacity,
              pointerEvents: "none",
            }}
          />
        </div>

        {/* ─── BACK FACE: CLEAN ENGRAVED 3D DOSSIER (CLICK OPENS FULL CERTIFICATE) ─── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            borderRadius: 10,
            padding: isMobile ? "12px 13px" : "18px 20px",
            background:
              "radial-gradient(circle at 85% 15%, rgba(201,168,76,0.13), transparent 55%), linear-gradient(145deg, #191611 0%, #0e0d0a 65%, #16130e 100%)",
            border: "1px solid rgba(201,168,76,0.55)",
            boxShadow: "0 24px 55px rgba(0,0,0,0.75)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            overflow: "hidden",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: isMobile ? 6 : 9,
                marginBottom: isMobile ? 6 : 10,
                borderBottom: "1px solid rgba(201,168,76,0.18)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: isMobile ? "0.52rem" : "0.6rem",
                  letterSpacing: "0.14em",
                  color: "var(--ink3)",
                  textTransform: "uppercase",
                }}
              >
                {cert.cat}
              </span>
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: isMobile ? "0.52rem" : "0.6rem",
                  letterSpacing: "0.12em",
                  color: "var(--gold)",
                }}
              >
                {cert.year}
              </span>
            </div>

            <h4
              style={{
                fontFamily: "var(--serif)",
                fontSize: isMobile ? "1.05rem" : "1.42rem",
                fontWeight: 400,
                color: "var(--ink)",
                lineHeight: 1.15,
                marginBottom: 4,
              }}
            >
              {cert.name}
            </h4>

            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: isMobile ? "0.52rem" : "0.6rem",
                letterSpacing: "0.06em",
                color: "var(--gold)",
                marginBottom: isMobile ? 6 : 10,
              }}
            >
              {cert.org}
            </div>

            <p
              style={{
                fontFamily: "var(--serif)",
                fontStyle: "italic",
                fontSize: isMobile ? "0.76rem" : "0.9rem",
                lineHeight: 1.45,
                color: "var(--ink2)",
                display: "-webkit-box",
                WebkitLineClamp: isMobile ? 2 : 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {cert.desc}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: isMobile ? 6 : 8,
              borderTop: "1px solid rgba(240,236,227,0.08)",
              fontFamily: "var(--mono)",
              fontSize: isMobile ? "0.5rem" : "0.58rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--gold)",
            }}
          >
            <span>Click to open certificate</span>
            <ExpandIcon />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

export default function CredentialVault3D({ certs, isMobile, autoOrbit }) {
  const total = certs.length;
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { amount: 0.15 });
  const reducedMotion = useReducedMotion();

  const [frontIndex, setFrontIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState(0);
  const [isSpinningManual, setIsSpinningManual] = useState(false);

  // Hover tracking ONLY on actual cards — never on empty upper/middle space!
  const [hoveredCardIdx, setHoveredCardIdx] = useState(null);
  const hoveredCardRef = useRef(null);

  // `isStopped`: true when carousel velocity is effectively zero and not dragging/coasting
  const [isStopped, setIsStopped] = useState(!autoOrbit);
  const isStoppedRef = useRef(!autoOrbit);

  // Manual flip toggle (from bottom panel button, useful on touch phones)
  const [manualFlipped, setManualFlipped] = useState(false);
  const [modalCert, setModalCert] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const rotation = useMotionValue(0);
  const animRef = useRef(null);
  const manualActiveRef = useRef(false);
  const orbitVelocityRef = useRef(0);
  const frontIndexRef = useRef(0);

  const astrolabeRotate = useTransform(rotation, (r) =>
    total > 0 ? -(r / total) * 360 : 0
  );

  useEffect(() => {
    if (total <= 0) return;
    const unsub = rotation.on("change", (latest) => {
      const idx = wrapIndex(latest, total);
      if (frontIndexRef.current !== idx) {
        frontIndexRef.current = idx;
        setFrontIndex(idx);
        setManualFlipped(false);
      }
      if (!manualActiveRef.current) {
        setSettledIndex((prev) => (prev !== idx ? idx : prev));
      }
    });
    return unsub;
  }, [rotation, total]);

  const animateToTarget = (targetSlot, { waitUntilStopForText = true } = {}) => {
    if (animRef.current) animRef.current.stop();
    orbitVelocityRef.current = 0;

    const landedIdx = wrapIndex(targetSlot, total);

    if (reducedMotion || Math.abs(rotation.get() - targetSlot) < 0.004) {
      manualActiveRef.current = false;
      setIsSpinningManual(false);
      rotation.set(targetSlot);
      setSettledIndex(landedIdx);
      isStoppedRef.current = true;
      setIsStopped(true);
      return;
    }

    if (waitUntilStopForText) {
      manualActiveRef.current = true;
      setIsSpinningManual(true);
    }
    isStoppedRef.current = false;
    setIsStopped(false);

    animRef.current = animate(rotation, targetSlot, {
      type: "spring",
      stiffness: 74,
      damping: 20,
      mass: 1.06,
      restDelta: 0.003,
      restSpeed: 0.015,
      onComplete: () => {
        manualActiveRef.current = false;
        setIsSpinningManual(false);
        setSettledIndex(landedIdx);
        isStoppedRef.current = true;
        setIsStopped(true);
      },
    });
  };

  // Respond cleanly when `autoOrbit` prop toggles from the top filter bar
  const prevAutoOrbitRef = useRef(autoOrbit);
  useEffect(() => {
    if (prevAutoOrbitRef.current === autoOrbit) return;
    prevAutoOrbitRef.current = autoOrbit;

    if (!autoOrbit) {
      // Settle smoothly onto nearest front card when turned OFF
      const nearest = Math.round(rotation.get());
      animateToTarget(nearest, { waitUntilStopForText: true });
    } else {
      if (animRef.current) animRef.current.stop();
      manualActiveRef.current = false;
      setIsSpinningManual(false);
      setManualFlipped(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoOrbit]);

  const stepBy = (deltaSlots) => {
    const currentBase = Math.round(rotation.get());
    setManualFlipped(false);
    animateToTarget(currentBase + deltaSlots, { waitUntilStopForText: true });
  };

  const handleCardEnter = React.useCallback((idx) => {
    hoveredCardRef.current = idx;
    setHoveredCardIdx(idx);
  }, []);

  const handleCardLeave = React.useCallback((idx) => {
    if (hoveredCardRef.current === idx) {
      hoveredCardRef.current = null;
      setHoveredCardIdx(null);
    }
  }, []);

  // Continuous silky-smooth ongoing Auto-Orbit — pauses ONLY when hovering an actual card!
  useEffect(() => {
    if (!inView || reducedMotion || total <= 1) return;

    let rafId;
    let lastTime = 0;
    const TARGET_SPEED = 0.25; // calm, continuous flow

    const tick = (now) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;

      const isCardHovered = hoveredCardRef.current !== null;

      const shouldRun =
        autoOrbit &&
        !isCardHovered &&
        !isDragging &&
        !manualFlipped &&
        !modalCert &&
        !manualActiveRef.current;

      const desiredVel = shouldRun ? TARGET_SPEED : 0;
      const easeFactor = 1 - Math.exp(-dt * (shouldRun ? 3.0 : 8.0));
      orbitVelocityRef.current += (desiredVel - orbitVelocityRef.current) * easeFactor;

      const velMag = Math.abs(orbitVelocityRef.current);

      if (velMag > 0.002 && !isDragging && !manualActiveRef.current) {
        rotation.set(rotation.get() + orbitVelocityRef.current * dt);
        if (isStoppedRef.current) {
          isStoppedRef.current = false;
          setIsStopped(false);
        }
      } else if (!isDragging && !manualActiveRef.current) {
        orbitVelocityRef.current = 0;
        // If hovering the main front card caused a mid-slot stop, gently glide it into clean front alignment
        if (isCardHovered && hoveredCardRef.current === frontIndexRef.current) {
          const curr = rotation.get();
          const nearest = Math.round(curr);
          const diff = nearest - curr;
          if (Math.abs(diff) > 0.003) {
            rotation.set(curr + diff * Math.min(1, dt * 9));
          } else {
            if (Math.abs(diff) > 0) rotation.set(nearest);
            if (!isStoppedRef.current) {
              isStoppedRef.current = true;
              setIsStopped(true);
            }
          }
        } else if (!isStoppedRef.current) {
          isStoppedRef.current = true;
          setIsStopped(true);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    inView,
    autoOrbit,
    isDragging,
    manualFlipped,
    modalCert,
    reducedMotion,
    total,
    rotation,
  ]);

  // Pointer / touch drag with smooth lerp & directional lock (preserves vertical page scroll on phone)
  const justDraggedRef = useRef(false);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    lock: null,
    startX: 0,
    startY: 0,
    startRot: 0,
    targetRot: 0,
    samples: [],
  });

  useEffect(() => {
    if (!isDragging) return;
    let rafId;
    const followDrag = () => {
      if (dragRef.current.active && dragRef.current.lock === "x") {
        const curr = rotation.get();
        const next = curr + (dragRef.current.targetRot - curr) * 0.28;
        rotation.set(next);
      }
      rafId = requestAnimationFrame(followDrag);
    };
    rafId = requestAnimationFrame(followDrag);
    return () => cancelAnimationFrame(rafId);
  }, [isDragging, rotation]);

  const pxPerSlot = isMobile ? 74 : 112;

  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const currRot = rotation.get();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      lock: null,
      startX: e.clientX,
      startY: e.clientY,
      startRot: currRot,
      targetRot: currRot,
      samples: [{ x: e.clientX, t: e.timeStamp }],
    };
  };

  const handlePointerMove = (e) => {
    const st = dragRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (!st.lock) {
      if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        st.lock = "y";
        st.active = false;
        return;
      }
      st.lock = "x";
      justDraggedRef.current = true;
      manualActiveRef.current = true;
      orbitVelocityRef.current = 0;
      isStoppedRef.current = false;
      setIsStopped(false);
      setIsSpinningManual(true);
      setIsDragging(true);
      setManualFlipped(false);
      if (animRef.current) animRef.current.stop();
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture errors
      }
    }

    if (st.lock === "x") {
      st.samples.push({ x: e.clientX, t: e.timeStamp });
      if (st.samples.length > 6) st.samples.shift();
      st.targetRot = st.startRot - dx / pxPerSlot;
    }
  };

  const handlePointerFinish = (e) => {
    const st = dragRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;
    const wasLockedX = st.lock === "x";
    st.active = false;
    st.lock = null;

    if (wasLockedX) {
      setIsDragging(false);
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }

      const samples = st.samples;
      let vx = 0;
      if (samples.length >= 2) {
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dt = Math.max(1, last.t - first.t);
        if (e.timeStamp - last.t < 120) {
          vx = (last.x - first.x) / dt;
        }
      }
      const projected = st.targetRot - (vx * 220) / pxPerSlot;
      animateToTarget(Math.round(projected), { waitUntilStopForText: true });
      setTimeout(() => {
        justDraggedRef.current = false;
      }, 80);
    }
  };

  const handleCardClick = React.useCallback(
    (idx) => {
      if (idx === frontIndexRef.current) {
        setModalCert(certs[idx]);
      } else {
        const curr = rotation.get();
        const currMod = ((curr % total) + total) % total;
        const delta = wrapSignedDelta(idx - currMod, total);
        setManualFlipped(false);
        animateToTarget(Math.round(curr + delta), { waitUntilStopForText: true });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [certs, total]
  );

  if (total === 0) return null;

  const displayedCert = certs[settledIndex] || certs[0];
  const frontCert = certs[frontIndex] || certs[0];

  // Flip ONLY happens on the main front card AND ONLY when the carousel is stopped!
  const isMainCardHoverFlipped =
    !isMobile &&
    isStopped &&
    !isDragging &&
    !isSpinningManual &&
    hoveredCardIdx === frontIndex;

  const isFrontFlipped = manualFlipped || isMainCardHoverFlipped;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: isMobile ? "1rem" : "1.5rem" }}>
      <style>{VAULT_CSS}</style>

      {/* ─── 3D ORBITAL STAGE (EMPTY SPACE DOES NOT STOP CAROUSEL; ONLY CARDS DO) ─── */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-label="3D Interactive Credentials Vault"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            stepBy(-1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            stepBy(1);
          } else if (e.key === "f" || e.key === "F") {
            e.preventDefault();
            setManualFlipped((v) => !v);
          } else if (e.key === "Enter" && frontCert) {
            e.preventDefault();
            setModalCert(frontCert);
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerFinish}
        onPointerCancel={handlePointerFinish}
        onClickCapture={(e) => {
          if (justDraggedRef.current) {
            e.stopPropagation();
            e.preventDefault();
            justDraggedRef.current = false;
          }
        }}
        style={{
          position: "relative",
          width: "100%",
          height: isMobile ? 310 : 455,
          perspective: isMobile ? 1100 : 1500,
          perspectiveOrigin: "50% 38%",
          touchAction: "pan-y",
          userSelect: "none",
          WebkitUserSelect: "none",
          cursor: isDragging ? "grabbing" : "grab",
          outline: "none",
          overflow: "visible",
        }}
      >
        {/* Soft Ambient Stage Glow */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "54%",
            width: isMobile ? 280 : 640,
            height: isMobile ? 155 : 260,
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, rgba(201,168,76,0.02) 45%, transparent 72%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Subtle 3D Rotating Architectural Ring Floor */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "56%",
            width: isMobile ? 330 : 860,
            height: isMobile ? 330 : 860,
            marginLeft: isMobile ? -165 : -430,
            marginTop: isMobile ? -165 : -430,
            transform: "perspective(1100px) rotateX(75deg)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          <motion.div
            style={{
              width: "100%",
              height: "100%",
              rotate: astrolabeRotate,
              borderRadius: "50%",
              border: "1px dashed rgba(201,168,76,0.16)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "16%",
                borderRadius: "50%",
                border: "1px solid rgba(240,236,227,0.06)",
              }}
            />
          </motion.div>
        </div>

        {/* Orbiting 3D Certificates */}
        {certs.map((cert, i) => (
          <VaultMonolith
            key={`${cert.cat}-${cert.name}-${i}`}
            cert={cert}
            index={i}
            total={total}
            rotation={rotation}
            isCardFlipped={i === frontIndex && isFrontFlipped}
            isMobile={isMobile}
            inView={inView}
            reducedMotion={reducedMotion}
            onCardEnter={handleCardEnter}
            onCardLeave={handleCardLeave}
            onCardClick={handleCardClick}
          />
        ))}
      </div>

      {/* ─── CLEAN DOSSIER PANEL ─── */}
      <div
        style={{
          maxWidth: 880,
          width: "100%",
          margin: "0 auto",
          background: "rgba(22, 20, 16, 0.86)",
          border: "1px solid rgba(240,236,227,0.09)",
          borderRadius: 12,
          padding: isMobile ? "1.15rem 1.05rem" : "1.45rem 1.9rem",
          boxShadow: "0 18px 44px rgba(0,0,0,0.38)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "stretch" : "center",
            justifyContent: "space-between",
            gap: isMobile ? "1.1rem" : "2rem",
          }}
        >
          {/* Settled Credential Details (stable min-height prevents vertical jump) */}
          <div
            style={{
              flex: 1,
              minWidth: 0,
              minHeight: isMobile ? 96 : 92,
              display: "flex",
              alignItems: "center",
              opacity: isDragging || isSpinningManual ? 0.52 : 1,
              transition: "opacity 0.25s ease",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${displayedCert.cat}-${displayedCert.name}-${settledIndex}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ width: "100%" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "0.55rem",
                    marginBottom: "0.35rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.58rem",
                      letterSpacing: "0.14em",
                      color: "var(--gold)",
                      textTransform: "uppercase",
                    }}
                  >
                    {displayedCert.cat}
                  </span>
                  <span style={{ color: "rgba(240,236,227,0.18)" }}>·</span>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.58rem",
                      letterSpacing: "0.1em",
                      color: "var(--ink3)",
                      textTransform: "uppercase",
                    }}
                  >
                    {displayedCert.org} · {displayedCert.year}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: isMobile ? "1.35rem" : "1.72rem",
                    fontWeight: 400,
                    color: "var(--ink)",
                    lineHeight: 1.15,
                    marginBottom: "0.35rem",
                  }}
                >
                  {displayedCert.name}
                </h3>

                <p
                  style={{
                    fontFamily: "var(--serif)",
                    fontStyle: "italic",
                    fontSize: isMobile ? "0.88rem" : "0.96rem",
                    lineHeight: 1.52,
                    color: "var(--ink2)",
                    maxWidth: 580,
                  }}
                >
                  {displayedCert.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Crisp Vector Action Buttons */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: isMobile ? "space-between" : "flex-end",
              gap: "0.55rem",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button
                type="button"
                className="vault-btn"
                data-cur
                aria-label="Previous credential"
                onClick={() => stepBy(-1)}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  border: "1px solid var(--rule)",
                  background: "rgba(240,236,227,0.025)",
                  color: "var(--ink2)",
                  fontFamily: "var(--mono)",
                  fontSize: "0.85rem",
                  fontWeight: 400,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ←
              </button>
              <button
                type="button"
                className="vault-btn"
                data-cur
                aria-label="Next credential"
                onClick={() => stepBy(1)}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  border: "1px solid var(--rule)",
                  background: "rgba(240,236,227,0.025)",
                  color: "var(--ink2)",
                  fontFamily: "var(--mono)",
                  fontSize: "0.85rem",
                  fontWeight: 400,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                →
              </button>
            </div>

            <button
              type="button"
              className="vault-btn"
              data-cur
              onClick={() => setManualFlipped((v) => !v)}
              style={{
                height: 38,
                padding: "0 14px",
                borderRadius: 8,
                border: `1px solid ${isFrontFlipped ? "rgba(201,168,76,0.55)" : "rgba(240,236,227,0.16)"}`,
                background: isFrontFlipped ? "rgba(201,168,76,0.12)" : "rgba(240,236,227,0.025)",
                color: isFrontFlipped ? "var(--gold)" : "var(--ink)",
                fontFamily: "var(--mono)",
                fontSize: "0.66rem",
                fontWeight: 400,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                transition: "border-color 0.25s ease, background 0.25s ease, color 0.25s ease",
              }}
            >
              <FlipIcon />
              <span>{isFrontFlipped ? "Front" : "Flip"}</span>
            </button>

            <button
              type="button"
              className="vault-btn"
              data-cur
              onClick={() => setModalCert(frontCert)}
              style={{
                height: 38,
                padding: isMobile ? "0 14px" : "0 17px",
                borderRadius: 8,
                border: "1px solid var(--gold)",
                background: "var(--gold)",
                color: "#0d0c0a",
                fontFamily: "var(--mono)",
                fontSize: "0.66rem",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                transition: "background 0.25s ease, border-color 0.25s ease",
              }}
            >
              <ExpandIcon />
              <span>Certificate</span>
            </button>
          </div>
        </div>
      </div>

      {/* ─── FULL-RES CERTIFICATE LIGHTBOX ─── */}
      <AnimatePresence>
        {modalCert && (
          <VaultLightbox
            cert={modalCert}
            isMobile={isMobile}
            onClose={() => setModalCert(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
