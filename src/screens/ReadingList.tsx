import React, { useState } from 'react';
import { Info, Home, BookOpen, FileText, Mic, User, MoreHorizontal, Camera } from 'lucide-react';
import { articles } from '../data/mock';
import { cn } from '../lib/utils';

export default function ReadingList({ onNavigate }: { onNavigate: (screen: string, data?: any) => void }) {
  const [activeTab, setActiveTab] = useState('真题阅读');

  return (
    <div className="flex flex-col h-full bg-[#EBF0F5] relative">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between z-10 sticky top-0 bg-[#EBF0F5]">
        <button className="w-[42px] h-[42px] bg-white hover:bg-gray-50 transition-colors rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-gray-700">
          <MoreHorizontal className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-[800] text-slate-800 tracking-wide">阅读</h1>
        <button className="w-[42px] h-[42px] bg-white hover:bg-gray-50 transition-colors rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-gray-700">
          <Info className="w-5 h-5" />
        </button>
      </div>

      {/* Segmented Control (Tabs) */}
      <div className="px-5 mb-4">
        <div className="bg-[#D9E1EC]/60 p-[5px] rounded-[20px] flex">
          {['真题阅读', '主题阅读', '自定义阅读'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-3 text-[14px] font-[800] rounded-[16px] transition-all",
                activeTab === tab 
                  ? "bg-white text-slate-800 shadow-[0_4px_12px_rgba(0,0,0,0.06)]" 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === '自定义阅读' && (
        <div 
          className="px-5 mb-4 shrink-0"
          onClick={() => onNavigate('customArticleEntry')}
        >
          <div className="bg-[#67D5B5] rounded-[20px] p-5 flex items-center justify-between text-white shadow-[0_8px_24px_rgba(103,213,181,0.3)] hover:scale-[0.98] active:scale-[0.95] transition-all cursor-pointer">
            <div>
              <h3 className="text-[20px] font-[900] mb-2 tracking-wide">文章录入</h3>
              <p className="text-[14px] font-[700] text-white/90">拍照识别，智能合成语音</p>
            </div>
            <div className="w-[56px] h-[56px] bg-[#FFC947] rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-8 h-8 text-[#433A70] fill-[#433A70]" strokeWidth={1} />
            </div>
          </div>
        </div>
      )}

      {/* Filters (Colorful) - Only show if not on Custom Reading for cleaner UI */}
      {activeTab !== '自定义阅读' && (
        <div className="flex items-center px-5 py-2 mb-2 gap-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {[
            { label: '人与自然', color: 'bg-[#FF8B66]' },
            { label: '人与社会', color: 'bg-[#FFC947]' },
            { label: '人与自我', color: 'bg-[#67D5B5]' },
            { label: '趣味科普', color: 'bg-[#6B8EFF]' },
          ].map((filter, i) => (
            <button
              key={filter.label}
              className={cn(
                "px-5 py-2.5 rounded-[16px] text-[14px] font-[800] shadow-[0_4px_10px_rgba(0,0,0,0.05)] transition-transform active:scale-95 text-white tracking-wide",
                i === 0 ? filter.color : "bg-white text-slate-600"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      )}

      {/* List */}
      <div className="flex-1 overflow-y-auto px-5 py-2 space-y-5 pb-32">
        {articles.map((article, i) => {
          // Cycle through some playful border colors
          const borderColors = ['border-[#FF8B66]/30', 'border-[#67D5B5]/30', 'border-[#6B8EFF]/30', 'border-[#FFC947]/30'];
          const borderColor = borderColors[i % borderColors.length];

          return (
            <div 
              key={article.id} 
              className={cn(
                "bg-white rounded-[28px] p-3.5 flex flex-col gap-3 shadow-[0_8px_24px_rgba(149,157,165,0.15)] border-2 cursor-pointer active:scale-[0.98] transition-transform",
                borderColor
              )}
              onClick={() => onNavigate('articleDetail', article)}
            >
              <div className="flex gap-4">
                <div className="w-28 h-28 shrink-0 rounded-[20px] overflow-hidden relative bg-blue-50 shadow-inner">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="text-[18px] font-[800] text-slate-800 leading-tight mb-1.5">{article.title}</h3>
                    <p className="text-[14px] text-slate-500 font-[600] line-clamp-2 leading-relaxed">
                      {article.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="bg-[#EBF0F5] px-3 py-1 rounded-[10px] text-[12px] font-[700] text-slate-600">
                      {article.tag}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        
        {/* Duplicate to show scrolling */}
        {articles.map((article, i) => {
          const borderColors = ['border-[#FF8B66]/30', 'border-[#67D5B5]/30', 'border-[#6B8EFF]/30', 'border-[#FFC947]/30'];
          const borderColor = borderColors[(i + 2) % borderColors.length];

          return (
            <div 
              key={article.id + '_dup'} 
              className={cn(
                "bg-white rounded-[28px] p-3.5 flex flex-col gap-3 shadow-[0_8px_24px_rgba(149,157,165,0.15)] border-2 cursor-pointer active:scale-[0.98] transition-transform",
                borderColor
              )}
              onClick={() => onNavigate('articleDetail', article)}
            >
              <div className="flex gap-4">
                <div className="w-28 h-28 shrink-0 rounded-[20px] overflow-hidden relative bg-blue-50 shadow-inner">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="text-[18px] font-[800] text-slate-800 leading-tight mb-1.5">{article.title}</h3>
                    <p className="text-[14px] text-slate-500 font-[600] line-clamp-2 leading-relaxed">
                      {article.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="bg-[#EBF0F5] px-3 py-1 rounded-[10px] text-[12px] font-[700] text-slate-600">
                      {article.tag}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div className="h-6"></div>
      </div>

      {/* Floating Bottom Nav */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-white rounded-[32px] shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex justify-between items-center px-4 py-3 relative border border-[#EBF0F5]">
          {[
            { icon: Home, label: '首页' },
            { icon: BookOpen, label: '阅读', active: true },
            { icon: FileText, label: '同步练' },
            { icon: Mic, label: 'AI私教' },
            { icon: User, label: '我的' },
          ].map(({ icon: Icon, label, active }) => (
            <button key={label} className={cn("flex flex-col items-center gap-1.5 w-[52px]", active ? "text-[#FF8B66]" : "text-slate-400 hover:text-slate-600 transition-colors")}>
              <Icon className={cn("w-6 h-6", active ? "fill-[#FF8B66]/20" : "")} />
              <span className="text-[11px] font-[800] tracking-wide">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
