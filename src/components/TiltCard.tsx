import { useRef, useState, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees at full cursor deflection. */
  maxTilt?: number;
}

/**
 * 3D perspective tilt wrapper that angles a card toward the cursor.
 * Falls back to a plain container when reduced motion is preferred.
 */
export default function TiltCard({ children, className = '', maxTilt = 8 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(900px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) translateZ(0)`,
      ['--glare-x' as string]: `${((px + 0.5) * 100).toFixed(1)}%`,
      ['--glare-y' as string]: `${((py + 0.5) * 100).toFixed(1)}%`,
    });
  }

  function handleLeave() {
    setStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)' });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ ...style, transformStyle: 'preserve-3d', willChange: 'transform' }}
      className={`tilt-card transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
