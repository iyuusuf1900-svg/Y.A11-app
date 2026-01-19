
import React, { useState } from 'react';
import { analyzeImage, editImageWithPrompt } from '../services/geminiService';

const ImageStudio: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [analysisText, setAnalysisText] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [mode, setMode] = useState<'edit' | 'analyze'>('analyze');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResultImage(null);
        setAnalysisText(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!selectedImage || isProcessing) return;
    setIsProcessing(true);
    setResultImage(null);
    setAnalysisText(null);

    const base64Data = selectedImage.split(',')[1];

    try {
      if (mode === 'analyze') {
        const result = await analyzeImage(base64Data, prompt);
        setAnalysisText(result);
      } else {
        const result = await editImageWithPrompt(base64Data, prompt || 'Make it look better');
        setResultImage(result);
      }
    } catch (error) {
      console.error(error);
      alert('Action failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-white mb-2">Vision Studio</h2>
        <p className="text-slate-400">Analyze details or transform images with natural language.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
            {selectedImage ? (
              <div className="relative group w-full h-full flex items-center justify-center">
                <img src={selectedImage} alt="Original" className="max-h-[400px] w-full object-contain rounded-xl" />
                <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity rounded-xl">
                  <span className="text-white font-medium">Change Photo</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            ) : (
              <label className="flex flex-col items-center cursor-pointer">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-slate-300 font-medium">Click to upload an image</p>
                <p className="text-slate-500 text-sm mt-1">PNG, JPG or WEBP</p>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 shadow-xl space-y-6">
            <div className="flex bg-slate-900 p-1 rounded-xl">
              <button
                onClick={() => setMode('analyze')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${mode === 'analyze' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-300'}`}
              >
                Analyze (Pro)
              </button>
              <button
                onClick={() => setMode('edit')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${mode === 'edit' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-300'}`}
              >
                Edit (Flash)
              </button>
            </div>

            <div className="space-y-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={mode === 'analyze' ? "What do you want to know about this image?" : "e.g. Add a retro filter, remove the background, or make it a sunset scene."}
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              />
              <button
                onClick={processImage}
                disabled={!selectedImage || isProcessing}
                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg ${
                  !selectedImage || isProcessing 
                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                    : mode === 'analyze' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/20' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20'
                }`}
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing with AI...</span>
                  </>
                ) : (
                  <span>{mode === 'analyze' ? 'Analyze Image' : 'Apply AI Edit'}</span>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl flex flex-col">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
            <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
            <span>Result</span>
          </h3>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            {resultImage ? (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <img src={resultImage} alt="Edited Result" className="max-h-[500px] w-full object-contain rounded-xl shadow-2xl" />
                <a 
                  href={resultImage} 
                  download="edited-nexus-image.png"
                  className="mt-6 px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-medium transition-colors"
                >
                  Download Result
                </a>
              </div>
            ) : analysisText ? (
              <div className="w-full bg-slate-900 border border-slate-700 p-6 rounded-2xl h-full overflow-y-auto">
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{analysisText}</p>
              </div>
            ) : (
              <div className="text-center space-y-3 opacity-30">
                <svg className="w-20 h-20 mx-auto text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <p className="text-slate-400">Waiting for AI input...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageStudio;
