import React from 'react';
import barIcon from '../assets/bar.jpg';
import lineIcon from '../assets/line.jpg';
import pieIcon from '../assets/pie.jpg';
import scatterIcon from '../assets/scatter.jpg';

const charts = [
    { type: 'bar', name: 'Bar Chart', icon: barIcon },
    { type: 'line', name: 'Line Chart', icon: lineIcon },
    { type: 'pie', name: 'Pie Chart', icon: pieIcon },
    { type: 'scatter', name: 'Scatter Chart', icon: scatterIcon },
];

export default function ChartSelector({ onSelectChart }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] py-8 px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-white tracking-wide">
                    Select which graph you want to create
                </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl">
                {charts.map((chart) => (
                    <div
                        key={chart.type}
                        onClick={() => onSelectChart(chart.type)}
                        className="relative p-4 rounded-2xl shadow-xl backdrop-blur-md bg-white bg-opacity-5 border border-white border-opacity-10 cursor-pointer transition duration-300 ease-in-out transform hover:scale-[1.03] hover:bg-opacity-10"
                    >
                        <div className="flex flex-col items-center justify-center">
                            <div className="mb-2 flex justify-center w-12 h-12">
                                <img
                                    src={chart.icon}
                                    alt={chart.name}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <h3 className="text-md font-semibold text-white tracking-wide text-center">
                                {chart.name}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}