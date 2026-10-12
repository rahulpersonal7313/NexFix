import React, { useRef, useEffect, useState } from 'react';
import { Cpu, Terminal, Sparkles, Zap, Shield, Database } from 'lucide-react';

interface EnergyCore3DProps {
  className?: string;
}

export const EnergyCore3D: React.FC<EnergyCore3DProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1));
    let height = (canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      height = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes in 3D sphere / torus space
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 36 : 72;
    const particles: {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      baseRadius: number;
      color: string;
    }[] = [];

    const colors = ['#38bdf8', '#818cf8', '#a855f7', '#06b6d4', '#c084fc'];

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 110 + Math.random() * 50;

      particles.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        vx: (Math.random() - 0.5) * 0.005,
        vy: (Math.random() - 0.5) * 0.005,
        vz: (Math.random() - 0.5) * 0.005,
        baseRadius: Math.random() * 2 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let angleX = 0;
    let angleY = 0;
    let targetAngleX = 0;
    let targetAngleY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const dpr = window.devicePixelRatio || 1;
      const cx = width / 2;
      const cy = height / 2;

      // Smooth mouse rotation
      angleX += (targetAngleX - angleX) * 0.05 + 0.004;
      angleY += (targetAngleY - angleY) * 0.05 + 0.006;

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      // Central glowing core aura
      const grad = ctx.createRadialGradient(cx, cy, 10 * dpr, cx, cy, 120 * dpr);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
      grad.addColorStop(0.3, 'rgba(129, 140, 248, 0.25)');
      grad.addColorStop(0.7, 'rgba(168, 85, 247, 0.08)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 120 * dpr, 0, Math.PI * 2);
      ctx.fill();

      // Project particles to 2D
      const projected = particles.map((p) => {
        // Rotate around Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        // Rotate around X
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        // Perspective projection
        const fov = 350 * dpr;
        const scale = fov / (fov + z2 + 200);

        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          z: z2,
          scale,
          color: p.color,
          radius: p.baseRadius * scale * dpr,
        };
      });

      // Sort by Z depth
      projected.sort((a, b) => b.z - a.z);

      // Draw connecting lines between nearby points
      ctx.lineWidth = 0.8 * dpr;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 60 * dpr) {
            const alpha = (1 - dist / (60 * dpr)) * 0.35 * Math.min(projected[i].scale, projected[j].scale);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particle nodes
      for (const p of projected) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Extra flare for front particles
        if (p.z > 30) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetAngleY = nx * 0.8;
      targetAngleX = -ny * 0.8;
      setMousePos({ x: nx, y: ny });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-xl mx-auto flex items-center justify-center select-none ${className}`}
      style={{ minHeight: '440px' }}
    >
      {/* Background Volumetric Glows */}
      <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-[90px] pointer-events-none animate-pulse-glow" />
      <div className="absolute inset-8 rounded-full bg-violet-600/15 blur-[70px] pointer-events-none" />

      {/* Rotating Cybernetic Orbital Rings */}
      <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-cyan-500/20 border-dashed animate-spin-slow pointer-events-none" />
      <div className="absolute w-60 h-60 sm:w-68 sm:h-68 rounded-full border border-indigo-500/25 animate-spin-reverse pointer-events-none" />

      {/* HTML5 3D Canvas Energy Sphere */}
      <canvas
        ref={canvasRef}
        className="relative z-10 w-full h-[400px] sm:h-[440px] block pointer-events-none"
      />

      {/* Floating Interface Satellite: AI Model Spec */}
      <div
        className="absolute -top-3 left-2 sm:-left-4 z-20 transition-transform duration-200 pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * 12}px, ${mousePos.y * 12}px)`,
        }}
      >
        <div className="glass-panel rounded-xl p-3 shadow-xl shadow-cyan-950/40 border border-cyan-500/30 flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800/60">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <div className="text-[11px] font-mono leading-tight">
            <div className="text-white font-semibold flex items-center gap-1.5">
              <span>NexGPT Core</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            </div>
            <div className="text-cyan-300/80">latency: 18ms · RAG</div>
          </div>
        </div>
      </div>

      {/* Floating Interface Satellite: Code Snippet */}
      <div
        className="absolute top-1/2 -right-2 sm:-right-6 -translate-y-1/2 z-20 transition-transform duration-200 pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * -16}px, ${mousePos.y * -16}px)`,
        }}
      >
        <div className="glass-panel rounded-xl p-3 shadow-xl shadow-indigo-950/50 border border-indigo-500/30 font-mono text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-400 mb-1 border-b border-indigo-950/60 pb-1">
            <Terminal className="w-3 h-3 text-indigo-400" />
            <span>nexfix.engine.ts</span>
          </div>
          <div className="text-cyan-300">const app = buildSmarter();</div>
          <div className="text-violet-300">await app.deployZeroLimits();</div>
        </div>
      </div>

      {/* Floating Interface Satellite: Architecture Status */}
      <div
        className="absolute -bottom-2 left-6 sm:left-4 z-20 transition-transform duration-200 pointer-events-none"
        style={{
          transform: `translate(${mousePos.x * 14}px, ${mousePos.y * 14}px)`,
        }}
      >
        <div className="glass-panel rounded-xl p-2.5 shadow-xl shadow-cyan-950/40 border border-emerald-500/30 flex items-center gap-2 text-[11px] font-mono">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-slate-300">Zero Data Leakage: Guaranteed</span>
        </div>
      </div>
    </div>
  );
};
