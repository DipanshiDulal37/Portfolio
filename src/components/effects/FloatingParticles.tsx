// ============================================================
// FloatingParticles — 3D Interactive Perspective Canvas Engine
// ============================================================

import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
  opacity: number;
}

interface WireframeShape3D {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  scale: number;
  vertices: { x: number; y: number; z: number }[];
  edges: [number, number][];
  color: string;
}

interface FloatingParticlesProps {
  count?: number;
  className?: string;
}

export default function FloatingParticles({ count = 120, className = '' }: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Point3D[]>([]);
  const shapesRef = useRef<WireframeShape3D[]>([]);
  const animationRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const focalLength = 400;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX - width / 2) / (width / 2);
      const normY = (e.clientY - height / 2) / (height / 2);
      mouseRef.current.targetX = normX * 0.35; // Target 3D rotation angle
      mouseRef.current.targetY = normY * 0.35;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = 0;
      mouseRef.current.targetY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const colors = [
      'rgba(59, 130, 246, ',   // Blue
      'rgba(139, 92, 246, ',  // Purple
      'rgba(99, 102, 241, ',  // Indigo
      'rgba(6, 182, 212, ',   // Cyan
      'rgba(34, 197, 94, ',   // Emerald
    ];

    // Initialize 3D particles
    const bounds = { x: 1200, y: 900, z: 800 };
    particlesRef.current = Array.from({ length: count }, () => {
      const rand = Math.random();
      const colorIndex = rand < 0.4 ? 0 : rand < 0.7 ? 1 : rand < 0.88 ? 2 : rand < 0.96 ? 3 : 4;
      const bx = (Math.random() - 0.5) * bounds.x;
      const by = (Math.random() - 0.5) * bounds.y;
      const bz = Math.random() * bounds.z + 100;

      return {
        x: bx,
        y: by,
        z: bz,
        baseX: bx,
        baseY: by,
        baseZ: bz,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.2 + 0.8,
        color: colors[colorIndex],
        opacity: Math.random() * 0.5 + 0.2,
      };
    });

    // Create 3D Wireframe Cube vertices & edges
    const createCubeVertices = () => [
      { x: -1, y: -1, z: -1 }, { x: 1, y: -1, z: -1 },
      { x: 1, y: 1, z: -1 },  { x: -1, y: 1, z: -1 },
      { x: -1, y: -1, z: 1 },  { x: 1, y: -1, z: 1 },
      { x: 1, y: 1, z: 1 },   { x: -1, y: 1, z: 1 },
    ];

    const cubeEdges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    // Create 3D Octahedron vertices & edges
    const createOctahedronVertices = () => [
      { x: 0, y: -1.4, z: 0 }, { x: 1.4, y: 0, z: 0 },
      { x: 0, y: 0, z: 1.4 },  { x: -1.4, y: 0, z: 0 },
      { x: 0, y: 0, z: -1.4 }, { x: 0, y: 1.4, z: 0 },
    ];

    const octahedronEdges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    // Spawn 4 floating 3D wireframe objects
    shapesRef.current = [
      {
        x: -320, y: -180, z: 350,
        rx: 0.2, ry: 0.5, rz: 0.1,
        vrx: 0.004, vry: 0.006, vrz: 0.002,
        scale: 45,
        vertices: createCubeVertices(),
        edges: cubeEdges,
        color: 'rgba(59, 130, 246, 0.25)',
      },
      {
        x: 350, y: 160, z: 450,
        rx: 0.8, ry: 0.2, rz: 0.4,
        vrx: -0.005, vry: 0.004, vrz: -0.003,
        scale: 55,
        vertices: createOctahedronVertices(),
        edges: octahedronEdges,
        color: 'rgba(139, 92, 246, 0.22)',
      },
      {
        x: 280, y: -240, z: 500,
        rx: 0.4, ry: 0.7, rz: 0.2,
        vrx: 0.003, vry: -0.005, vrz: 0.004,
        scale: 40,
        vertices: createCubeVertices(),
        edges: cubeEdges,
        color: 'rgba(6, 182, 212, 0.20)',
      },
      {
        x: -260, y: 220, z: 380,
        rx: 0.1, ry: 0.9, rz: 0.5,
        vrx: 0.006, vry: 0.003, vrz: -0.004,
        scale: 48,
        vertices: createOctahedronVertices(),
        edges: octahedronEdges,
        color: 'rgba(99, 102, 241, 0.22)',
      },
    ];

    let sceneRotX = 0;
    let sceneRotY = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth interpolation for 3D mouse parallax angle
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;

      sceneRotY = mouseRef.current.x;
      sceneRotX = -mouseRef.current.y;

      const cosX = Math.cos(sceneRotX);
      const sinX = Math.sin(sceneRotX);
      const cosY = Math.cos(sceneRotY);
      const sinY = Math.sin(sceneRotY);

      const cx = width / 2;
      const cy = height / 2;

      // Project and render 3D particles
      const projectedParticles: { px: number; py: number; scale: number; opacity: number; color: string; z: number }[] = [];

      particlesRef.current.forEach((p) => {
        // Move particle in 3D space
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Wrap boundaries in 3D
        if (p.x < -bounds.x / 2) p.x = bounds.x / 2;
        if (p.x > bounds.x / 2) p.x = -bounds.x / 2;
        if (p.y < -bounds.y / 2) p.y = bounds.y / 2;
        if (p.y > bounds.y / 2) p.y = -bounds.y / 2;
        if (p.z < 80) p.z = bounds.z + 80;
        if (p.z > bounds.z + 80) p.z = 80;

        // 3D Scene rotation (Y then X)
        let x1 = p.x * cosY + p.z * sinY;
        let z1 = -p.x * sinY + p.z * cosY;
        let y1 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        if (z2 <= 20) return;

        // Perspective Projection Formula
        const scale = focalLength / z2;
        const px = cx + x1 * scale;
        const py = cy + y1 * scale;

        // Depth fog opacity factor
        const depthOpacity = Math.max(0, Math.min(1, 1 - z2 / (bounds.z + 100)));

        projectedParticles.push({
          px,
          py,
          scale,
          opacity: p.opacity * depthOpacity,
          color: p.color,
          z: z2,
        });

        // Render projected 3D particle node
        const renderRadius = p.radius * scale;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.4, renderRadius), 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity * depthOpacity})`;
        ctx.fill();
      });

      // 3D Constellation Mesh Connections
      for (let i = 0; i < projectedParticles.length; i++) {
        for (let j = i + 1; j < projectedParticles.length; j++) {
          const p1 = projectedParticles[i];
          const p2 = projectedParticles[j];

          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const distSq = dx * dx + dy * dy;

          if (distSq < 130 * 130) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = 0.08 * (1 - dist / 130) * Math.min(p1.opacity, p2.opacity);
            if (lineAlpha > 0.005) {
              ctx.beginPath();
              ctx.moveTo(p1.px, p1.py);
              ctx.lineTo(p2.px, p2.py);
              ctx.strokeStyle = `rgba(99, 102, 241, ${lineAlpha})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
      }

      // Render 3D Floating Wireframe Geometries
      shapesRef.current.forEach((shape) => {
        shape.rx += shape.vrx;
        shape.ry += shape.vry;
        shape.rz += shape.vrz;

        const sCosX = Math.cos(shape.rx);
        const sSinX = Math.sin(shape.rx);
        const sCosY = Math.cos(shape.ry);
        const sSinY = Math.sin(shape.ry);
        const sCosZ = Math.cos(shape.rz);
        const sSinZ = Math.sin(shape.rz);

        // Transform and project shape vertices
        const projectedVerts = shape.vertices.map((v) => {
          // Local rotation (X, Y, Z)
          let x = v.x * shape.scale;
          let y = v.y * shape.scale;
          let z = v.z * shape.scale;

          // Rotate X
          let y1 = y * sCosX - z * sSinX;
          let z1 = y * sSinX + z * sCosX;
          // Rotate Y
          let x2 = x * sCosY + z1 * sSinY;
          let z2 = -x * sSinY + z1 * sCosY;
          // Rotate Z
          let x3 = x2 * sCosZ - y1 * sSinZ;
          let y3 = x2 * sSinZ + y1 * sCosZ;

          // Translate to shape 3D position
          let worldX = shape.x + x3;
          let worldY = shape.y + y3;
          let worldZ = shape.z + z2;

          // Apply camera scene rotation
          let cx1 = worldX * cosY + worldZ * sinY;
          let cz1 = -worldX * sinY + worldZ * cosY;
          let cy1 = worldY * cosX - cz1 * sinX;
          let cz2 = worldY * sinX + cz1 * cosX;

          const scale = focalLength / Math.max(50, cz2);
          return {
            px: cx + cx1 * scale,
            py: cy + cy1 * scale,
            z: cz2,
          };
        });

        // Draw wireframe edges
        ctx.strokeStyle = shape.color;
        ctx.lineWidth = 1.2;
        shape.edges.forEach(([i, j]) => {
          const v1 = projectedVerts[i];
          const v2 = projectedVerts[j];
          if (v1 && v2 && v1.z > 50 && v2.z > 50) {
            ctx.beginPath();
            ctx.moveTo(v1.px, v1.py);
            ctx.lineTo(v2.px, v2.py);
            ctx.stroke();
          }
        });

        // Draw vertex nodes
        projectedVerts.forEach((v) => {
          if (v.z > 50) {
            ctx.beginPath();
            ctx.arc(v.px, v.py, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = shape.color;
            ctx.fill();
          }
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationRef.current);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
