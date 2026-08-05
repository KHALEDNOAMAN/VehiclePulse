import { useEffect, useRef } from 'react';
import { COLORS } from '../utils/constants';

interface Props {
  x: number;
  y: number;
}

export const MiniMap = ({ x, y }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const path = useRef<{x: number, y: number}[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const size = 150;
    const center = size / 2;

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      
      ctx.fillStyle = '#111118';
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = '#333';
      ctx.strokeRect(0, 0, size, size);

      path.current.push({ x, y });
      if (path.current.length > 500) path.current.shift();

      ctx.beginPath();
      ctx.strokeStyle = COLORS.cyan;
      ctx.lineWidth = 2;
      path.current.forEach((p, i) => {
        // Map local relative coords to center
        // Very basic minimap logic assuming 1 unit = 1 pixel for now
        // A better approach would be dynamic scaling, but this is simple
        const px = center + (p.x - x) * 0.1;
        const py = center + (p.y - y) * 0.1;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(center, center, 4, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.white;
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [x, y]);

  return <canvas ref={canvasRef} width={150} height={150} style={{ borderRadius: '8px' }} />;
};
