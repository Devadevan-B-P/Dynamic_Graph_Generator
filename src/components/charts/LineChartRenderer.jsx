import { useEffect, useRef } from "react";

export default function LineChartRenderer({ canvasRef, data, padding, graphWidth, graphHeight, maxY, minX, maxX, xLabel, yLabel, title }) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const xScale = graphWidth / (data.length > 1 ? (maxX - minX) : 1);

    ctx.beginPath();
    data.forEach((d, i) => {
      const xPos = padding + (parseFloat(d.x) - minX) * xScale;
      const yPos = canvas.height - padding - (d.y / maxY) * graphHeight;

      if (i === 0) ctx.moveTo(xPos, yPos);
      else ctx.lineTo(xPos, yPos);
    });
    ctx.strokeStyle = "#0af";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Plotting data points and labels after the line is drawn
    data.forEach((d) => {
      const xPos = padding + (parseFloat(d.x) - minX) * xScale;
      const yPos = canvas.height - padding - (d.y / maxY) * graphHeight;
      ctx.fillStyle = "#fff";
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`(${d.x}, ${d.y})`, xPos, yPos - 5);
    });
  }, [canvasRef, data, padding, graphWidth, graphHeight, maxY, minX, maxX, xLabel, yLabel, title]);

  return null;
}