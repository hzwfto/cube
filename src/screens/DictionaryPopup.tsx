import React from 'react';
import { Volume2 } from 'lucide-react';

export default function DictionaryPopup({ word, onClose }: { word: string, onClose: () => void }) {
  // Simple mock data for any word
  const mockPhonetic = `[${word.substring(0, 3)}...]`;
  
  return (
    <div className="bg-white rounded-[32px] shadow-[0_16px_40px_rgba(0,0,0,0.2)] border-2 border-[#EBF0F5] overflow-hidden w-64 animate-in fade-in zoom-in-95 duration-200 relative">
      <button 
         className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
         onClick={onClose}
      >
         <span className="sr-only">Close</span>
         <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"></path></svg>
      </button>

      <div className="px-6 pt-6 pb-4">
        <h3 className="text-[24px] font-[900] text-slate-800 mb-1">{word.toLowerCase()}</h3>
        <div className="flex items-center gap-2 text-slate-500 mb-5">
          <span className="text-[15px] font-[600]">{mockPhonetic}</span>
          <button className="text-[#6B8EFF] hover:text-[#5b7ce3] active:scale-95 transition-transform p-1">
             <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3 text-[14px]">
             <span className="text-[#67D5B5] font-[800] italic shrink-0 w-8">v.</span>
             <span className="text-slate-700 font-[600]">To {word} playfully</span>
          </div>
          <div className="flex items-start gap-3 text-[14px]">
             <span className="text-[#6B8EFF] font-[800] italic shrink-0 w-8">n.</span>
             <span className="text-slate-700 font-[600]">The act of {word}ing</span>
          </div>
          <div className="flex items-start gap-3 text-[14px]">
             <span className="text-[#FFC947] font-[800] italic shrink-0 w-8">adj.</span>
             <span className="text-slate-700 font-[600]">Very {word}</span>
          </div>
        </div>
      </div>
      
      <div className="bg-[#EBF0F5] border-t-2 border-[#D9E1EC] px-6 py-4 flex flex-col gap-3 justify-center items-center">
         <span className="text-[13px] text-slate-500 font-[800]">Level: ★★★☆☆</span>
         <button className="w-full text-[14px] bg-white text-[#FF8B66] font-[900] py-2 rounded-[16px] border-2 border-[#FF8B66]/30 hover:bg-[#FF8B66]/10 active:scale-95 transition-all shadow-sm">
           + Add Word
         </button>
      </div>
    </div>
  );
}
