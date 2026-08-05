export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export const lerp = (start: number, end: number, amt: number) => {
  return (1 - amt) * start + amt * end;
};

export const formatSpeed = (speed: number) => Math.floor(speed).toString().padStart(3, '0');

export const formatRPM = (rpm: number) => Math.floor(rpm).toString().padStart(4, '0');

export const degToRad = (deg: number) => (deg * Math.PI) / 180;

export const drawArc = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  color: string,
  lineWidth: number
) => {
  ctx.beginPath();
  ctx.arc(x, y, radius, startAngle, endAngle);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
};
