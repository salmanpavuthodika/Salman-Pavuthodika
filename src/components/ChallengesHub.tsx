import React, { useState } from 'react';
import { MODULES } from '../data/lessons';
import { Challenge, Lesson } from '../types';
import ChallengeView from './ChallengeView';
import LucideIcon from './LucideIcon';

interface ChallengesHubProps {
  onEarnXp: (amount: number) => void;
  onHeartLost: () => void;
  hearts: number;
}

export default function ChallengesHub({
  onEarnXp,
  onHeartLost,
  hearts
}: ChallengesHubProps) {
  const [activePlaygroundChallenge, setActivePlaygroundChallenge] = useState<{
    challenge: Challenge;
    categoryTitle: string;
  } | null>(null);

  // Extract all challenges from the static modules to register in our playground catalog
  const playgroundItems: {
    id: string;
    title: string;
    description: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Pro';
    category: string;
    icon: string;
    color: string;
    challenge: Challenge;
  }[] = [
    {
      id: "play_typo1",
      title: "Line-Spacing Tuner",
      description: "Balance negative space and leading of dense text layout bubbles with interactive sliders.",
      difficulty: "Beginner",
      category: "Typography",
      icon: "Sliders",
      color: "bg-[#E5F9FF] text-black border-black",
      challenge: MODULES[0].lessons[1].challenges[0] // typo_2 slider
    },
    {
      id: "play_contrast",
      title: "WCAG Contrast Scanner",
      description: "Ensure legal contrast margins on vivid branding backgrounds according to accessibility rules.",
      difficulty: "Intermediate",
      category: "Color & Light",
      icon: "Palette",
      color: "bg-[#FFDE4D] text-black border-black",
      challenge: MODULES[1].lessons[0].challenges[0] // contrast checker
    },
    {
      id: "play_align",
      title: "Grid Alignment Medic",
      description: "Click items which have slid out of line guidelines to restore clean composition grid lines.",
      difficulty: "Pro",
      category: "Layout Composition",
      icon: "Grid",
      color: "bg-[#00E5A3] text-black border-black",
      challenge: MODULES[2].lessons[0].challenges[0] // alignment_fix item
    },
    {
      id: "play_hierarchy",
      title: "Visual Anchor Tester",
      description: "Recognize cards with primary contrast entry points vs un-scannable visual walls.",
      difficulty: "Beginner",
      category: "Visual Hierarchy",
      icon: "Layers",
      color: "bg-[#FFE1E6] text-black border-black",
      challenge: MODULES[3].lessons[0].challenges[0] // better-hierarchy comparison
    },
    {
      id: "play_spacing",
      title: "Negative Space Breather",
      description: "Adjust card padding to allow visual components to breathe inside desktop card views.",
      difficulty: "Beginner",
      category: "Spacing Theory",
      icon: "Maximize",
      color: "bg-[#E2DEFF] text-black border-black",
      challenge: MODULES[4].lessons[0].challenges[0] // spacing slider
    }
  ];

  const handleChallengeComplete = (success: boolean, points: number) => {
    if (success) {
      onEarnXp(points);
    } else {
      onHeartLost();
    }
    // Delay exit so user sees status banner
    setTimeout(() => {
      setActivePlaygroundChallenge(null);
    }, 2500);
  };

  return (
    <div className="pb-24">
      {/* Intro section */}
      <div className="mb-8" id="playground-intro-section">
        <span className="text-[10px] font-black uppercase tracking-widest text-[#FF6363] border-2 border-black bg-[#FFEDED] px-2.5 py-1 rounded">DESIGN SANDBOX</span>
        <h1 className="text-3xl font-black tracking-tight text-neutral-950 mt-4 uppercase leading-none">Playground Challenges</h1>
        <p className="mt-3 text-xs text-neutral-700 font-bold leading-relaxed max-w-lg">
          Practice isolated UI tuning mechanics with hands-on labs. Tweak layouts, adjust leading metrics, and align design spines to rack up high scores.
        </p>
      </div>

      {hearts <= 0 ? (
        <div className="rounded-2xl border-[3px] border-black bg-red-100 p-6 text-center text-red-950 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]" id="hearts-depleted-warning">
          <LucideIcon name="Heart" className="mx-auto text-red-500 fill-red-500 mb-3 animate-bounce" size={32} />
          <h3 className="font-extrabold pb-0.5 text-base uppercase">Out of Energy!</h3>
          <p className="text-xs text-neutral-800 font-bold mt-1">Visit your Designer ID Profile card to reset hearts and replay lessons!</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2" id="playground-games-grid">
          {playgroundItems.map((item) => (
            <div 
              key={item.id}
              className="group relative flex flex-col justify-between rounded-2xl border-[3px] border-black bg-white p-5 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
              onClick={() => setActivePlaygroundChallenge({
                challenge: item.challenge,
                categoryTitle: item.category
              })}
              id={`playground-item-card-${item.id}`}
            >
              <div>
                {/* Header indicators */}
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black text-neutral-800 uppercase tracking-widest">{item.category}</span>
                  <span className={`rounded border-2 border-black px-2 py-0.5 text-[9px] font-black uppercase ${
                    item.difficulty === 'Beginner' ? 'bg-[#00E5A3] text-black' :
                    item.difficulty === 'Intermediate' ? 'bg-[#FFDE4D] text-black' :
                    'bg-[#FF6363] text-white'
                  }`}>
                    {item.difficulty}
                  </span>
                </div>

                {/* Title */}
                <div className="mt-4 flex items-start gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 ${item.color} shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                    <LucideIcon name={item.icon} size={22} className="stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-neutral-950 uppercase tracking-tight leading-none group-hover:text-indigo-600 transition">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-neutral-700 font-bold leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action area */}
              <div className="mt-5 flex items-center justify-between border-t-2 border-black pt-3.5">
                <span className="text-xs text-black font-black flex items-center gap-1.5 bg-[#FFDE4D] border-2 border-black px-2 py-0.5 rounded">
                  <LucideIcon name="Crown" size={13} className="fill-black stroke-black" />
                  <span>+{item.challenge.points} XP</span>
                </span>
                <span className="text-xs font-black text-black uppercase tracking-wider group-hover:underline flex items-center gap-1">
                  <span>Play Lab</span> <LucideIcon name="ChevronRight" size={14} className="stroke-[3]" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Challenge Fullscreen Lab Overlay */}
      {activePlaygroundChallenge && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 py-10 px-4 backdrop-blur-sm" id="playground-active-overlay">
          <div className="mx-auto w-full max-w-xl rounded-2xl border-[3px] border-black bg-white p-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center justify-between border-b-2 border-black pb-4 mb-5">
              <div>
                <span className="text-[9px] font-black text-black uppercase tracking-widest bg-indigo-100 border border-black px-2 py-0.5 rounded">
                  LAB: {activePlaygroundChallenge.categoryTitle}
                </span>
                <h3 className="text-base font-black text-neutral-950 mt-2 uppercase tracking-tight">Interactive Spec Check</h3>
              </div>
              <button 
                onClick={() => setActivePlaygroundChallenge(null)}
                className="rounded-lg border-2 border-black p-1 text-black hover:bg-neutral-100 transition cursor-pointer"
                id="close-playground-overlay"
              >
                <LucideIcon name="X" size={18} className="stroke-[2.5]" />
              </button>
            </div>

            <ChallengeView 
              challenge={activePlaygroundChallenge.challenge}
              onAnswer={handleChallengeComplete}
            />
          </div>
        </div>
      )}
    </div>
  );
}
