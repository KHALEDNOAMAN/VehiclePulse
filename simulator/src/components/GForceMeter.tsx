import { useEffect, useRef } from 'react';
import { COLORS } from '../utils/constants';
import { lerp, drawArc } from '../utils/helpers';

interface Props {
  gX: number;
  gY: number;
}

export const GForceMeter = ({ gX, gY }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentX = useRef(0);
  const currentY = useRef(0);
  
  // Keep trail
  const trail = useRef<{x: number, y: number, a: number}[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const size = 150;
    const center = size / 2;
    const maxG = 1.5;

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      
      currentX.current = lerp(currentX.current, gX, 0.2);
      currentY.current = lerp(currentY.current, gY, 0.2);
      
      // Draw concentric rings
      drawArc(ctx, center, center, 20, 0, Math.PI * 2, '#333', 1);
      drawArc(ctx, center, center, 40, 0, Math.PI * 2, '#333', 1);
      drawArc(ctx, center, center, 60, 0, Math.PI * 2, '#333', 1);
      
      // Map G to pixels (inverted Y because canvas Y is down)
      const dotX = center + (currentX.current / maxG) * 60;
      const dotY = center - (currentY.current / maxG) * 60;
      
      trail.current.push({ x: dotX, y: dotY, a: 1 });
      if (trail.current.length > 20) trail.current.shift();
      
      trail.current.forEach((t, i) => {
        t.a *= 0.85;
        ctx.beginPath();
        ctx.arc(t.x, t.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 149, 0, ${t.a})`;
        ctx.fill();
      });
      
      ctx.beginPath();
      ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.orange;
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [gX, gY]);

  return <canvas ref={canvasRef} width={150} height={150} />;
};
