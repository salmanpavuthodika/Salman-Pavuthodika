import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Challenge } from '../types';
import LucideIcon from './LucideIcon';
import { audio } from '../utils/audio';

interface ChallengeViewProps {
  challenge: Challenge;
  onAnswer: (isCorrect: boolean, points: number) => void;
}

export default function ChallengeView({ challenge, onAnswer }: ChallengeViewProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isCorrectResult, setIsCorrectResult] = useState<boolean | null>(null);

  // States for alignment-fix
  const [alignmentOffsets, setAlignmentOffsets] = useState<{ [key: string]: number }>({});
  
  // States for typography-slider
  const [sliderValue, setSliderValue] = useState<number>(1);

  // Initialize interactive states for each challenge
  useEffect(() => {
    setSelectedOption(null);
    setSubmitted(false);
    setIsCorrectResult(null);

    if (challenge.type === 'alignment-fix' && challenge.alignmentItems) {
      const initial: { [key: string]: number } = {};
      challenge.alignmentItems.forEach((item) => {
        initial[item.id] = item.offset;
      });
      setAlignmentOffsets(initial);
    }

    if (challenge.type === 'typography-slider' && challenge.sliderConfig) {
      setSliderValue(challenge.sliderConfig.initial);
    }
  }, [challenge]);

  // Handle alignment clicked snapping
  const handleAlignmentClick = (itemId: string) => {
    if (submitted) return;
    
    setAlignmentOffsets((prev) => {
      const currentVal = prev[itemId];
      if (currentVal !== 0) {
        // play small physical click sound
        audio.playCorrect();
        return { ...prev, [itemId]: 0 }; // snap to perfect alignment
      }
      return prev;
    });
  };

  // Submit functions
  const triggerAnswer = (success: boolean) => {
    setSubmitted(true);
    setIsCorrectResult(success);
    if (success) {
      audio.playCorrect();
    } else {
      audio.playIncorrect();
    }
    onAnswer(success, challenge.points);
  };

  const checkAnswer = () => {
    if (submitted) return;

    if (challenge.type === 'better-design' || challenge.type === 'quiz' || challenge.type === 'brand-font-vibes') {
      if (!selectedOption) return;
      const option = challenge.options?.find((o) => o.id === selectedOption);
      triggerAnswer(!!option?.isCorrect);
    } 
    
    else if (challenge.type === 'alignment-fix') {
      // Check if all snapped to 0 offset (aligned)
      const allAligned = Object.values(alignmentOffsets).every((offset) => offset === 0);
      triggerAnswer(allAligned);
    } 
    
    else if (challenge.type === 'typography-slider' && challenge.sliderConfig) {
      const cfg = challenge.sliderConfig;
      const withinTarget = sliderValue >= cfg.targetMin && sliderValue <= cfg.targetMax;
      triggerAnswer(withinTarget);
    } 
    
    else if (challenge.type === 'contrast-picker' && challenge.contrastConfig) {
      const correctVal = challenge.contrastConfig.correctColor;
      const isPickCorrect = (selectedOption === correctVal);
      triggerAnswer(isPickCorrect);
    }
  };

  return (
    <div className="space-y-6" id={`interactive-challenge-panel-${challenge.id}`}>
      
      {/* Question header */}
      <div className="rounded-xl border-[3px] border-black bg-[#E5F9FF] p-4 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]" id="challenge-question-header">
        <span className="text-[10px] font-black tracking-widest text-[#FF6363] uppercase border border-black bg-white px-2 py-0.5 rounded">Interactive Challenge</span>
        <h2 className="text-sm font-black text-neutral-950 leading-relaxed mt-2.5">
          {challenge.question}
        </h2>
      </div>

      {/* RENDER MODE: Better-Design Choice stack */}
      {(challenge.type === 'better-design' || challenge.type === 'brand-font-vibes') && (
        <div className="grid gap-6 sm:grid-cols-2" id="design-choices-grid">
          {challenge.options?.map((option) => {
            const isSelected = selectedOption === option.id;
            return (
              <button
                key={option.id}
                onClick={() => !submitted && setSelectedOption(option.id)}
                disabled={submitted}
                className={`relative flex flex-col justify-between rounded-xl border-[3px] border-black text-left p-4 transition-all overflow-hidden cursor-pointer ${
                  submitted
                    ? option.isCorrect
                      ? 'bg-[#00E5A3] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : isSelected
                      ? 'bg-[#FF6363] text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-neutral-100 opacity-50 shadow-none'
                    : isSelected
                    ? 'bg-[#1ABCFE] ring-2 ring-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'
                    : 'bg-white hover:bg-neutral-50 hover:translate-y-[-2px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-y-[0px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                }`}
                id={`choice-btn-${option.id}`}
              >
                {/* Simulated Spec Graphic (If hierarchy config is defined) */}
                {option.visual?.hierarchyHtml && (
                  <div 
                    className="w-full rounded-lg border-2 border-black bg-white p-4 mb-4 select-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    style={{ 
                      gap: option.visual?.spacing === 'tight' ? '2px' : '10px',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    {option.visual.hierarchyHtml.map((line: any, lIdx: number) => {
                      const Tag = line.tag as 'b' | 'h2' | 'p' | 'div';
                      return (
                        <Tag 
                          key={lIdx} 
                          className={`${line.sizeClass} ${line.colorClass}`}
                        >
                          {line.text}
                        </Tag>
                      );
                    })}
                  </div>
                )}

                {/* Simulated Button Graphic (if simple color custom buttons are checked) */}
                {option.visual?.colorBg && (
                  <div className="flex w-full items-center justify-center rounded-lg bg-neutral-100 py-8 px-4 border-2 border-black mb-4 select-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <div 
                      className="rounded-lg px-5 py-3 font-black text-xs border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      style={{ 
                        backgroundColor: option.visual.colorBg, 
                        color: option.visual.colorFg 
                      }}
                    >
                      Click Here
                    </div>
                  </div>
                )}

                {/* Text explanation or label */}
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-black text-xs font-black ${
                      isSelected ? 'bg-black text-[#1ABCFE]' : 'bg-white text-black'
                    }`}>
                      {isSelected ? '✓' : ''}
                    </span>
                    <span className="text-xs font-black uppercase text-neutral-900 tracking-tight">
                      {option.label || 'Tap to choose layout'}
                    </span>
                  </div>
                </div>

                {/* Status indicators */}
                {submitted && option.isCorrect && (
                  <span className="absolute right-3 top-3 rounded border-2 border-black bg-[#FFDE4D] px-1 text-[9px] font-black text-black">
                    WIN
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* RENDER MODE: Standard Quiz Block */}
      {challenge.type === 'quiz' && (
        <div className="space-y-4" id="standard-quiz-options-bucket">
          {challenge.options?.map((option) => {
            const isSelected = selectedOption === option.id;
            return (
              <button
                key={option.id}
                onClick={() => !submitted && setSelectedOption(option.id)}
                disabled={submitted}
                className={`w-full flex items-center justify-between rounded-xl border-[3px] border-black p-4 text-left transition-all cursor-pointer ${
                  submitted
                    ? option.isCorrect
                      ? 'bg-[#00E5A3] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      : isSelected
                      ? 'bg-[#FF6363] text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-neutral-100 opacity-60'
                    : isSelected
                    ? 'bg-[#1ABCFE] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-black'
                    : 'bg-white hover:bg-neutral-50 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'
                }`}
                id={`quiz-option-${option.id}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded border-2 border-black text-xs font-black ${
                    isSelected ? 'bg-black text-[#1ABCFE]' : 'bg-white text-black'
                  }`}>
                    {isSelected ? '✓' : ''}
                  </span>
                  <p className="text-xs font-black text-neutral-900 uppercase tracking-tight">
                    {option.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* RENDER MODE: Alignment Grid Medic */}
      {challenge.type === 'alignment-fix' && challenge.alignmentItems && (
        <div className="space-y-4" id="alignment-sandbox-area">
          <p className="text-[10px] text-neutral-800 font-extrabold uppercase bg-[#FFEDE0] border border-black px-2 py-0.5 rounded inline-block">
            Rules: Click skewed elements to nudge them onto the axis!
          </p>

          {/* Interactive Alignment board */}
          <div className="relative rounded-2xl border-[3px] border-black bg-white p-6 overflow-hidden min-h-[240px] flex flex-col justify-around select-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            
            {/* Visual Alignment grid axis guide */}
            <div className="absolute left-[36%] top-0 bottom-0 z-10 border-l-[3px] border-dashed border-red-500">
              <span className="absolute -top-1 left-2 -translate-y-1/2 whitespace-nowrap rounded-md border-2 border-black bg-[#FFDE4D] px-1.5 py-0.5 text-[8px] font-black text-black uppercase tracking-wider shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                Alignment Guide Axis
              </span>
            </div>

            {challenge.alignmentItems.map((item) => {
              const currentOffset = alignmentOffsets[item.id] ?? item.offset;
              const isAligned = currentOffset === 0;

              return (
                <button
                  key={item.id}
                  onClick={() => handleAlignmentClick(item.id)}
                  disabled={submitted}
                  className={`flex items-center justify-between rounded-lg border-2 border-black py-2.5 px-3.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 md:w-3/5 w-4/5 text-left cursor-pointer ${
                    isAligned 
                      ? 'bg-[#00E5A3] text-black font-black' 
                      : 'bg-[#FFE1E6] hover:bg-[#FFEBF0] text-neutral-900 animate-pulse'
                  }`}
                  style={{
                    transform: `translateX(${currentOffset}px)`,
                    marginLeft: '36%', // offset from spine
                    left: `-${currentOffset}px` // alignment calibration
                  }}
                  id={`alignment-btn-item-${item.id}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black font-mono">
                      {isAligned ? '✓' : '✖'}
                    </span>
                    <span className="text-xs font-black uppercase tracking-tight truncate max-w-[14ch] sm:max-w-none">
                      {item.label}
                    </span>
                  </div>
                  {!isAligned && (
                    <span className="rounded border border-black bg-[#FF6363] px-1.5 py-0.5 text-[8px] font-black font-mono text-white uppercase shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                      Off Grid!
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Helper success ticker */}
          <div className="flex items-center justify-center gap-2 text-xs">
            {Object.values(alignmentOffsets).every((o) => o === 0) ? (
              <span className="text-emerald-600 font-black uppercase tracking-wide flex items-center gap-1.5 bg-emerald-50 border border-emerald-500 rounded px-2 py-0.5 animate-bounce">
                <LucideIcon name="Check" size={14} className="stroke-[3]" /> Perfect Grid alignment ready!
              </span>
            ) : (
              <span className="text-neutral-500 font-extrabold uppercase tracking-tight">
                (Click the blocks to adjust positions)
              </span>
            )}
          </div>
        </div>
      )}

      {/* RENDER MODE: Typography/Spacing Slider */}
      {challenge.type === 'typography-slider' && challenge.sliderConfig && (
        <div className="space-y-5" id="typography-slider-lab">
          
          {/* Dynamic Styles Live Preview Sandbox */}
          <div className="rounded-2xl border-[3px] border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-h-[140px] flex items-center justify-center select-none">
            <div 
              className="w-full text-center text-neutral-900 text-xs font-black bg-neutral-100 rounded-xl p-4 border-2 border-black leading-normal transition-all duration-100"
              style={{
                lineHeight: challenge.sliderConfig.property === 'lineHeight' ? sliderValue : undefined,
                letterSpacing: challenge.sliderConfig.property === 'letterSpacing' ? `${sliderValue}px` : undefined,
                padding: challenge.sliderConfig.property === 'padding' ? `${sliderValue}px` : undefined,
                fontSize: challenge.sliderConfig.property === 'fontSize' ? `${sliderValue}px` : undefined,
              }}
              id="slider-content-preview-box"
            >
              {challenge.sliderConfig.previewText}
            </div>
          </div>

          {/* Controller */}
          <div className="rounded-xl border-[3px] border-black bg-neutral-50 px-4 py-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between text-xs font-black uppercase text-neutral-700">
              <span>Too Tight</span>
              <span className="rounded border-2 border-black bg-[#FFDE4D] px-2.5 py-0.5 text-black font-mono font-black text-xs">
                {sliderValue.toFixed(2)}{challenge.sliderConfig.unit}
              </span>
              <span>Too Loose</span>
            </div>

            <input
              type="range"
              min={challenge.sliderConfig.min}
              max={challenge.sliderConfig.max}
              step={challenge.sliderConfig.step}
              value={sliderValue}
              onChange={(e) => !submitted && setSliderValue(parseFloat(e.target.value))}
              disabled={submitted}
              className="mt-4 h-3 w-full cursor-pointer appearance-none rounded-lg border border-black bg-[#E5F9FF] outline-none accent-[#FF6363]"
              id="lab-parameter-slider"
            />

            {/* Perfect Breathing range feedback gauge */}
            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs">
              {sliderValue >= challenge.sliderConfig.targetMin && sliderValue <= challenge.sliderConfig.targetMax ? (
                <span className="font-black text-emerald-700 uppercase bg-[#D1FAE5] border border-emerald-500 rounded px-2.5 py-0.5 flex items-center gap-1">
                  <LucideIcon name="Sparkles" size={13} className="fill-emerald-500 fill-none" /> Perfect legibility range!
                </span>
              ) : (
                <span className="font-black text-neutral-500 uppercase">
                  {sliderValue < challenge.sliderConfig.targetMin ? 'Needs more spacing/leading' : 'Too spread out'}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* RENDER MODE: Contrast Checker Picker */}
      {challenge.type === 'contrast-picker' && challenge.contrastConfig && (
        <div className="space-y-4" id="contrast-checker-lab">
          
          {/* Main Background Canvas Swatch */}
          <div 
            className="rounded-2xl p-6 border-[3px] border-black text-center flex flex-col justify-center min-h-[160px] relative select-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            style={{ backgroundColor: challenge.contrastConfig.backgroundColor }}
          >
            <p className="text-xs font-black text-neutral-800/80 uppercase tracking-widest mb-1">Canvas Background</p>
            <h4 className="text-xs font-black text-neutral-900 border-2 border-black rounded-lg px-2.5 py-0.5 mx-auto bg-white mb-4 font-mono">
              Hex: {challenge.contrastConfig.backgroundColor}
            </h4>
            
            <p className="text-sm font-black leading-relaxed px-4 text-center max-w-sm mx-auto uppercase">
              {challenge.contrastConfig.sampleText}
            </p>
          </div>

          {/* Accessibility Option Buttons */}
          <div className="grid gap-6 sm:grid-cols-2" id="contrast-options-pair">
            
            {/* Dark Color swatch button */}
            <button
              onClick={() => !submitted && setSelectedOption('dark')}
              disabled={submitted}
              className={`flex flex-col justify-between items-center rounded-xl p-4 border-[3px] border-black text-center transition-all cursor-pointer ${
                submitted
                  ? challenge.contrastConfig.correctColor === 'dark'
                    ? 'bg-[#00E5A3] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    : selectedOption === 'dark'
                    ? 'bg-[#FF6363] text-white animate-shake'
                    : 'opacity-50'
                  : selectedOption === 'dark'
                  ? 'bg-[#1ABCFE] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-black'
                  : 'bg-white hover:bg-neutral-50 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'
              }`}
              id="contrast-option-dark"
            >
              <span className="text-[10px] text-neutral-800 font-black uppercase tracking-wider">Choice A text color</span>
              <div 
                className="mt-2.5 text-base font-black uppercase"
                style={{ color: challenge.contrastConfig.darkColor }}
              >
                Sample Copy
              </div>
              
              {/* Ratio metrics preview */}
              <div className="mt-4 rounded border border-black bg-white px-2 py-0.5 text-[11px] font-black font-mono">
                WCAG Contrast: {challenge.contrastConfig.darkRatio}
              </div>
            </button>

            {/* Light Color swatch button */}
            <button
              onClick={() => !submitted && setSelectedOption('light')}
              disabled={submitted}
              className={`flex flex-col justify-between items-center rounded-xl p-4 border-[3px] border-black text-center transition-all cursor-pointer ${
                submitted
                  ? challenge.contrastConfig.correctColor === 'light'
                    ? 'bg-[#00E5A3] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    : selectedOption === 'light'
                    ? 'bg-[#FF6363] text-white'
                    : 'opacity-50'
                  : selectedOption === 'light'
                  ? 'bg-[#1ABCFE] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-black'
                  : 'bg-white hover:bg-neutral-50 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'
              }`}
              id="contrast-option-light"
            >
              <span className="text-[10px] text-neutral-800 font-black uppercase tracking-wider">Choice B text color</span>
              <div 
                className="mt-2.5 text-base font-black uppercase"
                style={{ color: challenge.contrastConfig.lightColor }}
              >
                Sample Copy
              </div>

              {/* Ratio metrics preview */}
              <div className="mt-4 rounded border border-black bg-white px-2 py-0.5 text-[11px] font-black font-mono">
                WCAG Contrast: {challenge.contrastConfig.lightRatio}
              </div>
            </button>
          </div>
        </div>
      )}


      {/* Main Validation Button */}
      <div className="pt-2 border-t-2 border-black">
        {!submitted ? (
          <button
            onClick={checkAnswer}
            disabled={
              (challenge.type === 'better-design' || challenge.type === 'quiz' || challenge.type === 'brand-font-vibes' || challenge.type === 'contrast-picker') && !selectedOption
            }
            className={`w-full py-3.5 rounded-xl text-xs font-black transition-all cursor-pointer border-[3px] border-black ${
              ((challenge.type === 'better-design' || challenge.type === 'quiz' || challenge.type === 'brand-font-vibes' || challenge.type === 'contrast-picker') && !selectedOption)
                ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none'
                : 'bg-[#FFDE4D] text-black hover:bg-[#FFE370] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]'
            }`}
            id="challenge-check-submit-btn"
          >
            CHECK DESIGN SPEC (+ {challenge.points} XP)
          </button>
        ) : (
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl p-5 flex items-start gap-4 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                isCorrectResult
                  ? 'bg-[#00E5A3] text-black'
                  : 'bg-[#FF6363] text-white'
              }`}
              id="challenge-feedback-banner"
            >
              <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-black text-black bg-white shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]`}>
                <LucideIcon name={isCorrectResult ? "Check" : "X"} size={18} className="stroke-[3]" />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider">
                  {isCorrectResult ? 'Stellar Design Sense!' : 'Design Critic Suggestion'}
                </h4>
                <p className="mt-1.5 text-xs font-bold leading-relaxed">
                  {challenge.explanation}
                </p>
              </div>
            </motion.div>

            {!isCorrectResult && (
              <button
                onClick={() => {
                  setSubmitted(false);
                  setIsCorrectResult(null);
                  if (challenge.type === 'better-design' || challenge.type === 'quiz' || challenge.type === 'brand-font-vibes' || challenge.type === 'contrast-picker') {
                    setSelectedOption(null);
                  }
                }}
                className="w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer border-[3px] border-black bg-[#FFDE4D] text-black hover:bg-[#FFE370] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1.5"
                id="challenge-retry-current-btn"
              >
                <LucideIcon name="RotateCcw" size={13} className="stroke-[3]" />
                <span>TRY THIS TASK AGAIN</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
