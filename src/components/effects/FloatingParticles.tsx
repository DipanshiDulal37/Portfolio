// ============================================================
// FloatingParticles — Glittery & Sparkling 3D Canvas Engine
// Colors: Navy Blue, Neon Pink, Magenta, Neon Black
// ============================================================

import { useEffect, useRef } from 'react';

interface GlitterParticle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
  twinkleSpeed: number;
  twinklePhase: number;
  isStar: boolean; // Render 4-pointed sparkle star vs diamond dust
  starPoints?: number;
}

interface SparkleTrail {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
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

export default function FloatingParticles({ count = 140, className = '' }: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<GlitterParticle3D[]>([]);
  const trailRef = useRef<SparkleTrail[]>([]);
  const shapesRef = useRef<WireframeShape3D[]>([]);
  const animationRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isMoving: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const focalLength = 420;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);

    // Mouse interactive trail tracker
    let lastMouseX = 0;
    let lastMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX - width / 2) / (width / 2);
      const normY = (e.clientY - height / 2) / (height / 2);
      mouseRef.current.targetX = normX * 0.38;
      mouseRef.current.targetY = normY * 0.38;

      // Spawn mouse sparkle trail on movement
      const distMoved = Math.hypot(e.clientX - lastMouseX, e.clientY - lastMouseY);
      if (distMoved > 8) {
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;

        const trailColors = ['#FF007F', '#D946EF', '#FFFFFF', '#38BDF8', '#FF60B5'];
        for (let i = 0; i < 3; i++) {
          trailRef.current.push({
            x: e.clientX - width / 2 + (Math.random() - 0.5) * 20,
            y: e.clientY - height / 2 + (Math.random() - 0.5) * 20,
            z: Math.random() * 200 + 150,
            vx: (Math.random() - 0.5) * 1.8,
            vy: (Math.random() - 0.5) * 1.8 - 0.5,
            vz: (Math.random() - 0.5) * 1.2,
            size: Math.random() * 3.5 + 1.2,
            color: trailColors[Math.floor(Math.random() * trailColors.length)],
            life: 1,
            maxLife: Math.random() * 30 + 20,
          });
        }
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = 0;
      mouseRef.current.targetY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Palette: Navy Blue, Neon Pink, Magenta, Pure White Diamond Sparkle
    const glitterColors = [
      '#FF007F', // Neon Pink
      '#D946EF', // Magenta
      '#FF60B5', // Bright Pink Sparkle
      '#6366F1', // Navy Indigo Glow
      '#FFFFFF', // Diamond White Sparkle
      '#00F5D4', // Cyber Cyan Glimmer
    ];

    // Initialize 3D Glitter Particles
    const bounds = { x: 1300, y: 950, z: 900 };
    particlesRef.current = Array.from({ length: count }, () => {
      const rand = Math.random();
      const colorIndex = Math.floor(Math.random() * glitterColors.length);
      const bx = (Math.random() - 0.5) * bounds.x;
      const by = (Math.random() - 0.5) * bounds.y;
      const bz = Math.random() * bounds.z + 100;

      return {
        x: bx,
        y: by,
        z: bz,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        vz: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2.8 + 0.8,
        color: glitterColors[colorIndex],
        twinkleSpeed: Math.random() * 0.05 + 0.02,
        twinklePhase: Math.random() * Math.PI * 2,
        isStar: rand < 0.45, // 45% are 4-pointed sparkle stars
        starPoints: 4,
      };
    });

    // 3D Wireframe Cube
    const cubeVertices = [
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

    // 3D Octahedron
    const octaVertices = [
      { x: 0, y: -1.5, z: 0 }, { x: 1.5, y: 0, z: 0 },
      { x: 0, y: 0, z: 1.5 },  { x: -1.5, y: 0, z: 0 },
      { x: 0, y: 0, z: -1.5 }, { x: 0, y: 1.5, z: 0 },
    ];
    const octaEdges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    shapesRef.current = [
      {
        x: -330, y: -200, z: 360,
        rx: 0.2, ry: 0.5, rz: 0.1,
        vrx: 0.005, vry: 0.007, vrz: 0.003,
        scale: 48,
        vertices: cubeVertices,
        edges: cubeEdges,
        color: '#FF007F', // Neon Pink
      },
      {
        x: 360, y: 180, z: 460,
        rx: 0.8, ry: 0.2, rz: 0.4,
        vrx: -0.006, vry: 0.005, vrz: -0.003,
        scale: 58,
        vertices: octaVertices,
        edges: octaEdges,
        color: '#D946EF', // Magenta
      },
      {
        x: 290, y: -250, z: 520,
        rx: 0.4, ry: 0.7, rz: 0.2,
        vrx: 0.004, vry: -0.006, vrz: 0.005,
        scale: 42,
        vertices: cubeVertices,
        edges: cubeEdges,
        color: '#3B82F6', // Navy Blue
      },
      {
        x: -280, y: 240, z: 400,
        rx: 0.1, ry: 0.9, rz: 0.5,
        vrx: 0.007, vry: 0.004, vrz: -0.005,
        scale: 50,
        vertices: octaVertices,
        edges: octaEdges,
        color: '#FF60B5', // Neon Pink Glow
      },
    ];

    // Helper: Render 4-pointed Glittering Starburst
    const drawGlitterStar = (
      x: number,
      y: number,
      outerRadius: number,
      innerRadius: number,
      color: string,
      alpha: number
    ) => {
      ctx.save();
      ctx.beginPath();
      ctx.translate(x, y);
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (i * Math.PI) / 4;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.shadowBlur = outerRadius * 3;
      ctx.shadowColor = color;
      ctx.fill();
      ctx.restore();
    };

    let time = 0;

    const animate = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Smooth 3D parallax angle interpolation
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

      // Projected particles store
      const projected: { px: number; py: number; scale: number; opacity: number; color: string; isStar: boolean; radius: number }[] = [];

      // 1. Render Main 3D Glitter Particles
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Wrap 3D bounds
        if (p.x < -bounds.x / 2) p.x = bounds.x / 2;
        if (p.x > bounds.x / 2) p.x = -bounds.x / 2;
        if (p.y < -bounds.y / 2) p.y = bounds.y / 2;
        if (p.y > bounds.y / 2) p.y = -bounds.y / 2;
        if (p.z < 80) p.z = bounds.z + 80;
        if (p.z > bounds.z + 80) p.z = 80;

        // 3D rotation transform
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        if (z2 <= 20) return;

        const scale = focalLength / z2;
        const px = cx + x1 * scale;
        const py = cy + y1 * scale;

        // Twinkle sparkle calculation
        const twinkle = 0.5 + 0.5 * Math.sin(time * 3 * p.twinkleSpeed * 10 + p.twinklePhase);
        const depthFog = Math.max(0, Math.min(1, 1 - z2 / (bounds.z + 100)));
        const finalAlpha = Math.min(1, Math.max(0.05, twinkle * depthFog * 0.85));

        projected.push({
          px,
          py,
          scale,
          opacity: finalAlpha,
          color: p.color,
          isStar: p.isStar,
          radius: p.radius * scale,
        });

        // Draw particle or starburst
        if (p.isStar && finalAlpha > 0.15) {
          drawGlitterStar(px, py, p.radius * scale * 2.8, p.radius * scale * 0.7, p.color, finalAlpha);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, Math.max(0.5, p.radius * scale), 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = finalAlpha;
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });

      // 2. Render Mouse Glitter Trail Sparkles
      trailRef.current = trailRef.current.filter((t) => {
        t.x += t.vx;
        t.y += t.vy;
        t.z += t.vz;
        t.life -= 1 / t.maxLife;

        if (t.life <= 0) return false;

        const scale = focalLength / (focalLength + t.z);
        const px = cx + t.x * scale;
        const py = cy + t.y * scale;
        const alpha = Math.max(0, t.life);

        drawGlitterStar(px, py, t.size * scale * 2.2, t.size * scale * 0.5, t.color, alpha);
        return true;
      });

      // 3. Render 3D Constellation Sparkle Mesh
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];

          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const distSq = dx * dx + dy * dy;

          if (distSq < 120 * 120) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = 0.09 * (1 - dist / 120) * Math.min(p1.opacity, p2.opacity);
            if (lineAlpha > 0.005) {
              ctx.beginPath();
              ctx.moveTo(p1.px, p1.py);
              ctx.lineTo(p2.px, p2.py);
              // Gradient between pink and magenta
              ctx.strokeStyle = `rgba(217, 70, 239, ${lineAlpha})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }
      }

      // 4. Render 3D Floating Neon Wireframe Shapes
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

        // Draw neon glow edges
        ctx.save();
        ctx.strokeStyle = shape.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = shape.color;
        ctx.lineWidth = 1.4;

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

        // Draw sparkling vertices
        projectedVerts.forEach((v) => {
          if (v.z > 40) {
            drawGlitterStar(v.px, v.py, 4, 1, shape.color, 0.9);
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
