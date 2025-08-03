import { useState } from "react";

const DataPointInputs = ({ dataPoints, setDataPoints }) => {
  const handleChange = (index, field, value) => {
    // Only allow digits, a negative sign, and a single decimal point
    const filteredValue = value.replace(/[^\d.-]/g, '');
    const updated = [...dataPoints];
    updated[index][field] = filteredValue;
    setDataPoints(updated);
  };

  const addPoint = () => {
    setDataPoints([...dataPoints, { x: '', y: '' }]);
  };

  const removePoint = (index) => {
    const updated = [...dataPoints];
    updated.splice(index, 1);
    setDataPoints(updated);
  };
  
  return (
    <div>
      <h3 className="font-semibold mb-2">Data Points</h3>
      {dataPoints.map((point, index) => (
        <div key={index} className="mb-4">
          <div className="flex gap-2 mb-1">
            <input
              className={`border p-2 w-full text-black`}
              type="text" // Change type back to text for more control
              placeholder="X"
              value={point.x}
              onChange={(e) => handleChange(index, 'x', e.target.value)}
              aria-label={`X value for data point ${index + 1}`}
            />
            <input
              className={`border p-2 w-full text-black`}
              type="text" // Change type back to text
              placeholder="Y"
              value={point.y}
              onChange={(e) => handleChange(index, 'y', e.target.value)}
              aria-label={`Y value for data point ${index + 1}`}
            />
            <button
              className="bg-red-500 text-white px-3"
              onClick={() => removePoint(index)}
              aria-label={`Remove data point ${index + 1}`}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
      <button type="button" className="bg-blue-500 text-white px-4 py-2 mt-2" onClick={addPoint}>
        ➕ Add Data Point
      </button>
    </div>
  );
};

export default DataPointInputs;