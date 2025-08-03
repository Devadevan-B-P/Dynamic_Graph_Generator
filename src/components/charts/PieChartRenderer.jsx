import { useEffect, useRef } from "react";

export default function PieChartRenderer({ canvasRef, data, total }) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let angle = 0;
    
    data.forEach((d, i) => {
      const sliceAngle = (d.y / total) * 2 * Math.PI;
      ctx.beginPath();
      ctx.moveTo(300, 200);
      ctx.arc(300, 200, 150, angle, angle + sliceAngle);
      angle += sliceAngle;
      ctx.fillStyle = `hsl(${(i * 360) / data.length}, 70%, 60%)`;
      ctx.fill();
      ctx.strokeStyle = "#222";
      ctx.stroke();

      const labelAngle = angle - sliceAngle / 2;
      const labelRadius = 160;
      const labelX = 300 + Math.cos(labelAngle) * labelRadius;
      const labelY = 200 + Math.sin(labelAngle) * labelRadius;
      ctx.fillStyle = "#fff";
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${d.x}: ${d.y}`, labelX, labelY);
    });
  }, [canvasRef, data, total]);

  return null;
}