import { useEffect, useRef } from "react";

export default function BarChartRenderer({ canvasRef, data, padding, graphWidth, graphHeight, maxY, xLabel, yLabel, title }) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const barWidth = graphWidth / data.length;

    data.forEach((d, i) => {
      const x = padding + i * barWidth;
      const y = canvas.height - padding - (d.y / maxY) * graphHeight;
      const h = (d.y / maxY) * graphHeight;
      ctx.fillStyle = `hsl(${(i * 360) / data.length}, 60%, 55%)`;
      ctx.fillRect(x + 5, y, barWidth - 10, h);
      
      ctx.fillStyle = "#fff";
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`(${d.x}, ${d.y})`, x + barWidth / 2, y - 5);
    });
  }, [canvasRef, data, padding, graphWidth, graphHeight, maxY, xLabel, yLabel, title]);

  return null;
}