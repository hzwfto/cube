import React, { useState, useRef, useEffect } from "react";
import {
  ChevronLeft,
  Play,
  Pause,
  Repeat,
  Repeat1,
  Languages,
  PenTool,
  Mic,
  Timer,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Article, SentenceData } from "../data/mock";
import PracticeTest from "./PracticeTest";
import SentenceExplanation from "./SentenceExplanation";
import DictionaryPopup from "./DictionaryPopup";
import { cn } from "../lib/utils";

export default function ArticleDetail({
  article,
  onNavigate,
  onBack,
  hasReport,
  onMarkCompleted,
}: {
  article: Article;
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  hasReport?: boolean;
  onMarkCompleted?: (type: "practice" | "readAloud") => void;
}) {
  const [showPractice, setShowPractice] = useState(false);
  const [selectedSentence, setSelectedSentence] = useState<SentenceData | null>(
    null,
  );
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [translatedParagraphs, setTranslatedParagraphs] = useState<
    Record<string, boolean>
  >({});

  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [loopMode, setLoopMode] = useState<"none" | "all" | "single">("none");
  const [progress, setProgress] = useState(35); // Simulated progress %
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);
  const currentTime = "00:31"; // Simulated time
  const durationTime = "01:30"; // Simulated duration
  const isFullTranslated = article.content.every(
    (p) => translatedParagraphs[p.id],
  );

  // Hover recognition state
  const [hoveredSentence, setHoveredSentence] = useState<SentenceData | null>(
    null,
  );
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const toggleTranslation = (paragraphId: string) => {
    setTranslatedParagraphs((prev) => ({
      ...prev,
      [paragraphId]: !prev[paragraphId],
    }));
  };

  const handleWordClick = (e: React.MouseEvent, word: string) => {
    e.stopPropagation(); // Prevent sentence click
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setHoveredSentence(null);
    setSelectedWord(word);
    setSelectedSentence(null);
  };

  const handleSentenceClick = (sentence: SentenceData) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setHoveredSentence(null);
    setSelectedSentence(sentence);
    setSelectedWord(null);
  };

  const handleSentenceMouseEnter = (
    e: React.MouseEvent,
    sentence: SentenceData,
  ) => {
    // Only detect hover if no word or sentence is currently selected
    if (selectedSentence || selectedWord) return;

    setMousePos({ x: e.clientX, y: e.clientY });
    setHoveredSentence(sentence);

    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      handleSentenceClick(sentence);
    }, 800); // 800ms recognition time
  };

  const handleSentenceMouseMove = (e: React.MouseEvent) => {
    if (hoveredSentence) {
      setMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleSentenceMouseLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setHoveredSentence(null);
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const renderSentence = (sentence: SentenceData) => {
    const parts = sentence.english.split(/([a-zA-Z0-9'’-]+)/);
    const isHovered = hoveredSentence?.id === sentence.id;

    return (
      <span
        key={sentence.id}
        className={cn(
          "cursor-pointer transition-colors duration-200 relative inline group",
          selectedSentence?.id === sentence.id
            ? "bg-[#FFC947]/30 rounded-[8px]"
            : isHovered
              ? "bg-[#67D5B5]/20 rounded-[8px]"
              : "hover:bg-slate-100",
        )}
        onClick={() => handleSentenceClick(sentence)}
        onMouseEnter={(e) => handleSentenceMouseEnter(e, sentence)}
        onMouseMove={handleSentenceMouseMove}
        onMouseLeave={handleSentenceMouseLeave}
      >
        {parts.map((part, index) => {
          if (/^[a-zA-Z0-9'’-]+$/.test(part)) {
            return (
              <span
                key={index}
                onClick={(e) => handleWordClick(e, part)}
                className="hover:text-[#6B8EFF] hover:font-[800] transition-all"
              >
                {part}
              </span>
            );
          }
          return <span key={index}>{part}</span>;
        })}{" "}
      </span>
    );
  };

  return (
    <div className="flex flex-col h-full bg-[#EBF0F5] relative">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between z-10 sticky top-0 bg-[#EBF0F5]">
        <button
          onClick={onBack}
          className="w-[42px] h-[42px] bg-white hover:bg-gray-50 transition-colors rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-slate-700"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-[800] text-slate-800 tracking-wide">
          文章详情
        </h1>
        <div className="w-[42px] h-[42px]"></div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-32">
        <div className="bg-white rounded-[32px] p-6 shadow-[0_8px_24px_rgba(149,157,165,0.15)] border-2 border-[#6B8EFF]/20">
          <h2 className="text-[22px] font-[900] text-slate-800 text-center mb-6 leading-tight">
            {article.title}
          </h2>

          <div className="space-y-6">
            {article.content.map((paragraph) => {
              const isTranslated = !!translatedParagraphs[paragraph.id];

              return (
                <div
                  key={paragraph.id}
                  className="text-[17px] text-slate-700 leading-[1.9] font-[600] text-justify tracking-wide relative"
                >
                  <span className="inline-block w-8"></span>
                  {paragraph.sentences.map((sentence) =>
                    renderSentence(sentence),
                  )}

                  {/* Translation icon at end of paragraph */}
                  <span
                    className={cn(
                      "inline-flex items-center justify-center w-[24px] h-[24px] text-white text-[12px] font-[900] rounded-[8px] align-middle cursor-pointer shadow-sm transition-transform active:scale-95 ml-2 select-none",
                      isTranslated ? "bg-[#FF8B66]" : "bg-[#67D5B5]",
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleTranslation(paragraph.id);
                    }}
                  >
                    文
                  </span>

                  {isTranslated && (
                    <div className="block text-[15px] font-[700] text-slate-600 mt-4 bg-[#F8FAFC] rounded-[20px] p-4 border-2 border-[#EBF0F5] leading-[1.8]">
                      <span className="inline-block w-6"></span>
                      {paragraph.sentences.map((s) => s.chinese).join("")}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Bottom Actions */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-[400px] flex flex-col gap-3 z-30">
        <div className="bg-[#433A70] rounded-[24px] shadow-[0_12px_40px_rgba(0,0,0,0.25)] flex flex-col text-white border-2 border-[#54488A] transition-all duration-300">
          
          {/* Main / Collapsed Bar */}
          <div className="p-3 pl-4 pr-3 flex items-center gap-3">
             <button
               onClick={() => setIsPlaying(!isPlaying)}
               className="w-[40px] h-[40px] shrink-0 bg-[#FFC947] hover:bg-[#eebb33] rounded-full flex items-center justify-center text-[#433A70] shadow-[0_4px_12px_rgba(255,201,71,0.3)] transition-transform active:scale-95"
             >
               {isPlaying ? (
                 <Pause className="w-5 h-5 fill-current" />
               ) : (
                 <Play className="w-5 h-5 fill-current ml-0.5" />
               )}
             </button>

             {!isPlayerExpanded ? (
               <div className="flex-1 flex flex-col justify-center px-1">
                 <div className="flex justify-between items-center mb-1.5">
                   <span className="text-[13px] font-[800] text-white leading-none tracking-wide">朗读模式</span>
                   <span className="text-[11px] font-mono font-[700] text-white/50 leading-none">{currentTime} / {durationTime}</span>
                 </div>
                 <div 
                   className="w-full h-[4px] bg-white/10 rounded-full relative cursor-pointer"
                   onClick={(e) => {
                     const rect = e.currentTarget.getBoundingClientRect();
                     const percent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                     setProgress(percent);
                   }}
                 >
                   <div className="absolute top-0 left-0 bottom-0 bg-[#FFC947] rounded-full transition-all duration-200" style={{ width: `${progress}%` }}></div>
                 </div>
               </div>
             ) : (
               <span className="flex-1 font-[800] text-[15px] px-1 text-white/90 tracking-wide">学习拓展</span>
             )}

             <div className="flex items-center gap-2 shrink-0">
               {!isPlayerExpanded && (
                 <button
                   onClick={() => {
                     const newTranslated = !isFullTranslated;
                     const newParagraphs = { ...translatedParagraphs };
                     article.content.forEach((p) => {
                       newParagraphs[p.id] = newTranslated;
                     });
                     setTranslatedParagraphs(newParagraphs);
                   }}
                   className={cn(
                     "w-[36px] h-[36px] flex items-center justify-center rounded-[14px] transition-colors",
                     isFullTranslated ? "bg-[#FF8B66] text-white" : "bg-white/10 hover:bg-white/20 text-white"
                   )}
                 >
                   <Languages className="w-4 h-4" />
                 </button>
               )}
               <button
                 onClick={() => setIsPlayerExpanded(!isPlayerExpanded)}
                 className="w-[36px] h-[36px] flex items-center justify-center rounded-[14px] bg-white/10 hover:bg-white/20 transition-colors"
               >
                 {isPlayerExpanded ? <ChevronDown className="w-5 h-5"/> : <ChevronUp className="w-5 h-5"/>}
               </button>
             </div>
          </div>

          {/* Expanded Content */}
          {isPlayerExpanded && (
            <div className="px-4 pb-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
              {/* Progress */}
              <div className="flex items-center gap-3 pt-2">
                <span className="text-[12px] font-mono font-[700] text-white/70 w-[40px] text-right shrink-0">
                  {currentTime}
                </span>
                <div
                  className="flex-1 h-[6px] bg-white/10 rounded-full relative cursor-pointer group"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = Math.max(
                      0,
                      Math.min(100, ((e.clientX - rect.left) / rect.width) * 100),
                    );
                    setProgress(percent);
                  }}
                >
                  <div
                    className="absolute top-0 left-0 bottom-0 bg-[#FFC947] rounded-full transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  ></div>
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.3)] opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ left: `calc(${progress}% - 7px)` }}
                  ></div>
                </div>
                <span className="text-[12px] font-mono font-[700] text-white/70 w-[40px] shrink-0">
                  {durationTime}
                </span>
              </div>

              {/* Tools row */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    const rates = [0.5, 0.75, 1, 1.25, 1.5];
                    const nextIdx = (rates.indexOf(playbackRate) + 1) % rates.length;
                    setPlaybackRate(rates[nextIdx]);
                  }}
                  className="flex items-center justify-center px-4 h-[40px] bg-white/10 hover:bg-white/20 rounded-[14px] font-[900] text-[14px] transition-colors"
                >
                  {playbackRate}x 速度
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      const modes: ("none" | "all" | "single")[] = ["none", "all", "single"];
                      const nextIdx = (modes.indexOf(loopMode) + 1) % modes.length;
                      setLoopMode(modes[nextIdx]);
                    }}
                    className={cn(
                      "flex items-center justify-center w-[40px] h-[40px] rounded-[14px] transition-colors",
                      loopMode !== "none"
                        ? "bg-[#67D5B5]/20 text-[#67D5B5]"
                        : "bg-white/10 hover:bg-white/20 text-white",
                      loopMode === "none" && "opacity-80",
                    )}
                  >
                    {loopMode === "single" ? (
                      <Repeat1 className="w-5 h-5" />
                    ) : (
                      <Repeat className="w-5 h-5" />
                    )}
                  </button>
                  <button
                    className="flex items-center justify-center w-[40px] h-[40px] rounded-[14px] bg-white/10 hover:bg-white/20 text-white transition-colors"
                    onClick={() => alert("定时功能")}
                  >
                    <Timer className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {
                      const newTranslated = !isFullTranslated;
                      const newParagraphs = { ...translatedParagraphs };
                      article.content.forEach((p) => {
                        newParagraphs[p.id] = newTranslated;
                      });
                      setTranslatedParagraphs(newParagraphs);
                    }}
                    className={cn(
                      "flex items-center justify-center w-[40px] h-[40px] rounded-[14px] transition-colors",
                      isFullTranslated
                        ? "bg-[#FF8B66] text-white"
                        : "bg-white/10 hover:bg-white/20 text-white"
                    )}
                  >
                    <Languages className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-[1px] bg-white/10 my-1 rounded-full"></div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center gap-2">
                <button
                  onClick={() => setShowPractice(true)}
                  className="flex-1 bg-white/10 hover:bg-white/20 transition-colors text-white py-2.5 rounded-[14px] font-[800] text-[14px] active:scale-95 flex items-center justify-center gap-1.5"
                >
                  <PenTool className="w-4 h-4" />
                  随堂练习
                </button>
                <button
                  onClick={() => {
                    if (onMarkCompleted) onMarkCompleted("readAloud");
                    onNavigate("readAloud", article);
                  }}
                  className="flex-1 bg-white/10 hover:bg-white/20 transition-colors text-white py-2.5 rounded-[14px] font-[800] text-[14px] active:scale-95 flex items-center justify-center gap-1.5"
                >
                  <Mic className="w-4 h-4" />
                  朗读评测
                </button>
                {hasReport && (
                  <button
                    onClick={() => onNavigate("combinedReport", article)}
                    className="flex-1 bg-[#FFC947] hover:bg-[#eebb33] transition-colors text-[#433A70] py-2.5 rounded-[14px] font-[900] text-[14px] shadow-[0_2px_8px_rgba(255,201,71,0.3)] active:scale-95"
                  >
                    查看学情
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlays */}
      {showPractice && (
        <div className="absolute inset-0 bg-white z-40 animate-in slide-in-from-bottom-full duration-300">
          <PracticeTest
            article={article}
            onClose={() => setShowPractice(false)}
            onFinish={() => {
              setShowPractice(false);
              if (onMarkCompleted) onMarkCompleted("practice");
              onNavigate("combinedReport", article);
            }}
          />
        </div>
      )}

      {selectedSentence && (
        <div className="absolute inset-x-0 bottom-0 top-[30%] bg-transparent z-40 animate-in slide-in-from-bottom-full duration-300">
          <SentenceExplanation
            sentence={selectedSentence}
            onClose={() => setSelectedSentence(null)}
          />
        </div>
      )}

      {/* Dimmed Background Overlay for Dictionary */}
      {selectedWord && (
        <div
          className="absolute inset-0 bg-[#433A70]/20 backdrop-blur-sm z-40 animate-in fade-in"
          onClick={() => setSelectedWord(null)}
        />
      )}

      {selectedWord && (
        <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="pointer-events-auto">
            <DictionaryPopup
              word={selectedWord}
              onClose={() => setSelectedWord(null)}
            />
          </div>
        </div>
      )}

      {/* Hover Recognition Progress Tooltip */}
      {hoveredSentence && !selectedSentence && !selectedWord && (
        <div
          className="fixed z-50 pointer-events-none flex flex-col items-center animate-in fade-in duration-200"
          style={{
            left: mousePos.x,
            top: mousePos.y - 48,
            transform: "translateX(-50%)",
          }}
        >
          <div className="bg-[#433A70] text-white font-[800] text-[12px] px-4 py-2 rounded-[16px] shadow-lg flex flex-col gap-2 items-center">
            <span>正在分析句子...</span>
            <div className="w-16 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FFC947] rounded-full"
                style={{
                  animation: "scanning-progress 0.8s linear forwards",
                }}
              />
            </div>
            {/* Tooltip triangle */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#433A70] rotate-45 rounded-[2px]" />
          </div>
        </div>
      )}
    </div>
  );
}
