import DataPointInputs from "./DataPointInputs";
import FileUploader from "./FileUploader";

export default function GraphForm({ formState, onGenerate, onFormChange, onDataPointChange, onFileSetDataPoints, onBack, isFormValid }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onGenerate(); }} className="animate-fade-in bg-gray-800 bg-opacity-40 backdrop-blur-md p-6 rounded-xl shadow-2xl border border-gray-700 transition-all duration-300 ease-in-out">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Graph Type: {formState.type.charAt(0).toUpperCase() + formState.type.slice(1)}</h2>
        <button 
          type="button" 
          onClick={onBack} 
          className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg shadow-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Back
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <input
          type="text"
          placeholder="Title"
          value={formState.title}
          onChange={(e) => onFormChange("title", e.target.value)}
          className="flex-1 p-3 rounded-lg bg-gray-900 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
          aria-label="Graph Title"
        />
        <input
          type="text"
          placeholder="X Label"
          value={formState.xLabel}
          onChange={(e) => onFormChange("xLabel", e.target.value)}
          className="flex-1 p-3 rounded-lg bg-gray-900 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
          aria-label="X-axis Label"
        />
        <input
          type="text"
          placeholder="Y Label"
          value={formState.yLabel}
          onChange={(e) => onFormChange("yLabel", e.target.value)}
          className="flex-1 p-3 rounded-lg bg-gray-900 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
          aria-label="Y-axis Label"
        />
      </div>

      <DataPointInputs
        dataPoints={formState.points}
        setDataPoints={onDataPointChange}
      />
      
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {formState.type !== 'line' && formState.type !== 'scatter' && (
          <FileUploader setDataPoints={onFileSetDataPoints} />
        )}
        <button 
          type="submit" 
          disabled={!isFormValid} 
          className={`px-6 py-3 font-bold rounded-lg shadow-lg transition-all duration-300 ease-in-out transform ${isFormValid ? 'bg-green-500 text-white hover:bg-green-600 hover:scale-105' : 'bg-gray-500 text-gray-300 cursor-not-allowed'}`}
        >
          ⛷️ Generate Graph
        </button>
      </div>
    </form>
  );
}