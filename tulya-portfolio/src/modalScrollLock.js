import { useEffect, useRef } from "react";

let activeLenis = null;
let scrollLockCount = 0;
let savedScrollState = null;

export function registerLenis(lenisInstance) {
  activeLenis = lenisInstance;
}

export function useModalScrollLock(onClose) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    if (scrollLockCount === 0) {
      const html = document.documentElement;
      const body = document.body;
      savedScrollState = {
        scrollY: window.scrollY,
        htmlOverflow: html.style.overflow,
        bodyOverflow: body.style.overflow,
        htmlOverscroll: html.style.overscrollBehavior,
        bodyOverscroll: body.style.overscrollBehavior,
      };
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
      html.style.overscrollBehavior = "none";
      body.style.overscrollBehavior = "none";
      activeLenis?.stop();
    }
    scrollLockCount += 1;

    const preventScroll = (e) => {
      if (e.target?.closest?.("[data-modal-scroll]")) return;
      e.preventDefault();
    };

    const preventScrollKeys = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current?.();
        return;
      }
      const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
      if (!scrollKeys.includes(e.key)) return;
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable) return;
      e.preventDefault();
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys);

    return () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys);
      scrollLockCount = Math.max(0, scrollLockCount - 1);
      if (scrollLockCount === 0 && savedScrollState) {
        const html = document.documentElement;
        const body = document.body;
        html.style.overflow = savedScrollState.htmlOverflow;
        body.style.overflow = savedScrollState.bodyOverflow;
        html.style.overscrollBehavior = savedScrollState.htmlOverscroll;
        body.style.overscrollBehavior = savedScrollState.bodyOverscroll;
        const restoreY = savedScrollState.scrollY;
        savedScrollState = null;
        activeLenis?.start();
        window.scrollTo(0, restoreY);
      }
    };
  }, []);
}
