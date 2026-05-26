import React, { useState } from 'react';
import { ChevronLeft, Play, Share2 } from 'lucide-react';
import { Article, questions } from '../data/mock';
import { cn } from '../lib/utils';

const PracticeContent = ({ article }: { article: Article }) => (
    <div className="pb-10 pt-4 px-5 animate-in fade-in space-y-4">
        <div className="bg-white rounded-[24px] p-5 shadow-[0_8px_24px_rgba(149,157,165,0.15)] flex flex-col items-center">
            <span className="text-[18px] font-[800] text-slate-800 mb-2">{article.title}</span>
            <div className="flex items-center gap-2 text-slate-500">
               <span className="text-[14px] font-[700]">得分：</span>
               <div className="flex gap-1 text-[#FFC947]">
                 {'★'.repeat(3)}
                 <span className="text-[#EBF0F5]">{'★'.repeat(2)}</span>
               </div>
            </div>
        </div>

        <div className="bg-white rounded-[32px] border-2 border-[#EBF0F5] shadow-[0_8px_24px_rgba(149,157,165,0.15)] overflow-hidden">
           {/* Question 1 (Wrong) */}
           <div className="px-5 py-6">
             <div className="flex items-start gap-3 mb-4">
                <span className="text-white bg-[#FF8B66] px-3 py-1 rounded-[10px] font-[800] text-[14px] shrink-0">1/5</span>
                <p className="text-slate-800 text-[16px] leading-[1.6] font-[700] mt-0.5">
                  According to the last paragraph, which of the following statements is TRUE?
                </p>
             </div>

             <div className="space-y-3 pl-[48px] mb-5">
                {questions[0].options.map(opt => {
                  let circleClass = "border-slate-200 text-slate-500 bg-white";
                  let textClass = "text-slate-600";
                  
                  if (opt.id === 'B') {
                    circleClass = "bg-[#FF8B66] border-[#FF8B66] text-white font-[900]";
                    textClass = "text-[#FF8B66] font-[800]";
                  }
                  
                  return (
                    <div key={opt.id} className={cn("flex items-start gap-4 p-3 rounded-[16px] transition-colors", opt.id === 'B' ? "bg-[#FF8B66]/10" : "")}>
                        <div className={cn(
                          "w-7 h-7 shrink-0 rounded-full border-2 flex items-center justify-center text-[13px] font-[800] transition-colors mt-[1px]",
                          circleClass
                        )}>
                          {opt.id}
                        </div>
                        <div className={cn("text-[15px] leading-snug font-[600] mt-1", textClass)}>
                          {opt.text}
                        </div>
                    </div>
                  )
                })}
             </div>
             
             <div className="pl-[48px] flex justify-between items-center">
                <span className="text-[#67D5B5] font-[800] text-[14px] tracking-wide cursor-pointer hover:opacity-80">查看解析</span>
             </div>
           </div>

           <div className="h-0 border-b-2 border-dashed border-[#EBF0F5] mx-5"></div>

           {/* Question 2 (Correct) */}
           <div className="px-5 py-6">
             <div className="flex items-start gap-3 mb-4">
                <span className="text-white bg-[#67D5B5] px-3 py-1 rounded-[10px] font-[800] text-[14px] shrink-0">2/5</span>
                <p className="text-slate-800 text-[16px] leading-[1.6] font-[700] mt-0.5">
                  What is the main idea of the passage?
                </p>
             </div>

             <div className="space-y-3 pl-[48px]">
                {questions[1].options.map((opt, i) => {
                  let circleClass = "border-slate-200 text-slate-500 bg-white";
                  let textClass = "text-slate-600";
                  if (opt.id === 'B') {
                    circleClass = "bg-[#67D5B5] border-[#67D5B5] text-white font-[900]";
                    textClass = "text-[#67D5B5] font-[800]";
                  }
                  if (i > 2) return null;

                  return (
                    <div key={opt.id} className={cn("flex items-start gap-4 p-3 rounded-[16px] transition-colors", opt.id === 'B' ? "bg-[#67D5B5]/10" : "")}>
                        <div className={cn(
                          "w-7 h-7 shrink-0 rounded-full border-2 flex items-center justify-center text-[13px] font-[800] transition-colors mt-[1px]",
                          circleClass
                        )}>
                          {opt.id}
                        </div>
                        <div className={cn("text-[15px] leading-snug font-[600] mt-1", textClass)}>
                          {opt.text}
                        </div>
                    </div>
                  )
                })}
             </div>
           </div>
        </div>
    </div>
);

