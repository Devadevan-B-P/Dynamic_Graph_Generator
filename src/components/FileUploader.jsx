import React from 'react';
import { toast } from 'react-toastify';

export default function FileUploader({ setDataPoints }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text.trim().split('\n').map(row => {
        const parts = row.split(',');
        const x = parts[0];
        const y = parts[1];
        const label = parts[2] || '';
        
        if (x && !isNaN(parseFloat(y))) {
          return { x: x.trim(), y: parseFloat(y.trim()), label: label.trim() };
        }
        return null;
      }).filter(row => row !== null);
      
      if (rows.length > 0) {
        setDataPoints(rows);
      } else {
        toast.error("Invalid CSV format. Please ensure each row has at least an X and a numeric Y value.");
      }
    };
    reader.readAsText(file);
  };

  return <input type="file" accept=".csv" onChange={handleFile} className="border p-2 w-full text-black" aria-label="Upload CSV file for data points" />;
}