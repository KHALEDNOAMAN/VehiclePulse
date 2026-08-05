import { useEffect, useRef } from 'react';
import { SPEED_CONFIG, COLORS } from '../utils/constants';
import { lerp, drawArc } from '../utils/helpers';

interface Props {
  speed: number;
}

export const Speedometer = ({ speed }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentDisplaySpeed = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const size = 300;
    const center = size / 2;
    const radius = 120;

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      
      // Smooth interpolation for the needle
      currentDisplaySpeed.current = lerp(currentDisplaySpeed.current, speed, 0.1);
      
      const startAngle = Math.PI * 0.75;
      const endAngle = Math.PI * 2.25;
      const range = endAngle - startAngle;
      
      // Background arc
      drawArc(ctx, center, center, radius, startAngle, endAngle, '#222', 15);
      
      // Fill arc
      const progress = currentDisplaySpeed.current / SPEED_CONFIG.max;
      const currentAngle = startAngle + (range * progress);
      const isWarning = currentDisplaySpeed.current > SPEED_CONFIG.dangerThreshold;
      const color = isWarning ? COLORS.red : COLORS.cyan;
      
      if (currentDisplaySpeed.current > 0) {
        drawArc(ctx, center, center, radius, startAngle, currentAngle, color, 15);
      }

      // Draw Ticks
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '12px Orbitron';
      ctx.fillStyle = '#8e8e93';

      for (let i = 0; i <= SPEED_CONFIG.max; i += 20) {
        const tickProgress = i / SPEED_CONFIG.max;
        const tickAngle = startAngle + (range * tickProgress);
        const tickX = center + Math.cos(tickAngle) * (radius - 25);
        const tickY = center + Math.sin(tickAngle) * (radius - 25);
        ctx.fillText(i.toString(), tickX, tickY);
      }

      // Digital Speed Readout
      ctx.fillStyle = COLORS.white;
      ctx.font = '48px Orbitron';
      ctx.fillText(Math.floor(currentDisplaySpeed.current).toString().padStart(3, '0'), center, center - 10);
      
      ctx.fillStyle = COLORS.cyan;
      ctx.font = '14px Inter';
      ctx.fillText('km/h', center, center + 25);

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [speed]);

  return <canvas ref={canvasRef} width={300} height={300} className="gauge-canvas" />;
};
