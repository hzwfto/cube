import React, { useState, useEffect, useRef } from "react";
import { questions, Article } from "../data/mock";
import { cn } from "../lib/utils";
import { X } from "lucide-react";

export default function PracticeTest({
  article,
  onClose,
  onFinish,
}: {
  article: Article;
  onClose: () => void;
  onFinish: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [splitRatio, setSplitRatio] = useState(() => {
    const saved = localStorage.getItem("practice_split_ratio");
    return saved ? parseFloat(saved) : 0.5;
  });

  const articleScrollRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const question = questions[currentIndex];
  const total = questions.length;

  useEffect(() => {
    localStorage.setItem("practice_split_ratio", splitRatio.toString());
  }, [splitRatio]);

  useEffect(() => {
    // When question changes, scroll related paragraph into view
    // using mock 'relatedParagraphId' added earlier
    if (
      question.relatedParagraphId &&
      paragraphRefs.current[question.relatedParagraphId]
    ) {
      paragraphRefs.current[question.relatedParagraphId]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [currentIndex, question.relatedParagraphId]);

  const handleDrag = (e: React.PointerEvent) => {
    e.preventDefault();
    const handleMove = (moveEvent: PointerEvent) => {
      const containerHeight = window.innerHeight; // rough estimate
      if (containerHeight === 0) return;
      let newRatio = moveEvent.clientY / containerHeight;
      if (newRatio < 0.2) newRatio = 0.2;
      if (newRatio > 0.8) newRatio = 0.8;
      setSplitRatio(newRatio);
    };

    const handleUp = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  };

  const handleNext = () => {
    if (currentIndex === questions.length - 1) {
      onFinish();
    } else {
      setCurrentIndex((c) => c + 1);
      setSelectedId(null);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((c) => c - 1);
      setSelectedId(null);
    }
  };

  return (
    <div className="h-full bg-[#EBF0F5] flex flex-col relative overflow-hidden">
      {/* Top half: Article */}
      <div
        style={{ height: `${splitRatio * 100}%` }}
        className="flex flex-col bg-white overflow-hidden relative shrink-0"
      >
        <div className="px-5 py-4 bg-white sticky top-0 border-b-2 border-[#EBF0F5] flex items-center justify-between shadow-sm z-10 pt-12">
          <h2 className="font-[900] text-slate-800 text-[18px]">阅读原文</h2>
          <button
            onClick={onClose}
            className="w-[36px] h-[36px] bg-slate-100 hover:bg-slate-200 transition-colors rounded-full flex items-center justify-center text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div
          className="flex-1 overflow-y-auto px-5 py-6 space-y-4"
          ref={articleScrollRef}
        >
          <h2 className="text-[20px] font-[900] text-slate-800 text-center mb-6">
            {article.title}
          </h2>
          {article.content.map((paragraph) => {
            const isHighlighted = question.relatedParagraphId === paragraph.id;
            return (
              <div
                key={paragraph.id}
                ref={(el) => (paragraphRefs.current[paragraph.id] = el)}
                className={cn(
                  "text-[16px] text-slate-700 leading-[1.8] font-[600] text-justify tracking-wide p-3 rounded-[12px] transition-all duration-500",
                  isHighlighted
                    ? "bg-[#FFC947]/20 border border-[#FFC947]/50 shadow-sm relative"
                    : "bg-transparent",
                )}
              >
                {isHighlighted && (
                  <div className="absolute -left-1 top-3 bottom-3 w-1 bg-[#FFC947] rounded-r text-[0]"></div>
                )}
                {paragraph.sentences.map((s) => s.english).join(" ")}
              </div>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div
        className="h-[32px] -my-[16px] w-full z-20 cursor-row-resize flex items-center justify-center relative touch-none bg-transparent"
        onPointerDown={handleDrag}
      >
        <div className="h-[24px] bg-[#EBF0F5] w-full flex items-center justify-center border-y border-slate-300 shadow-[0_2px_4px_rgba(0,0,0,0.05)]">
          <div className="w-12 h-1.5 bg-slate-400/60 rounded-full"></div>
        </div>
      </div>

      {/* Bottom half: Question */}
      <div className="flex-1 flex flex-col overflow-hidden relative bg-[#EBF0F5]">
        <div className="px-6 pt-8 pb-4 flex-1 flex flex-col items-center overflow-y-auto">
          <div className="w-full bg-white rounded-[32px] p-6 shadow-[0_8px_24px_rgba(149,157,165,0.15)] border-2 border-[#EBF0F5]">
            <p className="text-slate-800 text-[18px] leading-[1.6] mb-5 font-[800]">
              <span className="text-[#6B8EFF] mr-2">
                {currentIndex + 1}/{total}.
              </span>
              {question.question}
            </p>

            <div className="space-y-2">
              {question.options.map((opt) => {
                const isSelected = selectedId === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedId(opt.id)}
                    className={cn(
                      "w-full flex items-start gap-3 py-3 px-4 rounded-[20px] border-[3px] transition-all active:scale-[0.98] text-left",
                      isSelected
                        ? "border-[#FF8B66] bg-[#FF8B66]/10 shadow-[0_4px_12px_rgba(255,139,102,0.2)]"
                        : "border-[#EBF0F5] bg-white hover:border-[#D9E1EC]",
                    )}
                  >
                    <div
                      className={cn(
                        "w-8 h-8 shrink-0 rounded-[12px] border-2 flex items-center justify-center text-[15px] font-[900] transition-colors mt-[2px]",
                        isSelected
                          ? "border-[#FF8B66] text-[#FF8B66] bg-white"
                          : "border-slate-300 text-slate-400 bg-slate-50",
                      )}
                    >
                      {opt.id}
                    </div>
                    <div
                      className={cn(
                        "text-[16px] leading-snug pt-1 font-[700] transition-colors",
                        isSelected ? "text-[#FF8B66]" : "text-slate-600",
                      )}
                    >
                      {opt.text}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="bg-white/90 backdrop-blur-md px-6 py-4 pb-unsafe-bottom flex gap-4 border-t-2 border-[#D9E1EC]">
          {currentIndex > 0 && (
            <button
              onClick={handlePrev}
              className="flex-1 py-[16px] rounded-[24px] bg-white border-2 border-[#D9E1EC] text-slate-500 font-[900] text-[18px] hover:bg-slate-50 active:scale-[0.98] transition-all shadow-sm"
            >
              上一题
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 py-[16px] rounded-[24px] bg-[#67D5B5] text-white font-[900] text-[18px] hover:bg-[#5bc0a3] active:scale-[0.98] transition-all shadow-[0_8px_20px_rgba(103,213,181,0.4)] border-b-[4px] border-[#4ba88c] active:border-b-2 active:mt-[2px]"
          >
            {currentIndex < questions.length - 1 ? "下一题" : "完成"}
          </button>
        </div>
      </div>
    </div>
  );
}
