import React, { useState } from 'react';
import { ChevronLeft, Volume2, Mic, Play, Loader2 } from 'lucide-react';
import { Article } from '../data/mock';
import { cn } from '../lib/utils';

export default function ReadAloud({ article, onBack, onNavigate }: { article: Article, onBack: () => void, onNavigate: (screen: string) => void }) {
  const [readMode, setReadMode] = useState<'sentence' | 'paragraph'>('sentence');
  const [activePara, setActivePara] = useState(0);
  const [activeSent, setActiveSent] = useState(0);
  
  const [isRecording, setIsRecording] = useState(false);
  const [isAssessing, setIsAssessing] = useState(false);
  const [scoresSent, setScoresSent] = useState<Record<string, { score: number, fluency: number, accuracy: number, completeness: number }>>({});
  const [scoresPara, setScoresPara] = useState<Record<number, { score: number, fluency: number, accuracy: number, completeness: number }>>({});
  
  const currentParagraph = article.content[activePara];
  
  const triggerAssessment = () => {
    setIsAssessing(true);
    // Simulate API call for assessment
    setTimeout(() => {
      const generateScore = () => Math.floor(Math.random() * 15) + 85; // 85-100
      const scoreData = {
        score: generateScore(),
        fluency: generateScore(),
        accuracy: generateScore(),
        completeness: generateScore()
      };
      
      if (readMode === 'sentence') {
        const curSentId = currentParagraph.sentences[activeSent].id;
        setScoresSent(prev => ({ ...prev, [curSentId]: scoreData }));
        setIsAssessing(false);
        
        // Auto advance to next sentence after successful read
        if (activeSent < currentParagraph.sentences.length - 1) {
           setTimeout(() => setActiveSent(prev => prev + 1), 1000);
        }
      } else {
        setScoresPara(prev => ({ ...prev, [activePara]: scoreData }));
        setIsAssessing(false);
      }
    }, 1200);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (isAssessing) return;
    setIsRecording(true);
  };

  const handlePointerUp = () => {
    if (!isRecording) return;
    setIsRecording(false);
    triggerAssessment();
  };

  const handleToggleRecording = () => {
    if (isAssessing) return;
    
    if (isRecording) {
      setIsRecording(false);
      triggerAssessment();
    } else {
      setIsRecording(true);
    }
  };

  const renderScoreBreakdown = (scoreData: { score: number, fluency: number, accuracy: number, completeness: number }) => (
    <div className="bg-[#EBF0F5] rounded-[20px] p-4 mb-4 flex justify-between px-6 text-center border-2 border-[#D9E1EC] shadow-inner relative animate-in fade-in zoom-in-95">
      <div className="flex flex-col relative">
        <div className="text-[#FF8B66] text-[20px] font-[900]">{scoreData.score}</div>
        <div className="text-[12px] text-slate-500 font-[800] mt-1">总分</div>
      </div>
      <div className="w-[2px] bg-[#D9E1EC] my-1 rounded-full"></div>
      <div className="flex flex-col">
        <div className="text-[#6B8EFF] text-[20px] font-[900]">{scoreData.fluency}%</div>
        <div className="text-[12px] text-slate-500 font-[800] mt-1">流利度</div>
      </div>
      <div className="flex flex-col">
        <div className="text-[#67D5B5] text-[20px] font-[900]">{scoreData.accuracy}%</div>
        <div className="text-[12px] text-slate-500 font-[800] mt-1">准确度</div>
      </div>
      <div className="flex flex-col">
        <div className="text-[#FFC947] text-[20px] font-[900]">{scoreData.completeness}%</div>
        <div className="text-[12px] text-slate-500 font-[800] mt-1">完整度</div>
      </div>
    </div>
  );

  const renderControls = (scoreData: any) => (
    <div className="flex items-center justify-center gap-4 mt-4">
      <button className="w-12 h-12 rounded-[16px] border-2 border-[#EBF0F5] flex items-center justify-center bg-white shadow-sm text-[#6B8EFF] transition-transform active:scale-95 disabled:opacity-50" disabled={isRecording || isAssessing}>
        <Volume2 className="w-6 h-6 -ml-0.5" />
      </button>
      
      <button 
        {...(readMode === 'sentence' ? {
          onPointerDown: handlePointerDown,
          onPointerUp: handlePointerUp,
          onPointerLeave: handlePointerUp,
        } : {
          onClick: handleToggleRecording
        })}
        disabled={isAssessing}
        className={cn(
          "flex-1 rounded-[20px] h-[52px] flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all duration-200 select-none cursor-pointer border-b-[4px]",
          isAssessing ? "bg-slate-400 border-slate-500 text-white cursor-not-allowed" :
          isRecording ? "bg-[#FF8B66] border-[#e67554] text-white scale-[0.98] border-b-2 mt-0.5" : "bg-[#67D5B5] border-[#53b89b] text-white active:bg-[#5bc0a3] active:border-b-2 active:mt-0.5"
        )}
      >
        {isAssessing ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin" />
            <span className="font-[800] tracking-wide text-[16px]">评分中...</span>
          </>
        ) : isRecording ? (
          <>
            <div className="flex gap-1 items-center justify-center"><div className="w-2 h-2.5 bg-white rounded-full animate-pulse" /><div className="w-2 h-5 bg-white rounded-full animate-pulse delay-75" /><div className="w-2 h-3.5 bg-white rounded-full animate-pulse delay-150" /></div>
            <span className="font-[800] tracking-wide ml-2 text-[16px]">{readMode === 'sentence' ? '松开完成' : '结束朗读'}</span>
          </>
        ) : (
          <>
            <div className="bg-white/30 p-1.5 rounded-full"><Mic className="w-5 h-5 text-white" /></div>
            <div className="w-[2px] h-4 bg-white/40 shadow-sm opacity-50 rounded-full"></div>
            <span className="font-[800] tracking-wide text-[16px]">{readMode === 'sentence' ? '按住朗读' : '开始朗读'}</span>
          </>
        )}
      </button>

      <button className="w-12 h-12 rounded-[16px] border-2 border-[#EBF0F5] flex items-center justify-center bg-white shadow-sm text-[#FFC947] transition-transform active:scale-95 disabled:opacity-50" disabled={isRecording || isAssessing || !scoreData}>
        <Play className="w-6 h-6 ml-1" />
      </button>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-[#EBF0F5] relative">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between z-10 sticky top-0 bg-[#EBF0F5]">
        <button onClick={onBack} className="w-[42px] h-[42px] bg-white hover:bg-gray-50 transition-colors rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-slate-700">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-[800] text-slate-800 tracking-wide">朗读评测</h1>
        <button onClick={() => onNavigate('combinedReport')} className="text-[13px] text-[#433A70] font-[800] bg-white shadow-sm rounded-[12px] px-3 py-2 active:scale-95 transition-transform border border-[#EBF0F5]">
          看报告
        </button>
      </div>

      {/* Top Banner & Tabs */}
      <div className="bg-[#EBF0F5] px-5 pt-2 pb-3 z-10 flex flex-col gap-4">
         <h2 className="text-[20px] font-[900] text-slate-800 leading-snug">
           {article.title}
         </h2>
         
         {/* Mode Switcher */}
         <div className="bg-[#D9E1EC]/60 p-[5px] rounded-[20px] flex">
           <button 
             onClick={() => setReadMode('sentence')}
             className={cn("flex-1 py-3 text-[14px] font-[800] rounded-[16px] transition-all", readMode === 'sentence' ? "bg-white text-slate-800 shadow-[0_4px_12px_rgba(0,0,0,0.06)]" : "text-slate-500 hover:text-slate-700")}
           >
             逐句朗读
           </button>
           <button 
             onClick={() => setReadMode('paragraph')}
             className={cn("flex-1 py-3 text-[14px] font-[800] rounded-[16px] transition-all", readMode === 'paragraph' ? "bg-white text-slate-800 shadow-[0_4px_12px_rgba(0,0,0,0.06)]" : "text-slate-500 hover:text-slate-700")}
           >
             段落朗读
           </button>
         </div>

         <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide py-2">
            {article.content.map((para, i) => (
              <button 
                key={para.id}
                onClick={() => { setActivePara(i); setActiveSent(0); }}
                className={cn(
                  "font-[800] px-5 py-2.5 rounded-[16px] text-[14px] shrink-0 transition-transform active:scale-95 border-b-[3px]",
                  i === activePara ? "bg-[#FFC947] text-white border-[#eebb33] shadow-[0_4px_10px_rgba(255,201,71,0.3)]" : "bg-white text-slate-600 border-[#EBF0F5]"
                )}
              >
                Para. {i + 1}
              </button>
            ))}
         </div>
      </div>

      {readMode === 'sentence' ? (
        <div className="flex-1 overflow-y-auto pb-6 bg-[#EBF0F5] px-5 space-y-4">
          {currentParagraph.sentences.map((item, index) => {
            const isActive = index === activeSent;
            const scoreData = scoresSent[item.id];
            
            return (
               <div 
                 key={item.id} 
                 className={cn(
                   "rounded-[28px] overflow-hidden border-2 transition-all duration-300 relative",
                   isActive ? "bg-white border-[#6B8EFF]/30 shadow-[0_8px_24px_rgba(107,142,255,0.15)]" : "bg-white/50 border-transparent shadow-sm opacity-80"
                 )}
                 onClick={() => !isRecording && !isAssessing && setActiveSent(index)}
               >
                  {scoreData && !isActive && (
                    <div className="absolute top-0 right-0 bg-[#67D5B5] text-white text-[13px] font-[900] px-3 py-1 rounded-bl-[16px]">
                      {scoreData.score}
                    </div>
                  )}
                  
                  <div className="px-5 py-5 pt-6">
                     <p className={cn("text-[18px] font-[700] mb-3 transition-colors", isActive ? "text-slate-800" : "text-slate-600")}>{item.english}</p>
                     <p className="text-[15px] text-slate-500 font-[600]">{item.chinese}</p>
                     
                     {isActive && (
                       <div className="mt-6 mb-2 animate-in fade-in slide-in-from-top-4 duration-300 cursor-default" onClick={e => e.stopPropagation()}>
                         {scoreData && !isRecording && !isAssessing && renderScoreBreakdown(scoreData)}
                         {renderControls(scoreData)}
                       </div>
                     )}
                  </div>
               </div>
            )
          })}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pb-6 bg-[#EBF0F5] px-5">
           <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_24px_rgba(149,157,165,0.15)] border-2 border-[#FFC947]/30 relative overflow-hidden">
             {scoresPara[activePara] && (
               <div className="absolute top-0 right-0 bg-[#67D5B5] text-white text-[14px] font-[900] px-4 py-1.5 rounded-bl-[20px] z-10">
                 {scoresPara[activePara].score} 分
               </div>
             )}
             <div className="pt-2">
                <p className="text-[18px] text-slate-800 font-[700] mb-6 leading-[1.8] text-justify tracking-wide">
                  {currentParagraph.sentences.map(s => s.english).join(' ')}
                </p>
                
                <div className="bg-[#F8FAFC] p-4 rounded-[24px] border-2 border-[#EBF0F5] mb-6 relative">
                   <div className="absolute -top-2.5 left-6 w-5 h-5 bg-[#F8FAFC] border-t-2 border-l-2 border-[#EBF0F5] rotate-45 rounded-[4px]"></div>
                   <p className="text-[15px] text-slate-600 font-[600] leading-relaxed text-justify relative z-10">
                     {currentParagraph.sentences.map(s => s.chinese).join('')}
                   </p>
                </div>

                <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                  {scoresPara[activePara] && !isRecording && !isAssessing && renderScoreBreakdown(scoresPara[activePara])}
                  {renderControls(scoresPara[activePara])}
                </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}
