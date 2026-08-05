import { useEffect, useRef } from 'react';
import { RPM_CONFIG, COLORS } from '../utils/constants';
import { lerp, drawArc } from '../utils/helpers';

interface Props {
  rpm: number;
  gear: number;
}

export const Tachometer = ({ rpm, gear }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentDisplayRpm = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const size = 220;
    const center = size / 2;
    const radius = 90;

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      
      currentDisplayRpm.current = lerp(currentDisplayRpm.current, rpm, 0.15);
      
      const startAngle = Math.PI * 0.75;
      const endAngle = Math.PI * 2.25;
      const range = endAngle - startAngle;
      
      drawArc(ctx, center, center, radius, startAngle, endAngle, '#222', 10);
      
      const progress = currentDisplayRpm.current / RPM_CONFIG.max;
      const currentAngle = startAngle + (range * progress);
      const isDanger = currentDisplayRpm.current > RPM_CONFIG.dangerThreshold;
      const color = isDanger ? COLORS.red : COLORS.orange;
      
      if (currentDisplayRpm.current > 0) {
        drawArc(ctx, center, center, radius, startAngle, currentAngle, color, 10);
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '10px Orbitron';
      ctx.fillStyle = '#8e8e93';

      for (let i = 0; i <= RPM_CONFIG.max; i += 1000) {
        const tickProgress = i / RPM_CONFIG.max;
        const tickAngle = startAngle + (range * tickProgress);
        const tickX = center + Math.cos(tickAngle) * (radius - 20);
        const tickY = center + Math.sin(tickAngle) * (radius - 20);
        ctx.fillStyle = i >= RPM_CONFIG.dangerThreshold ? COLORS.red : '#8e8e93';
        ctx.fillText((i / 1000).toString(), tickX, tickY);
      }

      ctx.fillStyle = COLORS.white;
      ctx.font = '36px Orbitron';
      ctx.fillText(gear.toString(), center, center - 5);
      
      ctx.fillStyle = COLORS.orange;
      ctx.font = '12px Inter';
      ctx.fillText('GEAR', center, center + 20);

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [rpm, gear]);

  return <canvas ref={canvasRef} width={220} height={220} className="gauge-canvas" />;
};
