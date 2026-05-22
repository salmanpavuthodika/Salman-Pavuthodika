import React from 'react';
import { Module, Lesson, UserProgress } from '../types';
import LucideIcon from './LucideIcon';

interface HomeProgressMapProps {
  modules: Module[];
  progress: UserProgress;
  onStartLesson: (lesson: Lesson) => void;
}

export default function HomeProgressMap({
  modules,
  progress,
  onStartLesson
}: HomeProgressMapProps) {
  
  // 1. Flat list of all lessons sequentially across all modules
  const allLessonsList: Lesson[] = [];
  modules.forEach((m) => {
    allLessonsList.push(...m.lessons);
  });

  // Helper to check if a specific lesson is unlocked
  const isLessonUnlocked = (lessonId: string): boolean => {
    const idx = allLessonsList.findIndex((l) => l.id === lessonId);
    if (idx <= 0) return true; // Very first lesson is always unlocked!
    const prevLesson = allLessonsList[idx - 1];
    return progress.completedLessons.includes(prevLesson.id);
  };

  // Helper to check if a module is unlocked (at least one lesson inside is unlocked or completed)
  const isModuleUnlocked = (mod: Module): boolean => {
    return mod.lessons.some((l) => isLessonUnlocked(l.id) || progress.completedLessons.includes(l.id));
  };

  // Helper to count total lessons
  const totalLessonsCount = allLessonsList.length;
  const completedLessonsCount = progress.completedLessons.length;
  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((completedLessonsCount / totalLessonsCount) * 100))
  );

  return (
    <div className="relative pb-24" id="lesson-map-container">
      {/* Banner / Stats header - Simple and Clutter-free */}
      <div className="mb-10 rounded-2xl border-[3px] border-black bg-[#1ABCFE] px-6 py-6 text-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]" id="welcome-banner-hero">
        <span className="text-[11px] font-black uppercase tracking-widest bg-black text-white px-2.5 py-0.5 rounded">
          YOUR STEP-BY-STEP PATH
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight leading-none uppercase">
          Become a Design Professional
        </h1>
        <p className="mt-3 text-xs font-bold leading-relaxed text-neutral-900 max-w-md">
          Master composition grid lines, color contrast standards, spacing units, and typographic hierarchy. 
          Complete each task sequentially to unlock the next!
        </p>

        {/* Dynamic progress tracker */}
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t-2 border-black pt-4" id="banner-quick-metric-bar">
          <div>
            <span className="text-[10px] font-black text-neutral-800 uppercase tracking-wider block">Completed</span>
            <span className="text-xl font-black text-black">{completedLessonsCount} / {totalLessonsCount} Lessons</span>
          </div>
          <div className="hidden sm:block h-8 w-[2px] bg-black"></div>
          <div>
            <span className="text-[10px] font-black text-[#FF6363] uppercase tracking-wider block">Design XP</span>
            <span className="text-xl font-black text-black">{progress.totalXp} XP</span>
          </div>
          <div className="hidden sm:block h-8 w-[2px] bg-black"></div>
          <div className="flex-1 min-w-[150px]">
            <span className="text-[10px] font-black text-neutral-800 uppercase tracking-wider block mb-1">Course Progress</span>
            <div className="h-3 w-full rounded-full bg-white border-2 border-black overflow-hidden relative">
              <div 
                className="h-full bg-[#00E5A3] border-r-2 border-black transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Vertical Sequenced Modules - progressive step display */}
      <div className="space-y-12">
        {modules.map((mod, modIdx) => {
          const isModUnlocked = isModuleUnlocked(mod);

          return (
            <div key={mod.id} className="space-y-6 animate-fade-in" id={`module-group-${mod.id}`}>
              
              {/* Module Info Header Card */}
              {isModUnlocked ? (
                <div className="rounded-2xl border-[3px] border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[#FFDE4D] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <LucideIcon name={mod.icon} size={24} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black tracking-widest text-[#FF6363] uppercase border border-black bg-neutral-50 px-2 py-0.5 rounded">
                        MODULE {modIdx + 1}
                      </span>
                      <h2 className="text-lg font-black text-neutral-950 mt-1.5 uppercase leading-none">
                        {mod.title}
                      </h2>
                      <p className="text-xs text-neutral-700 mt-1.5 font-bold leading-relaxed">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border-[3px] border-neutral-300 bg-[#FAF9F5] p-5 opacity-60">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-neutral-300 bg-neutral-100 text-neutral-400">
                      <LucideIcon name="Lock" size={24} className="stroke-[2]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black tracking-widest text-[#94A3B8] uppercase border border-neutral-300 bg-neutral-100 px-2   py-0.5 rounded">
                        MODULE LOCKED
                      </span>
                      <h2 className="text-lg font-black text-neutral-400 mt-1.5 uppercase leading-none">
                        {mod.title}
                      </h2>
                      <p className="text-xs text-neutral-500 mt-1.5 font-bold leading-relaxed">
                        Complete previous tasks to unlock this design module.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* List of Lessons inside active or locked module */}
              <div className="relative pl-2 flex flex-col gap-6" id={`module-lessons-nodes-${mod.id}`}>
                {mod.lessons.map((lesson, index) => {
                  const isCompleted = progress.completedLessons.includes(lesson.id);
                  const isUnlocked = isLessonUnlocked(lesson.id);
                  const isLast = index === mod.lessons.length - 1;

                  return (
                    <div 
                      key={lesson.id} 
                      className="relative flex min-h-[90px]" 
                      id={`lesson-wrapper-${lesson.id}`}
                    >
                      {/* Connection Line connecting to next visible lesson */}
                      {!isLast && (
                        <div 
                          className={`absolute left-[20px] top-[44px] bottom-[-24px] w-[5px] border-l border-r border-black z-0 ${
                            isCompleted ? 'bg-[#00E5A3]' : 'bg-neutral-350'
                          }`} 
                          id={`step-connector-line-${lesson.id}`}
                        />
                      )}

                      {/* Status Badge Circle on the Left */}
                      {isUnlocked ? (
                        <div className="absolute left-0 top-3 z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white">
                          <div className={`h-full w-full rounded-lg flex items-center justify-center ${
                            isCompleted ? 'bg-[#00E5A3]' : 'bg-[#FFDE4D]'
                          }`}>
                            {isCompleted ? (
                              <LucideIcon name="Check" className="text-black stroke-[3]" size={16} />
                            ) : (
                              <LucideIcon name="Play" className="text-black fill-black stroke-none p-1 translate-x-[1px]" size={14} />
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="absolute left-0 top-3 z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-neutral-300 bg-neutral-100">
                          <div className="h-full w-full rounded-lg bg-neutral-50 flex items-center justify-center text-neutral-400">
                            <LucideIcon name="Lock" size={14} className="stroke-[2.5]" />
                          </div>
                        </div>
                      )}

                      {/* Main Lesson Content Card shifted to the right */}
                      <div 
                        onClick={() => {
                          if (!isUnlocked) {
                            return; // Strictly ignore interaction for locked tasks
                          }
                          if (progress.hearts <= 0) {
                            alert("Out of design lives! Please refill them on your Designer ID or Profile tab first.");
                          } else {
                            onStartLesson(lesson);
                          }
                        }}
                        className={`flex-grow ml-14 relative flex flex-col sm:flex-row sm:items-center justify-between rounded-xl border-[3px] p-4 transition-all ${
                          isUnlocked 
                            ? isCompleted 
                              ? 'bg-[#E8FFF5] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#F0FFF9] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] cursor-pointer'
                              : 'bg-white border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-neutral-50 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] cursor-pointer'
                            : 'bg-neutral-50/70 border-neutral-200 text-neutral-400 opacity-60 cursor-not-allowed select-none'
                        }`}
                        id={`lesson-card-${lesson.id}`}
                        title={isUnlocked ? `Click to start: ${lesson.title}` : `Locked task`}
                      >
                        <div className="flex items-start gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              {/* Topic tag */}
                              <span className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.2 rounded border ${
                                isUnlocked 
                                  ? 'text-neutral-800 bg-neutral-100 border-black' 
                                  : 'text-neutral-400 bg-neutral-50 border-neutral-200'
                              }`}>
                                {lesson.topic}
                              </span>

                              {/* Completed Badge or Unlocked Status Tag */}
                              {isCompleted ? (
                                <span className="text-[9px] font-black uppercase text-emerald-800 bg-[#E8FFF5] border-[2px] border-emerald-500 rounded px-2 py-0.5 flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-fade-in">
                                  <LucideIcon name="Award" size={10} className="fill-emerald-500 stroke-emerald-800 stroke-[2.5]" />
                                  <span>STAGE KEY ACQUIRED</span>
                                </span>
                              ) : isUnlocked ? (
                                <span className="text-[9px] font-black text-neutral-900 uppercase tracking-widest bg-[#FFDE4D] border border-black rounded px-1.5 py-0.2 animate-pulse">
                                  NEXT STEP UP
                                </span>
                              ) : (
                                <span className="text-[9px] font-black text-neutral-400 uppercase tracking-wider bg-neutral-100 border border-neutral-200 rounded px-1.5 py-0.2 flex items-center gap-1">
                                  <LucideIcon name="Lock" size={10} />
                                  <span>LOCKED TASK</span>
                                </span>
                              )}
                            </div>
                            
                            <h3 className={`text-base font-black mt-2.5 uppercase leading-none transition-colors ${
                              isUnlocked ? 'text-neutral-950 hover:text-amber-600' : 'text-neutral-400'
                            }`}>
                              {lesson.title}
                            </h3>
                            <p className={`text-xs mt-2 font-bold leading-relaxed max-w-md ${
                              isUnlocked ? 'text-neutral-700' : 'text-neutral-400'
                            }`}>
                              {isUnlocked ? lesson.description : "Complete all preceding lessons to unlock this visual step."}
                            </p>
                          </div>
                        </div>

                        {/* Right tag with points / action */}
                        <div className="mt-4 sm:mt-0 flex items-center justify-between sm:flex-col sm:items-end gap-2 border-t-2 border-dashed border-black/10 sm:border-t-0 pt-3 sm:pt-0 shrink-0">
                          <div className={`flex items-center gap-1 text-xs font-black px-2 py-0.5 rounded-lg border ${
                            isUnlocked 
                              ? 'text-black bg-[#FFDE4D] border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' 
                              : 'text-neutral-400 bg-neutral-100 border-neutral-200 shadow-none'
                          }`}>
                            <LucideIcon name="Crown" size={12} className={isUnlocked ? "fill-black stroke-black" : "text-neutral-400"} />
                            <span>+{lesson.xpReward} XP</span>
                          </div>
                          
                          <span className={`text-[10px] font-black uppercase tracking-wider flex items-center gap-0.5 mt-1 ${
                            isUnlocked ? 'text-neutral-900 group-hover:underline' : 'text-neutral-400'
                          }`}>
                            <span>{isCompleted ? 'REPLAY STUDY' : isUnlocked ? 'START LESSON' : 'LOCKED'}</span>
                            <LucideIcon name="ChevronRight" size={13} className="stroke-[3]" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
