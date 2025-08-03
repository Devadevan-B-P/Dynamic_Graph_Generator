import { useState, useCallback, useMemo } from "react";
import { ToastContainer, toast } from 'react-toastify';
import GraphForm from "./components/GraphForm";
import GraphCanvas from "./components/GraphCanvas";
import ChartSelector from "./components/ChartSelector";

export default function App() {
  const [graphData, setGraphData] = useState(null);
  const [formState, setFormState] = useState({
    type: null,
    title: "",
    xLabel: "",
    yLabel: "",
    points: [{ x: "", y: "" }]
  });
  const [hasNumericError, setHasNumericError] = useState(false);

  const onGenerate = useCallback(() => {
    const hasValidPoints = formState.points.some(p => (p.x !== null && p.x !== '') && (p.y !== null && p.y !== ''));
    if (!hasValidPoints) {
      toast.error("Please enter at least one valid point or upload a file.");
      return;
    }

    const data = formState.points
      .filter((p) => (p.x !== null && p.x !== '') && (p.y !== null && p.y !== ''))
      .map((p) => ({ x: p.x, y: parseFloat(p.y) }));
    
    if (data.some(p => isNaN(p.y))) {
        toast.error("All Y values must be valid numbers.");
        return;
    }

    if (formState.type === "line") {
        const xValues = data.map(p => p.x);
        const uniqueXValues = new Set(xValues);
        if (xValues.length !== uniqueXValues.size) {
          toast.error("Multiple points share the same X-value. A scatter graph may be more suitable for this data.");
          return;
        }
    }

    setGraphData({
      type: formState.type,
      title: formState.title,
      xLabel: formState.xLabel,
      yLabel: formState.yLabel,
      data
    });
  }, [formState]);

  const handleFileSetDataPoints = useCallback((filePoints) => {
    setFormState(prev => ({ ...prev, points: filePoints }));
  }, []);

  const handleFormChange = useCallback((key, value) => {
    const hasNumbers = /[0-9]/.test(value);
    
    if (['title', 'xLabel', 'yLabel'].includes(key) && hasNumbers) {
      if (!hasNumericError) {
        toast.error(`'${key}' cannot include numbers.`);
        setHasNumericError(true);
      }
      return;
    }

    if (hasNumericError && !hasNumbers) {
      setHasNumericError(false);
    }

    setFormState(prev => ({ ...prev, [key]: value }));
  }, [hasNumericError]);

  const handleDataPointChange = useCallback((newPoints) => {
    setFormState(prev => ({ ...prev, points: newPoints }));
  }, []);

  const memoizedGraphData = useMemo(() => graphData, [graphData]);

  const handleSelectChart = useCallback((type) => {
    setFormState(prev => ({ ...prev, type }));
  }, []);

  const handleBackToSelector = useCallback(() => {
    setFormState(prev => ({ ...prev, type: null }));
    setGraphData(null);
  }, []);

  const isFormValid = useMemo(() => {
    const hasValidPoints = formState.points.some(p => (p.x !== null && p.x !== '') && (p.y !== null && p.y !== ''));
    const hasNumericData = !formState.points.some(p => (p.x !== null && p.x !== '') && (p.y !== null && p.y !== '') && (isNaN(parseFloat(p.y))));
    const hasValidLabels = !/[0-9]/.test(formState.title) && !/[0-9]/.test(formState.xLabel) && !/[0-9]/.test(formState.yLabel);
    
    return hasValidPoints && hasNumericData && hasValidLabels;
  }, [formState]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 sm:p-10">
      <h1 className="text-3xl font-bold mb-6 text-center">📊 Dynamic Graph Generator</h1>

      {formState.type ? (
        <>
          <GraphForm
            formState={formState}
            onGenerate={onGenerate}
            onFormChange={handleFormChange}
            onDataPointChange={handleDataPointChange}
            onFileSetDataPoints={handleFileSetDataPoints}
            onBack={handleBackToSelector}
            isFormValid={isFormValid}
          />
          {memoizedGraphData && (
            <GraphCanvas
              type={memoizedGraphData.type}
              title={memoizedGraphData.title}
              xLabel={memoizedGraphData.xLabel}
              yLabel={memoizedGraphData.yLabel}
              data={memoizedGraphData.data}
            />
          )}
        </>
      ) : (
        <ChartSelector onSelectChart={handleSelectChart} />
      )}
      <ToastContainer position="bottom-right" theme="dark" />
    </div>
  );
}