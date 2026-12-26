import { useEffect, useState } from "react";

// Keep the current slide visible until the next image is decoded.
export function useSlideshow(images, active = true, delay = 3000) {
  const [index, setIndex] = useState(0);
  const count = images?.length ?? 0;

  useEffect(() => {
    if (!active || count < 2) return;
    let cancelled = false;
    async function preloadNext() {
      for (let offset = 1; offset < count && !cancelled; offset++) {
        const next = (index + offset) % count;
        const image = new Image();
        image.src = images[next];
        try {
          await image.decode();
          return next;
        } catch {
          // Skip unavailable screenshots without flashing a broken image.
        }
      }
      return index;
    }
    const ready = preloadNext();
    const timer = setTimeout(async () => {
      const next = await ready;
      if (!cancelled) setIndex(next);
    }, delay);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [active, count, delay, images, index]);

  return [index % (count || 1), setIndex];
}
