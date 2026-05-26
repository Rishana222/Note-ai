import React, { useState } from 'react';
import { Sparkles, FileUp, Type, AlignLeft, FileText, Loader2 } from 'lucide-react';

const NewNote = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [summary, setSummary] = useState("");

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate AI delay
    setTimeout(() => {
      setSummary("This is an AI-generated summary of your note. It automatically captures the key points and action items from your text to help you stay organized.");
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">New Note</h1>
          <p className="text-gray-500 text-sm mt-1">Capture your thoughts and let AI enhance them.</p>
        </div>
        
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
        >
          {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          {isGenerating ? "Generating..." : "Generate AI Summary"}
        </button>
      </div>

      <div className="grid gap-6">
        {/* Main Editor Card */}
        <div className="bg-[#0a0c14] border border-white/5 rounded-2xl p-6 shadow-xl">
          {/* Title Input */}
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5">
            <Type className="text-purple-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Page Title" 
              className="bg-transparent border-none outline-none text-2xl font-bold text-gray-100 placeholder:text-gray-700 w-full"
            />
          </div>

          {/* Content Area */}
          <div className="flex gap-3">
            <AlignLeft className="text-gray-600 w-5 h-5 mt-1 shrink-0" />
            <textarea 
              placeholder="Start writing your note here..."
              className="bg-transparent border-none outline-none text-gray-300 placeholder:text-gray-700 w-full min-h-[300px] resize-none leading-relaxed text-lg"
            />
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
            <div className="flex gap-2">
              <label className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg cursor-pointer transition-colors border border-white/5">
                <FileUp className="w-4 h-4" />
                <span className="text-sm font-medium">Upload PDF/TXT</span>
                <input type="file" className="hidden" accept=".pdf,.txt" />
              </label>
            </div>
            <p className="text-xs text-gray-600 italic">Auto-saving to cloud...</p>
          </div>
        </div>

        {/* AI Summary Section (Conditional) */}
        {(summary || isGenerating) && (
          <div className="bg-gradient-to-b from-[#111421] to-[#0a0c14] border border-purple-500/20 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
            {/* Background Glow Deco */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-600/10 blur-[100px] pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-purple-500/20 rounded-lg">
                <Sparkles className="w-4 h-4 text-purple-400" />
              </div>
              <h2 className="text-sm font-bold text-purple-300 uppercase tracking-widest">AI Generated Summary</h2>
            </div>

            {isGenerating ? (
              <div className="space-y-3">
                <div className="h-4 bg-white/5 rounded-full w-full animate-pulse" />
                <div className="h-4 bg-white/5 rounded-full w-[90%] animate-pulse" />
                <div className="h-4 bg-white/5 rounded-full w-[70%] animate-pulse" />
              </div>
            ) : (
              <div className="flex gap-4">
                <div className="shrink-0">
                  <FileText className="text-gray-600 w-5 h-5" />
                </div>
                <p className="text-gray-300 leading-relaxed italic">
                  "{summary}"
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewNote;