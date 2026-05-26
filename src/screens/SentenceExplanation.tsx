import React from 'react';
import Markdown from 'react-markdown';
import { SentenceData } from '../data/mock';

export default function SentenceExplanation({ sentence, onClose }: { sentence: SentenceData, onClose: () => void }) {
  const explanation = sentence.explanation;

  return (
    <div className="h-full bg-[#EBF0F5] flex flex-col shadow-[0_-20px_60px_rgba(0,0,0,0.15)] rounded-t-[40px] relative overflow-hidden border-2 border-b-0 border-[#D9E1EC]">
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-slate-300 rounded-full z-10"></div>
      
      <button 
         className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 bg-white/50 hover:bg-white rounded-full flex items-center justify-center w-8 h-8 transition-colors z-10"
         onClick={onClose}
      >
         ✕
      </button>

      <div className="flex-1 overflow-y-auto px-6 py-10 mt-2">
        <div className="space-y-8 pr-2">
          {/* Sentence Focus */}
          <div>
            <h3 className="font-[900] mb-4 text-[18px] text-[#FF8B66] flex items-center gap-3">
              <span className="w-2 h-5 bg-[#FF8B66] rounded-full inline-block shadow-sm"></span>
              原句与翻译
            </h3>
            <p className="text-[18px] leading-[1.8] mb-4 font-[800] text-slate-800 bg-white p-5 rounded-[24px] border-2 border-[#EBF0F5] shadow-sm">
              {sentence.english}
            </p>
            <p className="text-[16px] leading-[1.7] font-[700] bg-white p-5 rounded-[24px] border-2 border-[#EBF0F5] text-slate-600 shadow-sm relative">
              <span className="absolute -left-2 top-6 w-4 h-4 bg-white border-t-2 border-l-2 border-[#EBF0F5] -rotate-45 rounded-[4px]"></span>
              {explanation?.translation || sentence.chinese}
            </p>
          </div>

          {explanation && explanation.structure && (
            <div>
               <h3 className="font-[900] mb-4 text-[18px] text-[#6B8EFF] flex items-center gap-3">
                 <span className="w-2 h-5 bg-[#6B8EFF] rounded-full inline-block shadow-sm"></span>
                 句子结构分析
               </h3>
               <div className="bg-white p-6 rounded-[24px] border-2 border-[#EBF0F5] shadow-sm space-y-3 text-[16px] font-[600] text-slate-700 leading-relaxed">
                 {explanation.structure.map((item, i) => (
                   <div key={i} className="[&_strong]:font-[900] [&_strong]:text-slate-800 [&_p]:my-2">
                     <span className="mr-2 text-[#6B8EFF]">★</span>
                     <div className="inline-block align-top max-w-[90%]"><Markdown>{item}</Markdown></div>
                   </div>
                 ))}
               </div>
            </div>
          )}

          {explanation && explanation.grammar && (
            <div>
               <h3 className="font-[900] mb-4 text-[18px] text-[#67D5B5] flex items-center gap-3">
                 <span className="w-2 h-5 bg-[#67D5B5] rounded-full inline-block shadow-sm"></span>
                 核心语法拆解
               </h3>
               <div className="bg-white p-6 rounded-[24px] border-2 border-[#EBF0F5] shadow-sm space-y-3 text-[16px] font-[600] text-slate-700 leading-relaxed">
                 {explanation.grammar.map((item, i) => (
                   <div key={i} className="[&_strong]:font-[900] [&_strong]:text-slate-800 [&_p]:my-2">
                     <span className="mr-2 text-[#67D5B5]">★</span>
                     <div className="inline-block align-top max-w-[90%]"><Markdown>{item}</Markdown></div>
                   </div>
                 ))}
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
