"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface CursorFollowAvatarProps {
  className?: string;
  priority?: boolean;
}

export function CursorFollowAvatar({
  className = "",
  priority = true,
}: CursorFollowAvatarProps) {
  const shouldReduceMotion = useReducedMotion();

  // Normalized viewport pointer coordinates in [-1, 1] (0 = neutral center)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 18 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  // Horizontal cursor -> head yaw (-7deg to +7deg), subtle Z-tilt, small X shift
  const headRotateY = useTransform(smoothX, [-1, 1], [-7, 7]);
  const headRotateZ = useTransform(smoothX, [-1, 1], [-2.5, 2.5]);
  const headTranslateX = useTransform(smoothX, [-1, 1], [-5, 5]);

  // Vertical cursor -> subtle head pitch (-4deg to +4deg) and small Y shift
  const headRotateX = useTransform(smoothY, [-1, 1], [4, -4]);
  const headTranslateY = useTransform(smoothY, [-1, 1], [-3, 3]);

  useEffect(() => {
    if (shouldReduceMotion) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      // Disable desktop mouse tracking on mobile viewports or touch input
      if (e.pointerType === "touch" || window.innerWidth < 768) {
        rawX.set(0);
        rawY.set(0);
        return;
      }

      // Tablet: reduced movement intensity; Desktop: full intensity
      const intensity = window.innerWidth < 1024 ? 0.5 : 1;

      const normX = ((e.clientX / window.innerWidth) * 2 - 1) * intensity;
      const normY = ((e.clientY / window.innerHeight) * 2 - 1) * intensity;

      rawX.set(Math.max(-1, Math.min(1, normX)));
      rawY.set(Math.max(-1, Math.min(1, normY)));
    };

    const resetToCenter = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", resetToCenter);
    window.addEventListener("blur", resetToCenter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", resetToCenter);
      window.removeEventListener("blur", resetToCenter);
    };
  }, [shouldReduceMotion, rawX, rawY]);

  return (
    <div
      style={{ perspective: "1000px" }}
      className={`relative aspect-square w-full max-w-[440px] mx-auto bg-[#090909] border border-[var(--border)] rounded-sm overflow-hidden select-none ${className}`}
    >
      {/* Subtle ambient vignette complementing the dark background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(197,161,124,0.08),transparent_70%)]"
      />

      {/* LAYER 1 — BODY (completely stationary) */}
      <Image
        src="/images/alan_avatar_body_layer.png"
        alt="Alan Dsouza illustrated avatar body"
        width={768}
        height={768}
        priority={priority}
        loading="eager"
        draggable={false}
        className="relative z-10 w-full h-full object-contain pointer-events-none select-none"
      />

      {/* LAYER 2 — HEAD (only interactive layer, origin near base of neck) */}
      <motion.div
        style={
          shouldReduceMotion
            ? { transformOrigin: "50% 84%" }
            : {
                transformOrigin: "50% 84%",
                rotateY: headRotateY,
                rotateX: headRotateX,
                rotate: headRotateZ,
                x: headTranslateX,
                y: headTranslateY,
              }
        }
        className="absolute inset-0 z-20 pointer-events-none will-change-transform"
      >
        <Image
          src="/images/alan_avatar_head_layer.png"
          alt="Alan Dsouza illustrated avatar head"
          width={768}
          height={768}
          priority={priority}
          loading="eager"
          draggable={false}
          className="w-full h-full object-contain pointer-events-none select-none"
        />
      </motion.div>
    </div>
  );
}
