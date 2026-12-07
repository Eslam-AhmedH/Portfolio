import { useEffect, useRef } from 'react';

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
}

export function LivingBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const handleMouseMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(560px circle at ${e.clientX}px ${e.clientY}px, rgba(59, 130, 246, 0.11), rgba(99, 102, 241, 0.04) 40%, transparent 72%)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) {
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const onPointerMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(48, Math.max(22, Math.floor(width / 34)));
    const particles: NodeParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.6 + 1,
      phase: Math.random() * Math.PI * 2,
    }));

    const connectionDistance = 145;
    const mouseDistance = 175;
    let tick = 0;

    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle organic drift
        p.x += p.vx + Math.sin(tick + p.phase) * 0.12;
        p.y += p.vy + Math.cos(tick + p.phase) * 0.12;

        // Subtle attraction/reaction near cursor
        const dxMouse = mouse.x - p.x;
        const dyMouse = mouse.y - p.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < mouseDistance && distMouse > 18) {
          p.x += (dxMouse / distMouse) * 0.28;
          p.y += (dyMouse / distMouse) * 0.28;
        }

        // Soft wrap around edges
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // Breathing node radius & opacity
        const pulse = 0.55 + Math.sin(tick * 2 + p.phase) * 0.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${pulse * 0.65})`;
        ctx.fill();

        // Connect nearby nodes like a living neural/system mesh
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to cursor when nearby
        if (distMouse < mouseDistance) {
          const alpha = (1 - distMouse / mouseDistance) * 0.28;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Subtle architectural grid */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-55" />

      {/* Breathing ambient organic orbs */}
      <div className="pointer-events-none fixed -top-24 left-1/4 w-[540px] h-[540px] rounded-full bg-blue-600/12 blur-[130px] animate-breathe-orb" />
      <div className="pointer-events-none fixed top-1/3 -right-24 w-[460px] h-[460px] rounded-full bg-indigo-600/12 blur-[130px] animate-breathe-orb-reverse" />
      <div className="pointer-events-none fixed bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-cyan-500/8 blur-[120px] animate-breathe-orb" />

      {/* Living neural / distributed node canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-75"
      />

      {/* Interactive cursor spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      />
    </>
  );
}
