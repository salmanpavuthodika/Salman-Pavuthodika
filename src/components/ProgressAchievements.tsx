import React from 'react';
import { motion } from 'motion/react';
import { UserProgress, Badge, Module } from '../types';
import { BADGES } from '../data/lessons';
import LucideIcon from './LucideIcon';

interface ProgressAchievementsProps {
  progress: UserProgress;
  modules: Module[];
}

export default function ProgressAchievements({ progress, modules }: ProgressAchievementsProps) {
  
  // Calculate analytics
  const totalLessonsCount = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessonsCount = progress.completedLessons.length;
  const courseCompletionPercent = Math.round((completedLessonsCount / totalLessonsCount) * 100) || 0;

  // Verify badge unlock state
  const isBadgeUnlocked = (badge: Badge): boolean => {
    if (badge.xpThreshold && progress.totalXp >= badge.xpThreshold) return true;
    if (badge.lessonCountThreshold && completedLessonsCount >= badge.lessonCountThreshold) return true;
    if (badge.streakThreshold && progress.streak >= badge.streakThreshold) return true;
    return false;
  };

  return (
    <div className="pb-24 space-y-8" id="achievements-hub">
      {/* Page Header */}
      <div>
        <span className="text-[10px] font-black uppercase tracking-widest text-[#FF6363] border-2 border-black bg-[#FFEDED] px-2.5 py-1 rounded inline-block">DESIGN CREDENTIALS</span>
        <h1 className="text-3xl font-black tracking-tight text-neutral-950 mt-4 uppercase leading-none">Achievements & Badges</h1>
        <p className="mt-3 text-xs text-neutral-700 font-bold leading-relaxed max-w-lg">
          Track your educational design miles. Earn certified trophies as you maintain daily streaks and perfect interactive calibration modules.
        </p>
      </div>

      {/* Core Progress Bento Card Section */}
      <div className="grid gap-6 sm:grid-cols-3" id="achievements-bento-grid">
        
        {/* Core Rank Card */}
        <div className="rounded-2xl border-[3px] border-black bg-white p-5 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:col-span-2">
          <span className="text-[9px] font-black tracking-wider text-neutral-800 uppercase border border-black bg-neutral-150 px-2 py-0.5 rounded">CURRENT DESIGNER RANK</span>
          
          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-black bg-[#FFDE4D] text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] relative">
              <LucideIcon name="Crown" size={24} className="fill-black stroke-black" />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase text-neutral-950 leading-none">
                {progress.totalXp >= 150 ? 'Elite Typography Critic' : progress.totalXp >= 60 ? 'UI Layout Apprentice' : 'Beginner Designer'}
              </h3>
              <p className="text-xs text-neutral-600 font-extrabold mt-1.5 uppercase">
                Level {progress.unlockedLevel} Senior Specs Medic
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-xs font-black uppercase text-neutral-800">
              <span>Path Unlocking Progress</span>
              <span className="font-mono text-neutral-950 font-black">{courseCompletionPercent}%</span>
            </div>
            <div className="h-4 w-full rounded-full bg-white border-2 border-black overflow-hidden relative">
              <div 
                className="h-full bg-[#1ABCFE] border-r-2 border-black transition-all duration-500"
                style={{ width: `${courseCompletionPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-neutral-500 font-black uppercase">
              {completedLessonsCount} of {totalLessonsCount} standard conceptual modules complete.
            </p>
          </div>
        </div>

        {/* Small Streaks Stat card */}
        <div className="rounded-2xl border-[3px] border-black bg-white p-5 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-black tracking-wider text-neutral-800 uppercase border border-black bg-neutral-150 px-2 py-0.5 rounded">ACTIVE STREAK GAUGE</span>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-5xl font-black text-[#FF6363] tracking-tight">{progress.streak}</span>
              <span className="text-xs font-black uppercase text-neutral-400">days</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-neutral-800 bg-[#FFEDE0] rounded-xl p-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <LucideIcon name="Flame" className="fill-orange-500 stroke-black text-orange-600" size={16} />
            <span className="uppercase text-[10px] tracking-tight leading-tight">Practice daily to bolster cognitive recall.</span>
          </div>
        </div>

      </div>

      {/* Badges Cabinet */}
      <div className="space-y-4" id="badges-cabinet-section">
        <div>
          <h2 className="text-lg font-black uppercase text-neutral-950 leading-none">Trophy Case</h2>
          <p className="text-xs text-neutral-600 font-bold mt-1">Unlock these badges as you achieve key educational benchmarks.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2" id="badges-trophy-shelf">
          {BADGES.map((badge) => {
            const isUnlocked = isBadgeUnlocked(badge);
            return (
              <div 
                key={badge.id}
                className={`relative flex items-center gap-4 rounded-xl border-[3px] border-black p-4.5 transition-all duration-155 ${
                  isUnlocked 
                    ? 'bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
                    : 'bg-neutral-50 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] opacity-70'
                }`}
                id={`badge-card-${badge.id}`}
              >
                {/* Badge Icon circle */}
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-black ${
                  isUnlocked 
                    ? 'bg-[#00E5A3] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                    : 'bg-neutral-200 text-neutral-400 border-neutral-300'
                }`}>
                  <LucideIcon name={badge.icon} className={isUnlocked ? "stroke-[2.5]" : "stroke-[2] text-neutral-400"} size={22} />
                </div>

                {/* Badge text */}
                <div>
                  <h4 className={`text-sm font-black uppercase ${isUnlocked ? 'text-neutral-950' : 'text-neutral-500'}`}>
                    {badge.title}
                  </h4>
                  <p className="text-[11px] text-neutral-700 mt-1 leading-normal font-bold">
                    {badge.description}
                  </p>
                  
                  {/* Lock Indicator */}
                  {!isUnlocked && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded border border-neutral-350 bg-neutral-200 px-1.5 py-0.5 text-[9px] font-black text-neutral-500 uppercase">
                      <LucideIcon name="Lock" size={9} /> locked
                    </span>
                  )}
                </div>

                {isUnlocked && (
                  <span className="absolute right-3 top-3 text-[9px] font-black tracking-widest text-[#00E5A3] bg-black border border-black rounded px-2 py-0.5">
                    EARNED
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
