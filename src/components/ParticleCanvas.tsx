import React, { useEffect, useRef } from 'react';
import { ParticleMode } from '../data/wustqoData';

interface ParticleCanvasProps {
  mode: ParticleMode;
}

type ParticleShape = 'leaf' | 'ember' | 'geo' | 'dust';

interface ParticleEntity {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  swayAmp: number;
  swayFreq: number;
  tick: number;
  alpha: number;
  type: ParticleShape;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ mode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    const pickType = (): ParticleShape => {
      if (mode === 'leaves') return Math.random() > 0.2 ? 'leaf' : 'dust';
      if (mode === 'embers') return Math.random() > 0.18 ? 'ember' : 'dust';
      if (mode === 'geo') return Math.random() > 0.2 ? 'geo' : 'dust';
      if (mode === 'constellation') return Math.random() > 0.3 ? 'ember' : 'geo';
      const all: ParticleShape[] = ['leaf', 'ember', 'geo', 'dust'];
      return all[Math.floor(Math.random() * all.length)];
    };

    const createParticle = (initial: boolean): ParticleEntity => {
      const type = pickType();
      return {
        type,
        x: Math.random() * width,
        y: initial ? Math.random() * height : type === 'ember' ? height + 24 : -24,
        size:
          type === 'leaf'
            ? 7 + Math.random() * 8
            : type === 'geo'
            ? 7 + Math.random() * 7
            : type === 'ember'
            ? 2.2 + Math.random() * 3.4
            : 1.5 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * (mode === 'constellation' ? 0.9 : 0.65),
        vy:
          mode === 'constellation'
            ? (Math.random() - 0.5) * 0.9
            : type === 'ember'
            ? -(0.35 + Math.random() * 0.85)
            : 0.35 + Math.random() * 0.9,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.032,
        swayAmp: 0.35 + Math.random() * 1.1,
        swayFreq: 0.012 + Math.random() * 0.02,
        tick: Math.random() * 100,
        alpha: 0.35 + Math.random() * 0.52,
      };
    };

    const count = width < 768 ? 34 : 64;
    const particles: ParticleEntity[] = Array.from({ length: count }, () =>
      createParticle(true)
    );

    const drawParticle = (p: ParticleEntity) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);

      if (p.type === 'leaf') {
        const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
        grad.addColorStop(0, `rgba(227, 187, 112, ${p.alpha})`);
        grad.addColorStop(1, `rgba(109, 20, 18, ${p.alpha * 0.85})`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.quadraticCurveTo(p.size * 0.85, 0, 0, p.size);
        ctx.quadraticCurveTo(-p.size * 0.85, 0, 0, -p.size);
        ctx.fill();
      } else if (p.type === 'geo') {
        ctx.strokeStyle = `rgba(196, 154, 82, ${p.alpha * 0.85})`;
        ctx.lineWidth = 1.2;
        const s = p.size;
        ctx.strokeRect(-s / 2, -s / 2, s, s);
        ctx.rotate(Math.PI / 4);
        ctx.strokeRect(-s / 2, -s / 2, s, s);
      } else if (p.type === 'ember') {
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(196, 154, 82, 0.85)';
        ctx.fillStyle = `rgba(235, 196, 120, ${Math.min(1, p.alpha + 0.25)})`;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(72, 42, 21, ${p.alpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mode === 'constellation') {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.hypot(dx, dy);
            if (dist < 130) {
              ctx.strokeStyle = `rgba(196, 154, 82, ${(1 - dist / 130) * 0.28})`;
              ctx.lineWidth = 0.9;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.tick += 1;
        p.angle += p.spin;
        p.x +=
          p.vx +
          (mode === 'constellation' ? 0 : Math.sin(p.tick * p.swayFreq) * p.swayAmp);
        p.y += p.vy;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 115 && dist > 0) {
          const push = (115 - dist) / 115;
          p.x += (dx / dist) * push * 2.4;
          p.y += (dy / dist) * push * 2.4;
        }

        if (mode === 'constellation') {
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        } else if (
          p.y > height + 35 ||
          p.y < -35 ||
          p.x < -45 ||
          p.x > width + 45
        ) {
          particles[i] = createParticle(false);
        }

        drawParticle(p);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
};
