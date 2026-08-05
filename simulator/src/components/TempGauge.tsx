import { useEffect, useRef } from 'react';
import { COLORS } from '../utils/constants';
import { lerp } from '../utils/helpers';

interface Props {
  temp: number; // 80 to ~120
}

export const TempGauge = ({ temp }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const displayTemp = useRef(80);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const width = 60;
    const height = 150;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      displayTemp.current = lerp(displayTemp.current, temp, 0.05);

      const minT = 80;
      const maxT = 120;
      const clampedTemp = Math.max(minT, Math.min(maxT, displayTemp.current));
      const progress = (clampedTemp - minT) / (maxT - minT);
      
      const isHot = clampedTemp > 100;
      const color = isHot ? COLORS.red : COLORS.cyan;

      ctx.fillStyle = '#222';
      ctx.fillRect(20, 20, 20, 110);

      const fillHeight = progress * 110;
      ctx.fillStyle = color;
      ctx.fillRect(20, 20 + (110 - fillHeight), 20, fillHeight);

      ctx.fillStyle = COLORS.white;
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('H', 30, 12);
      ctx.fillText('C', 30, 145);

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [temp]);

  return <canvas ref={canvasRef} width={60} height={150} />;
};
