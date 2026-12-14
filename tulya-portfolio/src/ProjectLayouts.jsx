import { useState, useRef, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useModalScrollLock } from "./modalScrollLock";

/**
 * PROJECT ITEM COMPONENT
 * Implements alternating layout, independent 2s screenshot carousel, and scroll-synced bidirectional animations.
 */
export function ProjectItem({ project, index, isMobile, onPlayVideo }) {
  const containerRef = useRef(null);
  const [imgHover, setImgHover] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

  const images = useMemo(
    () => (project.imgs?.length ? project.imgs : project.img ? [project.img] : []),
    [project.imgs, project.img]
  );

  useEffect(() => {
    if (images.length <= 1 || imgHover) return undefined;
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [images.length, imgHover]);

  useEffect(() => {
    if (images.length <= 1) return undefined;
    const preloaded = images.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    return () => {
      preloaded.length = 0;
    };
  }, [images]);

  const safeIndex = images.length ? imgIndex % images.length : 0;
  const currentSrc = images[safeIndex];
  const primaryLink = project.live || project.repo || null;
  
  // Scroll tracking for entry/exit animations (non-preset offset avoids ViewTimeline clipping)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.99", "end 0.01"]
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  // Entrance & Exit animations mapping
  // 0 (Bottom) -> 0.16 (Center Focus) -> 0.84 (End Focus) -> 1 (Top)
  const opacity = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [0, 1, 1, 0]);
  const scale = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [0.92, 1, 1, 0.92]);
  
  // Lateral slide based on side (gentle and smooth)
  const isRight = index % 2 !== 0;
  const xOffset = isRight ? 45 : -45;
  
  // Bidirectional sliding: Comes gently from side, stays center, exits opposite side
  const x = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [xOffset, 0, 0, -xOffset]);
  const reverseX = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [-xOffset, 0, 0, xOffset]);

  // Gentle Parallax for image
  const yParallax = useTransform(smoothProgress, [0, 1], [-14, 14]);

  const handleImageClick = () => {
    if (primaryLink) window.open(primaryLink, "_blank", "noopener,noreferrer");
  };

  const techBadges = project.tech || [];

  return (
    <motion.section
      ref={containerRef}
      style={{
        opacity,
        scale,
        minHeight: isMobile ? "auto" : "90vh",
        display: "flex",
        flexDirection: isMobile ? "column" : (isRight ? "row-reverse" : "row"),
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "4rem 1.5rem" : "6rem 5rem",
        gap: isMobile ? "2.5rem" : "5.5rem",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* BACKGROUND GRADIENT SHIFT */}
      <motion.div 
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at ${isRight ? '85%' : '15%'} 50%, rgba(201,169,110,0.04) 0%, transparent 75%)`,
          zIndex: -1
        }}
      />

      {/* IMAGE SIDE */}
      <motion.div 
        style={{ 
          flex: 1, 
          width: "100%", 
          x: isMobile ? 0 : x,
          position: "relative"
        }}
      >
        <div 
          onMouseEnter={() => setImgHover(true)}
          onMouseLeave={() => setImgHover(false)}
          onClick={handleImageClick}
          style={{ 
            position: "relative", 
            overflow: "hidden", 
            borderRadius: 14, 
            border: "1px solid rgba(240,236,227,0.1)",
            background: project.isPortrait
              ? "radial-gradient(circle at center, rgba(201,168,76,0.08) 0%, var(--bg2) 72%)"
              : "var(--bg2)",
            boxShadow: imgHover ? "0 30px 60px rgba(0,0,0,0.6)" : "0 20px 40px rgba(0,0,0,0.4)",
            cursor: primaryLink ? "pointer" : "default",
            transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
            aspectRatio: project.cropTop ? "unset" : "16 / 9",
            height: project.cropTop ? "450px" : "auto",
            width: "100%",
          }}
        >
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              y: project.cat === "UI/UX Lab" ? 0 : yParallax,
            }}
          >
            <AnimatePresence initial={false} mode="sync">
              {currentSrc && (
                project.isPortrait ? (
                  <motion.div
                    key={currentSrc}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.015 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "4% 6%",
                    }}
                  >
                    <img
                      src={currentSrc}
                      alt={`${project.name} screenshot ${safeIndex + 1}`}
                      loading={images.length > 1 ? "eager" : "lazy"}
                      decoding="async"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        width: "auto",
                        height: "100%",
                        objectFit: "contain",
                        borderRadius: 12,
                        border: "1px solid rgba(240,236,227,0.14)",
                        boxShadow: "0 16px 40px rgba(0,0,0,0.55)",
                        display: "block",
                        filter: imgHover ? "brightness(0.3) contrast(1.08)" : "brightness(0.96) contrast(1.05)",
                        transition: "filter 0.4s ease",
                      }}
                    />
                  </motion.div>
                ) : (
                  <motion.img 
                    key={currentSrc}
                    src={currentSrc} 
                    alt={`${project.name} screenshot ${safeIndex + 1}`}
                    loading={images.length > 1 ? "eager" : "lazy"}
                    decoding="async"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    style={{ 
                      position: "absolute",
                      inset: 0,
                      width: "100%", 
                      height: "100%", 
                      objectFit: project.cropTop ? "cover" : "contain",
                      objectPosition: project.cropTop ? "top" : "center",
                      display: "block",
                      filter: imgHover ? "brightness(0.3) contrast(1.1)" : "brightness(0.94) contrast(1.06)",
                      transition: "filter 0.4s ease",
                    }}
                  />
                )
              )}
            </AnimatePresence>
          </motion.div>
          
          {/* IMAGE HOVER OVERLAY */}
          {primaryLink && (
            <div style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: imgHover ? 1 : 0,
              transform: imgHover ? "translateY(0)" : "translateY(15px)",
              transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              pointerEvents: "none",
              zIndex: 2,
            }}>
              <div style={{
                background: "rgba(201, 168, 76, 0.1)",
                backdropFilter: "blur(8px)",
                border: "1px solid var(--gold)",
                padding: "14px 28px",
                borderRadius: 4,
                fontFamily: "var(--mono)",
                fontSize: "0.75rem",
                color: "var(--gold)",
                letterSpacing: "0.2em",
                fontWeight: 600,
                textTransform: "uppercase"
              }}>
                {project.live ? "View Project ↗" : "View GitHub ↗"}
              </div>
            </div>
          )}

          {images.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "absolute",
                bottom: 12,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 10px",
                borderRadius: 20,
                background: "rgba(13,12,10,0.65)",
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(240,236,227,0.1)",
                zIndex: 4,
              }}
            >
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`View screenshot ${i + 1} of ${images.length}`}
                  onClick={() => setImgIndex(i)}
                  data-cur
                  style={{
                    width: i === safeIndex ? 16 : 6,
                    height: 5,
                    borderRadius: 999,
                    border: "none",
                    padding: 0,
                    background: i === safeIndex ? "var(--gold)" : "rgba(240,236,227,0.35)",
                    cursor: "pointer",
                    transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                />
              ))}
            </div>
          )}

          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 60%, rgba(13,12,10,0.3))",
            pointerEvents: "none",
            opacity: imgHover ? 0 : 1,
            transition: "opacity 0.6s"
          }} />
        </div>
      </motion.div>

      {/* CONTENT SIDE */}
      <motion.div 
        style={{ 
          flex: 1, 
          width: "100%", 
          x: isMobile ? 0 : reverseX,
          textAlign: isMobile ? "left" : (isRight ? "right" : "left"),
          display: "flex",
          flexDirection: "column",
          alignItems: isMobile ? "flex-start" : (isRight ? "flex-end" : "flex-start")
        }}
      >
        <span style={{ 
          fontFamily: "var(--mono)", 
          fontSize: "0.75rem", 
          color: "var(--gold)", 
          letterSpacing: "0.3em", 
          textTransform: "uppercase",
          marginBottom: "1rem" 
        }}>
          {project.year} // project {project.n}
        </span>
        
        <h2 style={{ 
          fontFamily: "var(--serif)", 
          fontSize: "clamp(2.5rem, 6vw, 5rem)", 
          color: "var(--ink)", 
          lineHeight: 1,
          marginBottom: "1.5rem" 
        }}>
          {project.name}
        </h2>
        
        <p style={{ 
          fontFamily: "var(--serif)", 
          fontSize: "1.1rem", 
          lineHeight: 1.7, 
          color: "var(--ink2)", 
          maxWidth: 500,
          marginBottom: "2rem",
          fontStyle: "italic"
        }}>
          {project.desc}
        </p>

        {/* TECH STACK */}
        {techBadges.length > 0 && (
          <div style={{ 
            display: "flex", 
            flexWrap: "wrap", 
            gap: "0.8rem", 
            marginBottom: "2.5rem",
            justifyContent: isMobile ? "flex-start" : (isRight ? "flex-end" : "flex-start")
          }}>
            {techBadges.map(t => (
              <span key={t} style={{
                fontFamily: "var(--mono)",
                fontSize: "0.65rem",
                padding: "6px 12px",
                border: "1px solid var(--rule)",
                borderRadius: 4,
                color: "var(--ink3)"
              }}>{t}</span>
            ))}
          </div>
        )}

        {/* BUTTONS */}
        <div style={{ 
          display: "flex", 
          gap: "1rem", 
          flexWrap: "wrap",
          justifyContent: isMobile ? "flex-start" : (isRight ? "flex-end" : "flex-start")
        }}>
          {project.cat === "UI/UX Lab" ? (
            <ProjectButton href={project.live} label={project.btnLabel || "Figma"} highlight />
          ) : (
            <>
              {project.live && <ProjectButton href={project.live} label="Live" highlight />}
              {project.repo && !project.hideRepo && <ProjectButton href={project.repo} label="GitHub" />}
              {project.videoId && <ProjectButton onClick={() => onPlayVideo(project.videoId)} label="Demo" />}
            </>
          )}
        </div>
      </motion.div>
    </motion.section>
  );
}

function ProjectButton({ href, onClick, label, highlight }) {
  const [hover, setHover] = useState(false);
  
  const content = (
    <motion.div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{
        padding: "10px 24px",
        borderRadius: 4,
        border: `1px solid ${highlight ? "rgba(201,168,76,0.6)" : "var(--rule)"}`,
        background: "transparent",
        color: highlight ? "var(--gold)" : "var(--ink2)",
        fontFamily: "var(--mono)",
        fontSize: "0.7rem",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 8,
        position: "relative",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
      }}
    >
      <motion.span animate={{ x: hover ? 4 : 0 }}>{label}</motion.span>
      <motion.span animate={{ x: hover ? 4 : 0, opacity: hover ? 1 : 0.7 }}>
        {label === "Demo" ? "▶" : "↗"}
      </motion.span>
      
      {/* Premium Border Trace instead of flashy fill */}
      <motion.div 
        animate={{ scaleX: hover ? 1 : 0 }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "var(--gold)",
          transformOrigin: "left"
        }}
      />
    </motion.div>
  );

  if (href) return <a href={href} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>{content}</a>;
  return content;
}

/**
 * CERTIFICATES GRID COMPONENT
 */
export function CertificatesGrid({ certs, isMobile }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
      gap: "1.5rem",
      marginTop: "4rem"
    }}>
      {certs.map((cert, i) => (
        <CertCard key={i} cert={cert} index={i} isMobile={isMobile} />
      ))}
    </div>
  );
}

function CertModal({ cert, onClose, isMobile }) {
  const [imgIndex, setImgIndex] = useState(0);

  useModalScrollLock(onClose);

  useEffect(() => {
    if (cert.imgs && cert.imgs.length > 1) {
      const interval = setInterval(() => {
        setImgIndex((prev) => (prev + 1) % cert.imgs.length);
      }, 3000);
      return () => clearInterval(interval);
    }
    return undefined;
  }, [cert.imgs]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div 
      onClick={handleBackdropClick}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99990,
        background: "rgba(13,12,10,0.94)",
        backdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem"
      }}>
      <motion.div 
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        style={{ 
          width: "90%", 
          maxWidth: 800, 
          background: "var(--bg)", 
          border: "1px solid var(--rule)", 
          borderRadius: 8, 
          overflow: "hidden" 
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 14px", borderBottom: "1px solid var(--rule)" }}>
          <button data-cur onClick={onClose}
            style={{ 
              fontFamily: "var(--mono)", 
              fontSize: "0.68rem", 
              letterSpacing: "0.14em", 
              color: "var(--ink3)", 
              background: "none", 
              border: "1px solid var(--rule)", 
              padding: "4px 12px", 
              borderRadius: 3, 
              transition: "color 0.2s",
              cursor: "pointer"
            }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--ink)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--ink3)"}>
            Close ×
          </button>
        </div>
        <div style={{ padding: isMobile ? "1rem" : "2rem", display: "flex", justifyContent: "center", background: "var(--bg2)" }}>
          <motion.img
            key={imgIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={cert.imgs ? cert.imgs[imgIndex] : cert.img}
            alt={cert.name}
            style={{
              maxWidth: "100%",
              maxHeight: "70vh",
              objectFit: "contain",
              borderRadius: 4,
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
            }}
          />
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

function CertCard({ cert, index, isMobile }) {
  const [hover, setHover] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    if (cert.imgs && cert.imgs.length > 1) {
      const interval = setInterval(() => {
        setImgIndex((prev) => (prev + 1) % cert.imgs.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [cert.imgs]);

  const handleClick = () => {
    setShowModal(true);
  };
  
  return (
    <>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={handleClick}
        style={{
          border: "1px solid var(--rule)",
          borderRadius: 8,
          overflow: "hidden",
          background: "var(--bg3)",
          transition: "0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          position: "relative",
          aspectRatio: "4 / 3",
          cursor: "pointer"
        }}
      >
        {/* BASE IMAGE */}
        <motion.img 
          key={imgIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: hover ? 0.25 : 1 }}
          src={cert.imgs ? cert.imgs[imgIndex] : cert.img} 
          alt={cert.name}
          loading="lazy"
          style={{ 
            width: "100%", 
            height: "100%", 
            objectFit: "cover", 
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            filter: `sepia(10%) contrast(1.05) brightness(0.88) ${hover ? "blur(8px)" : "blur(0)"}`, // Added blur
            transform: hover ? "scale(1.1)" : "scale(1)",
            willChange: "transform, opacity"
          }}
        />

        {/* OVERLAY CONTENT (Reveals on hover) */}
        <div 
          style={{
            position: "absolute",
            inset: 0,
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            /* Enhanced Visibility Gradient */
            background: "linear-gradient(to top, rgba(13, 12, 10, 0.98), rgba(13, 12, 10, 0.4) 40%, transparent 80%)",
            transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
            opacity: hover ? 1 : 0,
            transform: hover ? "translateY(0)" : "translateY(20px)",
            pointerEvents: hover ? "auto" : "none"
          }}
        >
          <p style={{ 
            fontFamily: "var(--serif)", 
            fontSize: "1.45rem", 
            fontWeight: 400, 
            color: "var(--ink)", 
            lineHeight: 1.2, 
            marginBottom: "0.6rem",
            textShadow: "0 2px 4px rgba(0,0,0,0.5)"
          }}>
            {cert.name}
          </p>
          
          <p style={{ 
            fontFamily: "var(--mono)", 
            fontSize: "0.68rem", 
            letterSpacing: "0.1em", 
            color: "var(--ink2)", 
            marginBottom: "1.2rem",
            fontWeight: 500
          }}>
            {cert.org} · {cert.year}
          </p>
          
          <p style={{ 
            fontFamily: "var(--serif)", 
            fontStyle: "italic", 
            fontSize: "0.95rem", 
            lineHeight: 1.5, 
            color: "var(--ink)", 
            fontWeight: 300, 
            marginBottom: "1.8rem",
            opacity: 0.9
          }}>
            {cert.desc}
          </p>
          
          <button 
            style={{ 
              fontFamily: "var(--mono)", 
              fontSize: "0.7rem", 
              letterSpacing: "0.15em", 
              background: "var(--gold)", 
              color: "var(--bg)", 
              border: "none", 
              padding: "12px 24px", 
              borderRadius: 4, 
              width: "fit-content", 
              fontWeight: 700, 
              textTransform: "uppercase",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(201,168,76,0.2)"
            }}
          >
            View Certificate
          </button>
        </div>

        {/* BORDER GLOW ON HOVER */}
        <div style={{
          position: "absolute",
          inset: 0,
          border: "1px solid rgba(201,168,76,0.3)",
          opacity: hover ? 1 : 0,
          borderRadius: 8,
          pointerEvents: "none",
          transition: "opacity 0.4s"
        }} />
      </div>

      {/* MODAL IN PORTFOLIO */}
      {showModal && (
        <CertModal 
          cert={cert} 
          isMobile={isMobile} 
          onClose={() => setShowModal(false)} 
        />
      )}
    </>
  );
}
