"use client";

import { animate, createScope } from "animejs";
import { useEffect, useRef, type ReactNode } from "react";

function readMilliseconds(value: string) {
  const duration = Number.parseFloat(value);

  if (!Number.isFinite(duration)) {
    return 0;
  }

  return value.trim().endsWith("s") && !value.trim().endsWith("ms")
    ? duration * 1000
    : duration;
}

export default function EntranceMotion({
  children,
}: Readonly<{ children: ReactNode }>) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!root || motionPreference.matches) {
      return;
    }

    const styles = window.getComputedStyle(root);
    const duration = readMilliseconds(styles.getPropertyValue("--motion-enter"));
    const delay = readMilliseconds(styles.getPropertyValue("--motion-delay"));
    const distance = styles.getPropertyValue("--motion-enter-distance").trim();
    const easing = styles.getPropertyValue("--motion-easing-enter").trim();
    const scope = createScope({ root }).add(() => {
      animate(".hero-visual", {
        opacity: [0, 1],
        translateY: [distance, "0px"],
        duration,
        ease: easing,
      });
      animate(".booking-card", {
        opacity: [0, 1],
        translateY: [distance, "0px"],
        duration,
        delay,
        ease: easing,
      });
    });

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        scope.revert();
      }
    };

    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      motionPreference.removeEventListener("change", handleMotionPreferenceChange);
      scope.revert();
    };
  }, []);

  return (
    <div className="car-layout" ref={rootRef}>
      {children}
    </div>
  );
}
