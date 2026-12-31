import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Reusable card combining smooth 3D perspective tilt + cursor spotlight hover glow.
 */
export default function PremiumCard({
  children,
  className = '',
  onClick,
  maxTilt = 6,
  as = 'div',
}) {
  const ref = useRef(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px / rect.width - 0.5);
    mouseY.set(py / rect.height - 0.5);
    setSpot({ x: px, y: py, active: true });
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpot((s) => ({ ...s, active: false }));
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <MotionTag
        ref={ref}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`glass-card glass-card-hover relative overflow-hidden ${className}`}
      >
        {/* Cursor-tracking spotlight glow */}
        <div
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(var(--spotlight-rgb), 0.14), transparent 62%)`,
          }}
        />
        {/* Crisp edge spotlight ring */}
        <div
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            boxShadow: 'inset 0 0 0 1px rgba(212, 175, 106, 0.34)',
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </MotionTag>
    </div>
  );
}
