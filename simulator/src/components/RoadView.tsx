import { useEffect, useRef } from 'react';
import { VehicleState } from '../types';

interface Props {
  state: VehicleState;
}

export const RoadView = ({ state }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let offset = 0;

    const render = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Night mode overlay
      if (state.isNightMode) {
        ctx.fillStyle = '#05051a';
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.fillStyle = '#1c1c1e';
        ctx.fillRect(0, 0, width, height);
      }

      // Draw Road
      ctx.fillStyle = '#111';
      ctx.fillRect(width / 2 - 150, 0, 300, height);
      
      // Draw lines
      ctx.strokeStyle = state.isNightMode ? '#555' : '#fff';
      ctx.lineWidth = 10;
      ctx.setLineDash([40, 40]);
      
      offset = (offset + state.speed * 0.2) % 80;
      
      ctx.beginPath();
      ctx.moveTo(width / 2, -80 + offset);
      ctx.lineTo(width / 2, height);
      ctx.stroke();
      
      ctx.setLineDash([]);
      ctx.strokeStyle = '#ffcc00';
      ctx.beginPath();
      ctx.moveTo(width / 2 - 140, 0);
      ctx.lineTo(width / 2 - 140, height);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(width / 2 + 140, 0);
      ctx.lineTo(width / 2 + 140, height);
      ctx.stroke();

      // Car
      ctx.save();
      ctx.translate(width / 2, height - 100);
      ctx.rotate((state.steeringAngle * Math.PI) / 180);
      
      ctx.fillStyle = '#ff3b30';
      ctx.fillRect(-25, -50, 50, 100);
      ctx.fillStyle = '#222';
      ctx.fillRect(-20, -30, 40, 60);

      if (state.isNightMode) {
        ctx.fillStyle = 'rgba(255, 255, 200, 0.4)';
        ctx.beginPath();
        ctx.moveTo(-20, -50);
        ctx.lineTo(-60, -300);
        ctx.lineTo(60, -300);
        ctx.lineTo(20, -50);
        ctx.fill();
      }
      
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [state]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight * 0.4;
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className={`road-view-container ${state.isNightMode ? 'night' : ''}`} />;
};
