"use client";

import { useEffect, useRef, useState } from "react";

/** Composite cached noise only while its section and the browser tab are visible. */
export function HomeCrtNoise() {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let intersects = false;
    const updateVisibility = () => setIsVisible(intersects && document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      updateVisibility();
    });

    observer.observe(element);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <span
      ref={elementRef}
      className={`home-crt-noise${isVisible ? "" : " is-paused"}`}
      aria-hidden="true"
    />
  );
}
