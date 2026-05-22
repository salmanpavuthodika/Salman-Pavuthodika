import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lesson, LessonSegment, Challenge } from '../types';
import LucideIcon from './LucideIcon';
import ChallengeView from './ChallengeView';
import { audio } from '../utils/audio';
import { MODULES } from '../data/lessons';

// Helper to break technical text blocks into visually stunning, highly readable bullet nodes with badge accents
function renderScannableContent(text: string) {
  if (!text) return null;

  // Split by newlines, clean empty spaces
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);

  // Highlighting key measurements/rules (like 8px, 4px, WCAG, etc.) so they capture immediate visual focus
  const highlightTerms = (str: string) => {
    const termsPattern = /\b(\d+px|\d+rem|\d+px\b|WCAG|AA|AAA|4\.5:1|7:1|3:1|1\.5|1\.2|hierarchy|spacing|contrast\s*ratio|contrast|8px|16px|24px|4px|32px|spacing\s*units|color\s*contrast|grid\s*lines|columns|gutter)\b/gi;
    
    const parts = str.split(termsPattern);
    if (parts.length <= 1) return str;

    return parts.map((part, index) => {
      if (part.match(termsPattern)) {
        return (
          <span 
            key={index} 
            className="px-1.5 py-0.5 mx-0.5 rounded-md text-[10px] font-black tracking-tight border border-black bg-[#FFE1E6] text-[#FF6363] inline-block uppercase shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className="space-y-3.5 font-sans" id="scannable-bullet-list">
      {/* Visual Amigo Key Takeaway card at top (using first sentence/paragraph) */}
      {lines.length > 1 && (
        <div key="summary-takeaway" className="rounded-xl border-[2.5px] border-black bg-[#FFEDE0] p-3 text-black flex items-start gap-2.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" id="key-takeaway-poker">
          <div className="h-6 w-6 shrink-0 rounded-lg bg-[#FFDE4D] text-black flex items-center justify-center border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] font-black text-xs">
            ✨
          </div>
          <div>
            <span className="text-[8px] font-black uppercase text-amber-800 tracking-wider block">KEY TAKEAWAY</span>
            <p className="text-[11px] font-black text-neutral-900 leading-normal">
              {lines[0]}
            </p>
          </div>
        </div>
      )}

      {/* Grid of parsed visual keypoints */}
      <div className="space-y-2.5">
        {lines.map((line, i) => {
          // If we had a summary takeaway and this is the first item, skip or render
          if (lines.length > 1 && i === 0) return null;

          const isBullet = line.startsWith('-') || line.startsWith('•') || line.startsWith('*');
          const cleanLine = isBullet ? line.replace(/^[-•*]\s*/, '') : line;

          return (
            <div 
              key={i}
              className="flex items-start gap-2.5 p-3 rounded-xl border-[2px] border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FAF9F5] transition-all"
              id={`scannable-item-${i}`}
            >
              <div className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded bg-[#E8FFF5] border-2 border-black text-emerald-800 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                <LucideIcon name="Check" size={10} className="stroke-[3.5]" />
              </div>
              <p className="text-[11px] font-bold text-neutral-800 leading-relaxed flex-grow">
                {highlightTerms(cleanLine)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface ActiveLessonFlowProps {
  key?: string;
  lesson: Lesson;
  hearts: number;
  onHeartLost: () => void;
  onLessonCompleted: (lessonId: string, xpEarned: number, startNext?: boolean) => void;
  onClose: () => void;
  onRefillHearts: () => void;
}

export default function ActiveLessonFlow({
  lesson,
  hearts,
  onHeartLost,
  onLessonCompleted,
  onClose,
  onRefillHearts
}: ActiveLessonFlowProps) {
  // Navigation states
  // Direct Task Flow: Jump into challenges/tasks immediately!
  // Educational concept segments are cleanly revealed in the "Next Step Window" upon successful resolution.
  const totalChallenges = lesson.challenges.length;
  const totalSteps = totalChallenges;

  const allLessons = MODULES.flatMap((m) => m.lessons);
  const currentLessonIdx = allLessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = currentLessonIdx !== -1 && currentLessonIdx < allLessons.length - 1 ? allLessons[currentLessonIdx + 1] : null;

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [showTipWindow, setShowTipWindow] = useState<boolean>(false);
  const [completeCelebration, setCompleteCelebration] = useState<boolean>(false);
  const [earnedXpTotal, setEarnedXpTotal] = useState<number>(0);

  // Active calibration challenge for this task index
  const activeChallenge: Challenge | undefined = lesson.challenges[currentStep];
  // Retrieve corresponding concept segment or default to first segment as active tip
  const activeSegment: LessonSegment | undefined = lesson.segments[currentStep] || lesson.segments[0];

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Finished all tasks and read all concepts! Trigger celebratory master completion screen
      audio.playCompletion();
      setCompleteCelebration(true);
    }
  };

  const handleChallengeAnswer = (isCorrect: boolean, points: number) => {
    if (isCorrect) {
      setEarnedXpTotal((prev) => prev + points);
      // Immediately reveal the gorgeous concept segment guidelines in the "next step window"
      setShowTipWindow(true);
    } else {
      onHeartLost();
      // Stay on current block to show hint alert and try again before moving forward!
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setShowTipWindow(false);
    setCompleteCelebration(false);
    setEarnedXpTotal(0);
    onRefillHearts(); // replenish designer lives for a fresh run
    audio.playCorrect();
  };

  // Progress percentage gauge
  const progressPercent = ((currentStep) / totalSteps) * 100;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#FAF9F5] select-none" id="active-lesson-overlay-container">
      
      {/* Immersive distraction-free progress header */}
      <header className="flex h-18 items-center justify-between border-b-[3px] border-black bg-white px-5 select-none" id="lesson-flow-header">
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-black bg-white text-black hover:bg-[#FFEDE0] transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-none"
            title="Exit lesson safely"
            id="exit-lesson-btn"
          >
            <LucideIcon name="X" size={20} className="stroke-[3]" />
          </button>
          
          <button
            onClick={handleRestart}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-black bg-white text-neutral-600 hover:text-black hover:bg-neutral-50 transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-none"
            title="Restart tasks fresh"
            id="restart-task-header-btn"
          >
            <LucideIcon name="RotateCcw" size={16} className="stroke-[3]" />
          </button>
        </div>

        {/* Progress horizontal visual bar */}
        <div className="mx-6 flex-1 max-w-xl">
          <div className="flex justify-between items-center text-[10px] text-neutral-800 font-extrabold mb-1.5 uppercase tracking-widest">
            <span>Task {currentStep + 1} of {totalChallenges}</span>
            <span className="font-mono bg-black text-white px-1.5 py-0.5 rounded text-[9px] font-black">{Math.round(progressPercent)}% DONE</span>
          </div>
          <div className="h-4 w-full rounded-full bg-white border-2 border-black overflow-hidden relative flex items-center">
            <div 
              className="h-full bg-[#1ABCFE] border-r-2 border-black transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Floating Lives inside lesson */}
        <div className="flex items-center gap-2 rounded-lg border-2 border-[#FF6363]/40 bg-[#FFE1E6] px-3.5 py-1.5 text-[#FF6363] transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" id="lesson-flow-lives">
          <LucideIcon name="Heart" className="fill-rose-500 stroke-black text-black" size={16} />
          <span className="text-sm font-black tracking-tight text-neutral-900">{hearts}</span>
        </div>
      </header>

      {/* Main core learning canvas */}
      <main className="flex-1 overflow-y-auto py-10 px-4" id="lesson-flow-main-stage">
        <div className="mx-auto max-w-xl">
          
          {/* Out of Energy Screen */}
          {hearts <= 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
              id="lesson-death-screen"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl border-2 border-black bg-[#FFE1E6] text-black mb-5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <LucideIcon name="Heart" size={32} className="fill-rose-500" />
              </div>
              <h2 className="text-xl font-black text-neutral-950 uppercase tracking-tight">Spacing Guideline Mistake!</h2>
              <p className="mt-4 text-xs text-neutral-700 font-bold leading-relaxed max-w-sm mx-auto">
                No design energy remains. Don’t panic—even premium agency leads make mistakes. Start fresh or refill hearts to try this lesson again.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center max-w-xs mx-auto">
                <button
                  onClick={handleRestart}
                  className="rounded-xl border-[3px] border-black bg-[#00E5A3] py-3.5 px-5 text-xs font-black uppercase text-black hover:bg-[#10F5B3] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  id="death-retry-btn"
                >
                  <LucideIcon name="RotateCcw" size={14} className="stroke-[3]" />
                  <span>Start Fresh</span>
                </button>
                <button
                  onClick={onClose}
                  className="rounded-xl border-[3px] border-black bg-white py-3.5 px-5 text-xs font-black uppercase text-neutral-600 hover:bg-neutral-50 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] active:translate-y-[0px] active:shadow-none transition-all cursor-pointer"
                  id="death-exit-btn"
                >
                  Map Route
                </button>
              </div>
            </motion.div>
          ) : completeCelebration ? (
            /* Celebration Screen Card */
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="text-center py-6 select-none animate-fade-in"
              id="lesson-celebration-card"
            >
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-900 bg-[#E8FFF5] border-2 border-black rounded px-3 py-1 inline-block">
                Lesson Unleashed!
              </span>
              
              <div className="mx-auto mt-8 flex h-24 w-24 items-center justify-center rounded-2xl border-[3.5px] border-black bg-[#FFDE4D] text-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] relative">
                <LucideIcon name="Crown" size={44} className="fill-yellow-300 text-black stroke-black stroke-[2.5]" />
                {/* Micro sparks */}
                <span className="absolute top-2 right-2 text-xl animate-ping">✨</span>
                <span className="absolute bottom-2 left-2 text-md animate-bounce">🎨</span>
              </div>

              <h2 className="mt-8 text-2xl font-black text-neutral-950 uppercase tracking-tight leading-none">
                {lesson.title} Complete!
              </h2>
              <p className="mt-3 text-xs text-neutral-700 font-bold leading-relaxed max-w-sm mx-auto">
                Clean eye! You solved the layouts, adjusted parameters correctly, and earned elite expertise points. Keep this streak hot!
              </p>

              {/* Stats acquired card */}
              <div className="mt-8 grid grid-cols-2 gap-4 rounded-xl bg-white border-[3px] border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-sm mx-auto">
                <div className="text-center">
                  <span className="text-[10px] font-black text-[#FF6363] uppercase tracking-wider block">XP Awarded</span>
                  <span className="text-xl font-black text-[#1ABCFE]">+{lesson.xpReward + earnedXpTotal} XP</span>
                </div>
                <div className="text-center border-l-[3px] border-black">
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider block">Completed</span>
                  <span className="text-xl font-black text-[#00E5A3]">100% Correct</span>
                </div>
              </div>

              {nextLesson ? (
                <div className="mt-8 space-y-3">
                  <button
                    onClick={() => onLessonCompleted(lesson.id, lesson.xpReward + earnedXpTotal, true)}
                    className="w-full rounded-2xl border-[3px] border-black bg-[#00E5A3] py-3.5 text-xs font-black uppercase text-black hover:bg-[#10F5B3] hover:translate-x-[-1px] hover:translate-y-[-1px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex items-center justify-center gap-2"
                    id="celebration-next-task-btn"
                  >
                    <span>START NEXT TASK: {nextLesson.title}</span>
                    <LucideIcon name="ChevronRight" size={14} className="stroke-[3]" />
                  </button>
                  <button
                    onClick={() => onLessonCompleted(lesson.id, lesson.xpReward + earnedXpTotal, false)}
                    className="w-full rounded-2xl border-[3px] border-black bg-white py-2.5 text-xs font-black uppercase text-neutral-600 hover:bg-neutral-50 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] active:translate-y-[0px] active:shadow-none transition-all cursor-pointer"
                    id="celebration-roadmap-secondary-btn"
                  >
                    Return to Map
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onLessonCompleted(lesson.id, lesson.xpReward + earnedXpTotal, false)}
                  className="mt-8 w-full rounded-2xl border-[3px] border-black bg-[#00E5A3] py-3.5 text-xs font-black uppercase text-black hover:bg-[#10F5B3] hover:translate-x-[-1px] hover:translate-y-[-1px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
                  id="celebration-continue-btn"
                >
                  ROADMAP COMPLETED! RETURN TO MAP
                </button>
              )}
            </motion.div>
          ) : showTipWindow && activeSegment && activeChallenge ? (
            /* Next Step / Concept Tip Window */
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="space-y-6"
              id="next-step-tip-window"
            >
              {/* Success Banner */}
              <div className="rounded-2xl border-[3px] border-black bg-[#E8FFF5] p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden flex items-start gap-4">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-400 to-teal-500" />
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-white text-emerald-800 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-black text-xl">
                  ✨
                </div>
                <div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-emerald-800 bg-white border border-emerald-400 px-1.5 py-0.5 rounded shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                    TASK COMPLETED (+{activeChallenge.points} XP)
                  </span>
                  <h3 className="mt-1.5 text-base font-black text-slate-900 uppercase tracking-tight leading-none">Nice Calibrating!</h3>
                  <p className="mt-1.5 text-xs font-bold text-neutral-700 leading-relaxed">
                    {activeChallenge.explanation}
                  </p>
                </div>
              </div>

              {/* Title label for the Design Concept Tip */}
              <div className="pt-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#1ABCFE] border-2 border-black bg-[#E5F9FF] px-2.5 py-1 rounded inline-block">
                  💡 DESIGN CONCEPT & RULE
                </span>
                <h1 className="text-2xl font-black uppercase tracking-tight text-neutral-950 mt-4 leading-none">
                  {activeSegment.title}
                </h1>
              </div>

              {/* VISUAL DEMO BOX: Renders graphical specifications */}
              {activeSegment.visualType === 'hierarchy-demo' && activeSegment.visualData && (
                <div className="grid gap-4 select-none" id="visual-segment-hierarchy-block">
                  {/* Before/After card models */}
                  <div className="rounded-xl border-[3px] border-black p-4 bg-[#FFE8EC] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <span className="rounded border border-black bg-white px-2 py-0.5 text-[9px] font-black text-rose-700 uppercase">
                      ✖ Confusing & Unstructured (High cognitive load)
                    </span>
                    <p className="mt-3.5 text-sm font-black text-neutral-900 leading-normal uppercase">
                      {activeSegment.visualData.before?.title || activeSegment.visualData.title}
                    </p>
                    <p className="mt-2 text-xs text-neutral-700 font-bold">
                      {activeSegment.visualData.before?.body || activeSegment.visualData.body}
                    </p>
                  </div>

                  <div className="rounded-xl border-[3px] border-black p-4 bg-[#E8FFF5] text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                    <span className="rounded border border-black bg-white px-2 py-0.5 text-[9px] font-black text-emerald-850 uppercase">
                      ✓ Balanced Layout & White Space
                    </span>
                    {activeSegment.visualData.after ? (
                      <div className="mt-4 space-y-1.5">
                        <span className="text-[9px] font-black text-emerald-600 uppercase tracking-wider block">
                          {activeSegment.visualData.after.label}
                        </span>
                        <h3 className="text-base font-black uppercase text-neutral-950 tracking-tight">
                          {activeSegment.visualData.after.title}
                        </h3>
                        <p className="text-xs font-black uppercase text-neutral-600">
                          {activeSegment.visualData.after.venue}
                        </p>
                        <p className="text-xs text-neutral-800 leading-relaxed font-bold pt-2.5 border-t border-dashed border-neutral-300">
                          {activeSegment.visualData.after.body}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-4">
                        <h3 className="text-lg font-black uppercase text-indigo-650 tracking-tight">
                          {activeSegment.visualData.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-neutral-800 font-bold leading-relaxed">
                          {activeSegment.visualData.body}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeSegment.visualType === 'color-palette' && activeSegment.visualData && (
                <div className="rounded-2xl border-[3px] border-black p-5 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-4 select-none" id="visual-palette-swatch">
                  <span className="text-[10px] font-black text-neutral-800 uppercase tracking-wide block">Branded Accents Palettes</span>
                  <div className="grid grid-cols-4 gap-3">
                    {activeSegment.visualData.swatches.map((swatch: any, sIdx: number) => (
                      <div key={sIdx} className="flex flex-col gap-1.5 text-center">
                        <div 
                          className="h-14 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" 
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-[8px] font-mono font-black text-neutral-900 mt-1">{swatch.hex}</span>
                        <span className="text-[8px] leading-tight text-neutral-500 font-bold uppercase truncate">{swatch.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSegment.visualType === 'spacing-ruler' && activeSegment.visualData && (
                <div className="rounded-2xl border-[3px] border-black p-5 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-3 select-none" id="visual-spacing-grid">
                  <span className="text-[10px] font-black text-neutral-800 uppercase tracking-tight">The 8px Grid Spacer Blueprint</span>
                  <div className="space-y-3 mt-2">
                    {activeSegment.visualData.activeUnits.map((u: number) => (
                      <div key={u} className="flex items-center gap-3">
                        <span className="w-10 text-[10px] font-mono font-black text-neutral-500">{u}px</span>
                        <div className="flex-1 h-6 bg-[#FAF9F5] border-2 border-black rounded-lg overflow-hidden relative">
                          {/* Inner graphical fill */}
                          <div className="h-full bg-[#1ABCFE]/20 border-r-2 border-[#1ABCFE]" style={{ width: `${(u / 64) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSegment.visualType === 'grid-blueprint' && activeSegment.visualData && (
                <div className="rounded-2xl border-[3px] border-black p-5 bg-[#0F172A] flex flex-col gap-3 select-none" id="visual-grid-columns">
                  <span className="text-[9px] font-black text-neutral-350 uppercase tracking-widest">3-Column Grid Wireframe Overlay</span>
                  <div className="grid grid-cols-3 gap-3 h-20 mt-2">
                    {[1, 2, 3].map((col) => (
                      <div key={col} className="h-full rounded-lg border-2 border-dashed border-[#1ABCFE]/40 bg-indigo-500/10 relative flex items-center justify-center">
                        <span className="text-[10px] font-mono font-black text-[#1ABCFE]">Col {col}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSegment.visualType === 'typography-spec' && activeSegment.visualData && (
                <div className="rounded-2xl border-[3px] border-black p-5 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4 select-none" id="visual-typography-combinations">
                  {activeSegment.visualData.headerFont ? (
                    <div className="flex flex-col gap-2">
                      <span className="text-[9px] font-black text-neutral-500 uppercase tracking-wider">Example Font Pairing</span>
                      <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50">
                        <h4 className="text-xl font-bold text-neutral-900 tracking-tight" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                          {activeSegment.visualData.headerFont} (Display)
                        </h4>
                        <p className="mt-1 text-xs text-neutral-600 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                          This uses {activeSegment.visualData.bodyFont} for body copy. Pairs easily to support editorial content vibing: {activeSegment.visualData.vibe}.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[9px] font-black text-[#FF6363] uppercase tracking-wider">Spacing bounds</span>
                      <p className="text-xs text-neutral-705 leading-relaxed font-bold">{activeSegment.content}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Educational content guidelines parsed in bullet format */}
              {renderScannableContent(activeSegment.content)}

              {/* Next Question or Completion button */}
              <button
                onClick={() => {
                  setShowTipWindow(false);
                  handleNext();
                }}
                className="w-full rounded-xl border-[3px] border-black bg-[#00E5A3] py-4 text-xs font-black uppercase text-black hover:bg-[#10F5B3] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1.5 cursor-pointer"
                id="tip-window-continue-btn"
              >
                <span>{currentStep === totalChallenges - 1 ? 'Finish Lesson & Collect Points' : 'Continue to Next Task'}</span>
                <LucideIcon name="ChevronRight" size={14} className="stroke-[3]" />
              </button>
            </motion.div>
          ) : (
            /* Interactive Challenge Mode */
            activeChallenge && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4"
                id={`challenge-slide-${activeChallenge.id}`}
              >
                <div>
                  <span className="text-[10px] font-black text-[#00E5A3] bg-black border border-black rounded px-2.5 py-0.5 uppercase tracking-widest inline-block">
                    MODULE PRACTICAL LAB
                  </span>
                  <h1 className="text-xl font-black uppercase text-neutral-950 tracking-tight mt-3">
                    Interactive Calibration
                  </h1>
                </div>

                <ChallengeView 
                  challenge={activeChallenge}
                  onAnswer={handleChallengeAnswer}
                />
              </motion.div>
            )
          )}

        </div>
      </main>
    </div>
  );
}
