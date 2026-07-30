// ============================================================
// SparkleGeometry — 3D Sparkle Geometric Canvas Engine
// Renders 3D geometric polyhedrons, diamond starbursts & sacred geometry
// ============================================================

import { useEffect, useRef } from 'react';

interface GeoVertex3D {
  x: number;
  y: number;
  z: number;
}

interface GeoShape3D {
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
  vertices: GeoVertex3D[];
  edges: [number, number][];
  color: string;
  glowColor: string;
}

interface SparkleDiamond {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  rot: number;
  vRot: number;
  color: string;
  phase: number;
  speed: number;
  is8Point: boolean;
}

export default function SparkleGeometry({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapesRef = useRef<GeoShape3D[]>([]);
  const sparklesRef = useRef<SparkleDiamond[]>([]);
  const animationRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const focalLength = 450;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX - width / 2) / (width / 2);
      const normY = (e.clientY - height / 2) / (height / 2);
      mouseRef.current.targetX = normX * 0.4;
      mouseRef.current.targetY = normY * 0.4;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // ─── 3D Geometry Definitions ─────────────────────────────────

    // Cube (Hexahedron)
    const cubeVerts: GeoVertex3D[] = [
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

    // Octahedron (8-faced Diamond)
    const octaVerts: GeoVertex3D[] = [
      { x: 0, y: -1.6, z: 0 }, { x: 1.6, y: 0, z: 0 },
      { x: 0, y: 0, z: 1.6 },  { x: -1.6, y: 0, z: 0 },
      { x: 0, y: 0, z: -1.6 }, { x: 0, y: 1.6, z: 0 },
    ];
    const octaEdges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    // Icosahedron (20-faced Crystal Polyhedron)
    const phi = (1 + Math.sqrt(5)) / 2;
    const icosaVerts: GeoVertex3D[] = [
      { x: -1, y: phi, z: 0 }, { x: 1, y: phi, z: 0 },
      { x: -1, y: -phi, z: 0 }, { x: 1, y: -phi, z: 0 },
      { x: 0, y: -1, z: phi }, { x: 0, y: 1, z: phi },
      { x: 0, y: -1, z: -phi }, { x: 0, y: 1, z: -phi },
      { x: phi, y: 0, z: -1 }, { x: phi, y: 0, z: 1 },
      { x: -phi, y: 0, z: -1 }, { x: -phi, y: 0, z: 1 },
    ];
    const icosaEdges: [number, number][] = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
      [5, 9], [11, 4], [10, 2], [7, 6], [1, 8],
    ];

    // Spawn 6 Floating 3D Sacred Geometry Shapes
    shapesRef.current = [
      {
        x: -360, y: -220, z: 380,
        rx: 0.1, ry: 0.4, rz: 0.2,
        vrx: 0.005, vry: 0.008, vrz: 0.003,
        scale: 52,
        vertices: icosaVerts,
        edges: icosaEdges,
        color: '#FF007F', // Electric Neon Pink
        glowColor: 'rgba(255, 0, 127, 0.8)',
      },
      {
        x: 380, y: 200, z: 480,
        rx: 0.7, ry: 0.3, rz: 0.5,
        vrx: -0.006, vry: 0.005, vrz: -0.004,
        scale: 62,
        vertices: octaVerts,
        edges: octaEdges,
        color: '#FF1493', // Deep Hot Pink
        glowColor: 'rgba(255, 20, 147, 0.8)',
      },
      {
        x: 310, y: -280, z: 540,
        rx: 0.3, ry: 0.8, rz: 0.1,
        vrx: 0.004, vry: -0.007, vrz: 0.006,
        scale: 45,
        vertices: cubeVerts,
        edges: cubeEdges,
        color: '#FF2D95', // Vibrant Pink
        glowColor: 'rgba(255, 45, 149, 0.8)',
      },
      {
        x: -300, y: 260, z: 420,
        rx: 0.2, ry: 0.6, rz: 0.4,
        vrx: 0.007, vry: 0.004, vrz: -0.005,
        scale: 55,
        vertices: icosaVerts,
        edges: icosaEdges,
        color: '#FF60B5', // Light Sparkle Pink
        glowColor: 'rgba(255, 96, 181, 0.8)',
      },
      {
        x: -180, y: -380, z: 600,
        rx: 0.5, ry: 0.2, rz: 0.7,
        vrx: -0.005, vry: 0.006, vrz: 0.004,
        scale: 40,
        vertices: octaVerts,
        edges: octaEdges,
        color: '#D946EF', // Magenta
        glowColor: 'rgba(217, 70, 239, 0.8)',
      },
      {
        x: 220, y: 340, z: 580,
        rx: 0.8, ry: 0.5, rz: 0.3,
        vrx: 0.006, vry: -0.005, vrz: -0.006,
        scale: 48,
        vertices: cubeVerts,
        edges: cubeEdges,
        color: '#FFFFFF', // Diamond White
        glowColor: 'rgba(255, 255, 255, 0.9)',
      },
    ];

    // Initialize 60 Sparkling Geometric Diamonds & Starbursts
    const sparkleColors = ['#FF007F', '#FF1493', '#FF2D95', '#FF60B5', '#E0115F', '#FFFFFF', '#D946EF'];
    sparklesRef.current = Array.from({ length: 70 }, () => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 850 + 100,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      vz: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 3.5 + 1.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.04,
      color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)],
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.06 + 0.02,
      is8Point: Math.random() < 0.35,
    }));

    // Helper: Draw Sparkling Geometric Starburst
    const drawGeometricStarburst = (
      x: number,
      y: number,
      outerR: number,
      innerR: number,
      rotation: number,
      color: string,
      alpha: number,
      is8Point: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      const points = is8Point ? 16 : 8;
      for (let i = 0; i < points; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const angle = (i * Math.PI * 2) / points;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.shadowBlur = outerR * 3.5;
      ctx.shadowColor = color;
      ctx.fill();
      ctx.restore();
    };

    let time = 0;

    const animate = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Mouse Parallax Smooth Interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const sceneRotY = mouseRef.current.x;
      const sceneRotX = -mouseRef.current.y;

      const cosX = Math.cos(sceneRotX);
      const sinX = Math.sin(sceneRotX);
      const cosY = Math.cos(sceneRotY);
      const sinY = Math.sin(sceneRotY);

      const cx = width / 2;
      const cy = height / 2;

      // 1. Render Sparkling Geometric Diamonds & Starbursts
      sparklesRef.current.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.z += s.vz;
        s.rot += s.vRot;

        // Wrap boundaries
        if (s.x < -700) s.x = 700;
        if (s.x > 700) s.x = -700;
        if (s.y < -500) s.y = 500;
        if (s.y > 500) s.y = -500;
        if (s.z < 80) s.z = 950;
        if (s.z > 950) s.z = 80;

        const x1 = s.x * cosY + s.z * sinY;
        const z1 = -s.x * sinY + s.z * cosY;
        const y1 = s.y * cosX - z1 * sinX;
        const z2 = s.y * sinX + z1 * cosX;

        if (z2 <= 30) return;

        const scale = focalLength / z2;
        const px = cx + x1 * scale;
        const py = cy + y1 * scale;

        const twinkle = 0.5 + 0.5 * Math.sin(time * 3 * s.speed * 10 + s.phase);
        const depthAlpha = Math.max(0, Math.min(1, 1 - z2 / 950));
        const alpha = Math.min(1, Math.max(0.08, twinkle * depthAlpha * 0.9));

        drawGeometricStarburst(
          px,
          py,
          s.size * scale * 2.6,
          s.size * scale * 0.6,
          s.rot,
          s.color,
          alpha,
          s.is8Point
        );
      });

      // 2. Render 3D Sacred Geometry Polyhedrons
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

        const projectedVerts = shape.vertices.map((v) => {
          const x = v.x * shape.scale;
          const y = v.y * shape.scale;
          const z = v.z * shape.scale;

          const y1 = y * sCosX - z * sSinX;
          const z1 = y * sSinX + z * sCosX;
          const x2 = x * sCosY + z1 * sSinY;
          const z2 = -x * sSinY + z1 * sCosY;
          const x3 = x2 * sCosZ - y1 * sSinZ;
          const y3 = x2 * sSinZ + y1 * sCosZ;

          const worldX = shape.x + x3;
          const worldY = shape.y + y3;
          const worldZ = shape.z + z2;

          const cx1 = worldX * cosY + worldZ * sinY;
          const cz1 = -worldX * sinY + worldZ * cosY;
          const cy1 = worldY * cosX - cz1 * sinX;
          const cz2 = worldY * sinX + cz1 * cosX;

          const scale = focalLength / Math.max(50, cz2);
          return {
            px: cx + cx1 * scale,
            py: cy + cy1 * scale,
            z: cz2,
          };
        });

        ctx.save();
        ctx.strokeStyle = shape.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = shape.glowColor;
        ctx.lineWidth = 1.5;

        // Render Geometric Edges
        shape.edges.forEach(([i, j]) => {
          const v1 = projectedVerts[i];
          const v2 = projectedVerts[j];
          if (v1 && v2 && v1.z > 40 && v2.z > 40) {
            ctx.beginPath();
            ctx.moveTo(v1.px, v1.py);
            ctx.lineTo(v2.px, v2.py);
            ctx.stroke();
          }
        });

        // Render Geometric Star Vertices
        projectedVerts.forEach((v) => {
          if (v.z > 40) {
            drawGeometricStarburst(v.px, v.py, 5.5, 1.5, shape.rx * 2, shape.color, 0.95, false);
          }
        });
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
