import { useEffect, useRef } from "react";

export default function ScatterChartRenderer({ canvasRef, data, padding, graphWidth, graphHeight, maxY, minX, maxX, xLabel, yLabel, title }) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const xScale = graphWidth / (data.length > 1 ? (maxX - minX) : 1);

    data.forEach((d) => {
      const xPos = padding + (parseFloat(d.x) - minX) * xScale;
      const yPos = canvas.height - padding - (d.y / maxY) * graphHeight;
      
      ctx.fillStyle = "#0af";
      ctx.beginPath();
      ctx.arc(xPos, yPos, 5, 0, 2 * Math.PI);
      ctx.fill();

      ctx.fillStyle = "#fff";
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`(${d.x}, ${d.y})`, xPos, yPos - 5);
    });
  }, [canvasRef, data, padding, graphWidth, graphHeight, maxY, minX, maxX, xLabel, yLabel, title]);

  return null;
}