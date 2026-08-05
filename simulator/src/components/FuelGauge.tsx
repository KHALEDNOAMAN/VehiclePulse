import { useEffect, useRef } from 'react';
import { COLORS } from '../utils/constants';
import { lerp } from '../utils/helpers';

interface Props {
  fuel: number; // 0 to 100
}

export const FuelGauge = ({ fuel }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const displayFuel = useRef(100);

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
      displayFuel.current = lerp(displayFuel.current, fuel, 0.05);

      const isLow = displayFuel.current < 20;
      const isCritical = displayFuel.current < 10;
      const color = isCritical ? COLORS.red : isLow ? COLORS.orange : COLORS.green;

      // Draw background bar
      ctx.fillStyle = '#222';
      ctx.fillRect(20, 20, 20, 110);

      // Draw fuel level
      const fillHeight = (displayFuel.current / 100) * 110;
      ctx.fillStyle = color;
      ctx.fillRect(20, 20 + (110 - fillHeight), 20, fillHeight);

      // Draw labels
      ctx.fillStyle = COLORS.white;
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('F', 30, 12);
      ctx.fillText('E', 30, 145);

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [fuel]);

  return <canvas ref={canvasRef} width={60} height={150} />;
};
