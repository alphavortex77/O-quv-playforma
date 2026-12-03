import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  disabled?: boolean;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 4.2,
  disabled = false,
}: TiltCardProps) {
  const { effectiveConfig } = usePlatformConfig();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.5 });

  const canTilt =
    !disabled &&
    effectiveConfig.design.enableTilt3D &&
    typeof window !== "undefined" &&
    window.matchMedia?.("(pointer: fine)")?.matches &&
    !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches &&
    !document.documentElement.classList.contains("quiet-mode");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * maxTilt * 2);
    rawRotateX.set(-py * maxTilt * 2);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerEnter={() => canTilt && setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        canTilt && hovered
          ? {
              transformPerspective: 1100,
              rotateX,
              rotateY,
            }
          : undefined
      }
      data-tilt-active={hovered ? "true" : "false"}
      className={className}
    >
      {children}
    </motion.div>
  );
}
