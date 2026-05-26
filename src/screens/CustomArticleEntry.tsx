import React, { useState, useRef } from 'react';
import { ChevronLeft, Download, Camera } from 'lucide-react';
import { cn } from '../lib/utils';

export default function CustomArticleEntry({ onNavigate }: { onNavigate: (screen: string) => void }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (event) => {
          setContent(event.target?.result as string);
          setTitle(file.name.replace('.txt', ''));
        };
        reader.readAsText(file);
      } else {
        alert('该原型暂时只支持导入.txt文件演示');
      }
    }
  };

  const handleCameraChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Mock OCR process
      setTitle('OCR提取结果: ' + file.name);
      setContent('这是通过拍照识别提取的模拟文字内容。The quick brown fox jumps over the lazy dog.');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#EBF0F5] relative">
      {/* Hidden inputs */}
      <input 
        type="file" 
        accept=".txt" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
      />
      <input 
        type="file" 
        accept="image/*" 
        capture="environment"
        className="hidden" 
        ref={cameraInputRef} 
        onChange={handleCameraChange} 
      />

      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between z-10 sticky top-0 bg-[#EBF0F5]">
        <button 
          onClick={() => onNavigate('list')}
          className="w-[42px] h-[42px] bg-white hover:bg-gray-50 transition-colors rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-slate-700"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-[800] text-slate-800 tracking-wide">文章录入</h1>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => cameraInputRef.current?.click()}
            className="w-[42px] h-[42px] bg-white hover:bg-gray-50 transition-colors rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-slate-700"
          >
            <Camera className="w-5 h-5" />
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-[42px] h-[42px] bg-white hover:bg-gray-50 transition-colors rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-slate-700"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 pb-32">
        <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_24px_rgba(149,157,165,0.15)] border-2 border-[#EBF0F5] flex flex-col h-full min-h-[400px]">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#EBF0F5]">
            <span className="text-[16px] font-[800] text-slate-700 shrink-0">标题：</span>
            <input 
              type="text" 
              placeholder="请输入文章标题..."
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="flex-1 text-[16px] font-[800] text-slate-800 placeholder:text-slate-400 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex flex-col gap-3 flex-1 relative">
            <span className="text-[16px] font-[800] text-slate-700">正文：</span>
            <textarea 
              placeholder="请输入正文..."
              value={content}
              onChange={e => setContent(e.target.value)}
              className="flex-1 w-full text-[16px] font-[600] text-slate-700 leading-relaxed placeholder:text-slate-400 focus:outline-none resize-none bg-transparent"
            />
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed inset-x-0 bottom-0 pb-unsafe pt-6 px-5 bg-gradient-to-t from-[#EBF0F5] from-60% to-transparent z-30 flex gap-3 pb-6">
        <button className="flex bg-white border-2 border-[#D9E1EC] rounded-[24px] px-5 h-[64px] items-center justify-center gap-2 hover:bg-slate-50 active:scale-[0.98] transition-all shadow-sm">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-[#FFC947]/20 border border-[#FFC947]/50">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" className="w-full h-full object-cover" />
          </div>
          <span className="text-slate-700 font-[900] text-[16px]">发音人</span>
        </button>
        <button className="flex-1 bg-[#67D5B5] rounded-[24px] h-[64px] text-white font-[900] text-[18px] tracking-wide hover:bg-[#5bc0a3] active:scale-[0.98] transition-all shadow-[0_8px_24px_rgba(103,213,181,0.4)] border-b-[4px] border-[#4ba88c] active:border-b-2 active:mt-[2px]">
          合成语音
        </button>
      </div>
    </div>
  );
}
