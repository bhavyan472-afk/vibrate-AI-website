import React, { useEffect, useRef } from 'react';

interface InteractiveDigitalCanvasProps {
  className?: string;
}

export const InteractiveDigitalCanvas: React.FC<InteractiveDigitalCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Mouse coordinates for subtle interactive reaction
    let mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      isHovered: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isHovered = true;
    };

    const handleMouseLeave = () => {
      mouse.targetX = width / 2;
      mouse.targetY = height / 2;
      mouse.isHovered = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // 3D Isometric Nodes representing web architecture / digital nodes
    interface Point3D {
      x: number;
      y: number;
      z: number;
      baseX: number;
      baseY: number;
      baseZ: number;
      size: number;
      color: string;
      pulse: number;
    }

    const points: Point3D[] = [];
    const numPoints = 36;
    const radius = Math.min(width, height) * 0.28;

    // Create a 3D isometric cube/ring structure
    for (let i = 0; i < numPoints; i++) {
      const theta = (i / numPoints) * Math.PI * 2;
      const phi = (i % 4) * (Math.PI / 4) - Math.PI / 8;
      
      const x = radius * Math.cos(theta) * Math.cos(phi);
      const y = radius * Math.sin(phi) * 1.3;
      const z = radius * Math.sin(theta) * Math.cos(phi);

      points.push({
        x,
        y,
        z,
        baseX: x,
        baseY: y,
        baseZ: z,
        size: Math.random() * 2.5 + 2,
        color: i % 3 === 0 ? '#14b8a6' : i % 3 === 1 ? '#06b6d4' : '#2dd4bf',
        pulse: Math.random() * Math.PI * 2,
      });
    }

    // Floating particles around the 3D structure
    const floatingParticles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }> = [];

    for (let i = 0; i < 45; i++) {
      floatingParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.5 ? '#14b8a6' : '#38bdf8',
      });
    }

    let angleX = 0;
    let angleY = 0;
    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const mouseInfluenceX = (mouse.x / width - 0.5) * 0.5;
      const mouseInfluenceY = (mouse.y / height - 0.5) * 0.5;

      angleY = time * 0.4 + mouseInfluenceX;
      angleX = Math.sin(time * 0.3) * 0.25 + mouseInfluenceY;

      // Draw background cyber glow
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.min(width, height) * 0.5
      );
      grad.addColorStop(0, 'rgba(20, 184, 166, 0.12)');
      grad.addColorStop(0.5, 'rgba(6, 182, 212, 0.04)');
      grad.addColorStop(1, 'rgba(8, 11, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Render floating background dust particles
      floatingParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (0.6 + 0.4 * Math.sin(time + p.x));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Project 3D points to 2D
      const projectedPoints: Array<{
        px: number;
        py: number;
        scale: number;
        color: string;
        size: number;
        z: number;
      }> = [];

      const fov = 400;
      const centerX = width / 2;
      const centerY = height / 2;

      points.forEach((p) => {
        // Dynamic undulating wave
        const wave = Math.sin(time * 2 + p.pulse) * 12;
        const currentRadius = radius + wave;
        
        // 3D rotation matrix
        // Rotate Y
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const x1 = p.baseX * cosY - p.baseZ * sinY;
        const z1 = p.baseZ * cosY + p.baseX * sinY;

        // Rotate X
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const y2 = p.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.baseY * sinX;

        // Perspective Projection
        const scale = fov / (fov + z2 + 300);
        const px = centerX + x1 * scale;
        const py = centerY + y2 * scale;

        projectedPoints.push({
          px,
          py,
          scale,
          color: p.color,
          size: p.size * scale,
          z: z2,
        });
      });

      // Sort by Z for proper rendering depth
      projectedPoints.sort((a, b) => b.z - a.z);

      // Connect nodes with glowing digital cyber lines
      ctx.lineWidth = 1;
      for (let i = 0; i < projectedPoints.length; i++) {
        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p1 = projectedPoints[i];
          const p2 = projectedPoints[j];
          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = 95 * p1.scale;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.45 * Math.min(p1.scale, p2.scale);
            ctx.strokeStyle = `rgba(45, 212, 191, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.stroke();
          }
        }
      }

      // Draw 3D nodes
      projectedPoints.forEach((p) => {
        // Node outer glow
        ctx.globalAlpha = Math.max(0.2, p.scale * 0.9);
        const glowGrad = ctx.createRadialGradient(p.px, p.py, 0, p.px, p.py, p.size * 3.5);
        glowGrad.addColorStop(0, p.color);
        glowGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
        
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size * 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Node solid core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.px, p.py, Math.max(1.2, p.size * 0.8), 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw central holographic core ring
      ctx.globalAlpha = 0.35 + 0.15 * Math.sin(time * 3);
      ctx.strokeStyle = '#14b8a6';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, radius * 0.55 * Math.cos(angleX), radius * 0.55, angleY, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, radius * 0.35, radius * 0.35 * Math.cos(angleY), -angleX, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={`relative w-full h-full min-h-[380px] lg:min-h-[480px] flex items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair"
      />
      {/* Visual Corner Tech Badges */}
      <div className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/80 border border-teal-500/20 text-[11px] font-mono text-teal-300 pointer-events-none backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
        <span>SYS.V4 // 60FPS MATRIX</span>
      </div>
      <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/80 border border-cyan-500/20 text-[11px] font-mono text-cyan-300/80 pointer-events-none backdrop-blur-md">
        <span>INTERACTIVE 3D NODES</span>
      </div>
    </div>
  );
};
