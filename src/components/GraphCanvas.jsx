import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title as ChartTitle, Tooltip, Legend, PointElement, LineElement, ArcElement, Filler } from 'chart.js';
import { Bar, Line, Pie, Scatter } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ChartTitle,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement,
  Filler
);

export default function GraphCanvas({ type, title, xLabel, yLabel, data }) {
  const [minX, maxX] = React.useMemo(() => {
    if (!data || data.length === 0) return [0, 0];
    const xValues = data.map(p => parseFloat(p.x));
    return [Math.min(...xValues), Math.max(...xValues)];
  }, [data]);

  const [minY, maxY] = React.useMemo(() => {
    if (!data || data.length === 0) return [0, 0];
    const yValues = data.map(p => p.y);
    const min = Math.min(...yValues);
    const max = Math.max(...yValues);
    return [min, max];
  }, [data]);

  const xPadding = React.useMemo(() => {
    const range = maxX - minX;
    return range > 0 ? range * 0.1 : 1;
  }, [minX, maxX]);

  const yPadding = React.useMemo(() => {
    const range = maxY - minY;
    return range > 0 ? range * 0.1 : 1;
  }, [minY, maxY]);

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { font: { size: 14, color: '#ffffff' } } },
      title: {
        display: true,
        text: title,
        font: { size: 18, weight: 'bold', color: '#ffffff' },
        padding: { top: 10, bottom: 20 }
      },
      tooltip: {
        callbacks: {
          label: (context) => `Value: ${context.parsed.y || context.raw}`
        },
        bodyFont: { size: 14 },
        titleFont: { size: 15 }
      }
    },
    layout: {
      padding: { top: 20, bottom: 50, left: 50, right: 30 }
    },
    clip: false,
  };

  let chartComponent;
  switch (type) {
    case 'bar':
      const barData = {
        labels: data.map(p => p.x),
        datasets: [{
          label: yLabel,
          data: data.map(p => p.y),
          backgroundColor: data.map((d, i) => `hsl(${(i * 360) / data.length}, 70%, 55%)`),
          borderColor: 'rgba(0,0,0,0.5)',
          borderWidth: 1,
          barThickness: 60,
        }],
      };
      const barOptions = {
        ...commonOptions,
        scales: {
          x: {
            title: { display: true, text: xLabel, font: { size: 16, weight: 'bold', color: '#ffffff' }, padding: { top: 10 } },
            ticks: { font: { size: 14, color: '#ffffff' }, maxRotation: 45, minRotation: 0, autoSkip: true, },
            grid: { display: false, color: "rgba(255,255,255,0.1)" },
          },
          y: {
            title: { display: true, text: yLabel, font: { size: 16, weight: 'bold', color: '#ffffff' }, padding: { bottom: 10 } },
            ticks: { font: { size: 14, color: '#ffffff' }, },
            beginAtZero: true,
            min: 0,
            max: maxY + yPadding,
            grid: { color: "rgba(255,255,255,0.1)" },
          },
        },
      };
      chartComponent = <Bar options={barOptions} data={barData} />;
      break;
      
    case 'line':
      const lineData = {
        datasets: [{
          label: yLabel,
          data: data.map(p => ({ x: parseFloat(p.x), y: p.y })),
          borderColor: `hsl(200, 80%, 50%)`,
          backgroundColor: `hsla(200, 80%, 50%, 0.1)`,
          borderWidth: 3,
          pointRadius: 6,
          pointHoverRadius: 8,
          fill: true,
          tension: 0.3
        }],
      };
      const lineOptions = {
        ...commonOptions,
        scales: {
          x: {
            type: 'linear',
            title: { display: true, text: xLabel, font: { size: 16, weight: 'bold', color: '#ffffff' }, padding: { top: 10 } },
            ticks: { font: { size: 14, color: '#ffffff' } },
            min: minX - xPadding,
            max: maxX + xPadding,
            grid: { color: "rgba(255,255,255,0.1)" },
          },
          y: {
            type: 'linear',
            title: { display: true, text: yLabel, font: { size: 16, weight: 'bold', color: '#ffffff' }, padding: { bottom: 10 } },
            ticks: { font: { size: 14, color: '#ffffff' } },
            min: minY - yPadding,
            max: maxY + yPadding,
            grid: { color: "rgba(255,255,255,0.1)" },
          },
        },
      };
      chartComponent = <Line options={lineOptions} data={lineData} />;
      break;

    case 'scatter':
      const scatterData = {
        datasets: [{
          label: yLabel,
          data: data.map(p => ({ x: parseFloat(p.x), y: p.y })),
          backgroundColor: `hsl(330, 70%, 50%)`,
          pointRadius: 8,
          pointHoverRadius: 10,
          pointStyle: 'circle',
        }],
      };
      const scatterOptions = {
        ...commonOptions,
        scales: {
          x: {
            type: 'linear',
            position: 'bottom',
            title: { display: true, text: xLabel, font: { size: 16, weight: 'bold', color: '#ffffff' }, padding: { top: 10 } },
            ticks: { font: { size: 14, color: '#ffffff' } },
            min: minX - xPadding,
            max: maxX + xPadding,
            grid: { color: "rgba(255,255,255,0.1)" }
          },
          y: {
            type: 'linear',
            title: { display: true, text: yLabel, font: { size: 16, weight: 'bold', color: '#ffffff' }, padding: { bottom: 10 } },
            ticks: { font: { size: 14, color: '#ffffff' } },
            min: minY - yPadding,
            max: maxY + yPadding,
            beginAtZero: false,
            grid: { color: "rgba(255,255,255,0.1)" }
          },
        },
      };
      chartComponent = <Scatter options={scatterOptions} data={scatterData} />;
      break;

    case 'pie':
      const pieData = {
        labels: data.map(p => p.x),
        datasets: [{
          label: yLabel,
          data: data.map(p => p.y),
          backgroundColor: data.map((d, i) => `hsl(${(i * 360) / data.length}, 70%, 55%)`),
          borderColor: 'rgba(255, 255, 255, 0.8)',
          borderWidth: 2,
          hoverOffset: 20,
        }],
      };
      const pieOptions = {
        ...commonOptions,
        plugins: {
          ...commonOptions.plugins,
          legend: {
            ...commonOptions.plugins.legend,
            position: 'right',
            labels: {
              font: { size: 14 },
              padding: 20,
              color: '#ffffff'
            }
          }
        },
      };
      chartComponent = <Pie options={pieOptions} data={pieData} />;
      break;
      
    default:
      chartComponent = (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-300 text-xl">Select a valid chart type</p>
        </div>
      );
      break;
  }

  return (
    <div className="mt-4 w-full" style={{ height: '70vh', minHeight: '500px' }}>
      {chartComponent}
    </div>
  );
}