// ============================================================
// AnimatedGrid — 3D Perspective Grid Plane Background
// ============================================================

export default function AnimatedGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1000px]" aria-hidden="true">
      {/* 3D Tilted Horizon Plane */}
      <div
        className="absolute -inset-[50%] h-[200%] w-[200%] opacity-[0.06] [transform:rotateX(60deg)_translateY(-100px)_scale(1.5)] transition-transform duration-1000"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(59, 130, 246, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(139, 92, 246, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 75%)',
        }}
      />
    </div>
  );
}