const ReadAloudContent = ({ article }: { article: Article }) => (
    <div className="px-5 py-4 pt-6 space-y-6 pb-20 animate-in fade-in">
        {/* Overall Score Card - mimicking the orange chart card in the image */}
        <div className="bg-[#FF8B66] rounded-[32px] p-6 shadow-[0_12px_24px_rgba(255,139,102,0.3)] flex flex-col relative overflow-hidden">
            {/* Soft background decor */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-12 translate-x-8 blur-sm"></div>
            
            <h2 className="text-[18px] font-[900] text-white/90 mb-4 z-10">{article.title}</h2>
            
            <div className="flex flex-col items-start gap-1 mb-8 z-10">
              <span className="text-white/80 text-[14px] font-[700]">整体表现</span>
              <div className="flex items-end">
                <span className="text-white text-[56px] font-[900] leading-none drop-shadow-md">99</span>
                <span className="text-white/80 text-[18px] mb-2 font-[700] ml-1">分</span>
              </div>
            </div>

            <div className="w-full bg-white/20 backdrop-blur-md rounded-[20px] px-5 py-5 flex justify-between text-center relative z-10 shadow-inner">
                <div className="flex flex-col relative w-1/3">
                    <div className="text-white text-[22px] font-[900] mb-1">99%</div>
                    <div className="text-[12px] text-white/80 font-[800] tracking-wide">流利度</div>
                </div>
                <div className="flex flex-col relative w-1/3 border-x border-white/20">
                    <div className="text-white text-[22px] font-[900] mb-1">98%</div>
                    <div className="text-[12px] text-white/80 font-[800] tracking-wide">准确度</div>
                </div>
                <div className="flex flex-col relative w-1/3">
                    <div className="text-white text-[22px] font-[900] mb-1">100%</div>
                    <div className="text-[12px] text-white/80 font-[800] tracking-wide">完整度</div>
                </div>
            </div>
        </div>

        {/* Paragraph selector */}
         <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide py-1">
            <div className="font-[800] px-5 py-2.5 rounded-[16px] text-[14px] bg-[#6B8EFF] text-white shadow-[0_4px_10px_rgba(107,142,255,0.3)] shrink-0">第1段</div>
            <div className="font-[800] px-5 py-2.5 rounded-[16px] text-[14px] bg-white text-slate-500 shadow-sm shrink-0">第2段</div>
            <div className="font-[800] px-5 py-2.5 rounded-[16px] text-[14px] bg-white text-slate-500 shadow-sm shrink-0">第3段</div>
         </div>

        {/* Section Scores */}
        <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_24px_rgba(149,157,165,0.15)] flex-col">
            <div className="text-[16px] font-[900] text-slate-800 mb-4 px-1">段落得分</div>
            
            <div className="w-full bg-[#EBF0F5] rounded-[24px] p-5 flex justify-between text-center relative border-2 border-[#D9E1EC] shadow-inner mb-6">
                <div className="flex flex-col relative flex-1 text-center border-r-[2px] border-[#D9E1EC] mr-2 pr-2">
                    <div className="text-[#FF8B66] text-[22px] font-[900] mb-1">95</div>
                    <div className="text-[12px] text-slate-500 font-[800]">得分</div>
                </div>
                <div className="flex flex-col relative flex-1">
                    <div className="text-[#6B8EFF] text-[22px] font-[900] mb-1">96%</div>
                    <div className="text-[12px] text-slate-500 font-[800]">流利度</div>
                </div>
                <div className="flex flex-col relative flex-1 border-l-[2px] border-[#D9E1EC] ml-2 pl-2">
                    <div className="text-[#67D5B5] text-[22px] font-[900] mb-1">92%</div>
                    <div className="text-[12px] text-slate-500 font-[800]">准确度</div>
                </div>
            </div>

            <div className="text-[16px] font-[900] text-slate-800 mt-8 mb-4 px-1">我的录音</div>

            {/* Records List */}
            <div className="space-y-4 mb-2">
                <div className="w-full bg-white rounded-[24px] p-5 relative border-2 border-[#EBF0F5] shadow-sm">
                   <div className="flex justify-between items-start mb-4">
                      <p className="text-[16px] text-slate-700 pr-12 font-[700] leading-snug">How do we greet friends?</p>
                      <button className="bg-[#FFC947] text-white rounded-[12px] p-2 shrink-0 shadow-[0_4px_10px_rgba(255,201,71,0.3)] absolute right-4 top-4 hover:scale-105 active:scale-95 transition-transform">
                         <Play className="w-5 h-5 ml-0.5" />
                      </button>
                   </div>
                   <div className="flex justify-between text-center bg-[#EBF0F5] p-3 rounded-[16px]">
                      <div className="flex flex-col flex-1 pl-1">
                          <div className="text-slate-800 text-[16px] font-[900]">95</div>
                      </div>
                      <div className="flex flex-col flex-1">
                          <div className="text-[#6B8EFF] text-[16px] font-[900]">96%</div>
                      </div>
                      <div className="flex flex-col flex-1">
                          <div className="text-[#67D5B5] text-[16px] font-[900]">92%</div>
                      </div>
                   </div>
                </div>
            </div>
        </div>
    </div>
);

export default function CombinedReport({ article, onBack }: { article: Article, onBack: () => void }) {
  const [tab, setTab] = useState<'practice' | 'readaloud'>('practice');

  return (
    <div className="flex flex-col h-full bg-[#EBF0F5] relative pb-[100px]">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between z-20 sticky top-0 bg-[#EBF0F5]">
        <button onClick={onBack} className="w-[42px] h-[42px] bg-white hover:bg-gray-50 transition-colors rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-slate-700">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-[800] text-slate-800 tracking-wide">学习报告</h1>
        <div className="w-[42px] h-[42px]"></div>
      </div>

      {/* Tabs */}
      <div className="px-5 mb-2 sticky top-[80px] z-20 pt-2 bg-[#EBF0F5]">
        <div className="bg-[#D9E1EC]/60 p-[5px] rounded-[20px] flex shadow-inner">
          <button 
            onClick={() => setTab('practice')}
            className={cn("flex-1 py-3 text-[14px] font-[800] rounded-[16px] transition-all", tab === 'practice' ? "bg-white text-slate-800 shadow-[0_4px_12px_rgba(0,0,0,0.06)]" : "text-slate-500 hover:text-slate-700")}
          >
            同步练情况
          </button>
          <button 
            onClick={() => setTab('readaloud')}
            className={cn("flex-1 py-3 text-[14px] font-[800] rounded-[16px] transition-all", tab === 'readaloud' ? "bg-white text-slate-800 shadow-[0_4px_12px_rgba(0,0,0,0.06)]" : "text-slate-500 hover:text-slate-700")}
          >
            朗读评测
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {tab === 'practice' ? <PracticeContent article={article} /> : <ReadAloudContent article={article} />}
      </div>
    </div>
  );
}
