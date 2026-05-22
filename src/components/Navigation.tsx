import React from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';

interface NavigationProps {
  currentTab: string;
  setTab: (tab: string) => void;
  xp: number;
  streak: number;
  hearts: number;
  isMuted: boolean;
  toggleMute: () => void;
}

export default function Navigation({
  currentTab,
  setTab,
  xp,
  streak,
  hearts,
  isMuted,
  toggleMute
}: NavigationProps) {
  const tabs = [
    { id: 'home', label: 'Learn Path', icon: 'Compass' },
    { id: 'challenges', label: 'Playground', icon: 'Sparkles' },
    { id: 'progress', label: 'Achievements', icon: 'Award' },
    { id: 'profile', label: 'Designer ID', icon: 'User' },
  ];

  return (
    <>
      {/* Horizontal Header for Quick Stats on mobile & desktop */}
      <header className="sticky top-0 z-40 w-full border-b-[3px] border-black bg-white py-3.5 px-4" id="app-header-container">
        <div className="mx-auto flex h-10 max-w-5xl items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" id="brand-logo-trigger" onClick={() => setTab('home')}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-black bg-[#1ABCFE] text-black font-black text-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              A
            </div>
            <div className="hidden sm:block">
              <span className="font-black text-neutral-950 tracking-tight text-base uppercase">Design Amigo</span>
              <span className="ml-2 rounded border border-black bg-[#FFDE4D] px-1.5 py-0.5 text-[9px] font-black tracking-widest text-black uppercase">Beta</span>
            </div>
          </div>

          {/* Duolingo style status bar */}
          <div className="flex items-center gap-3" id="navigation-top-stats">
            
            {/* Streak */}
            <div className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#FFEDE0] px-3 py-1 font-black text-orange-600 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" title="Daily Streak">
              <LucideIcon name="Flame" className="fill-orange-500 stroke-black text-orange-600 animate-pulse" size={15} />
              <span className="text-xs font-black text-black tracking-tight">{streak}d</span>
            </div>

            {/* XP */}
            <div className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#E5F9FF] px-3 py-1 font-black text-indigo-600 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" title="Accumulated XP">
              <LucideIcon name="Crown" className="fill-[#FFDE4D] stroke-black text-black" size={15} />
              <span className="text-xs font-black text-black tracking-tight">{xp} XP</span>
            </div>

            {/* Hearts */}
            <div className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#FFE1E6] px-3 py-1 font-black text-rose-600 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" title="Design Lives">
              <LucideIcon name="Heart" className="fill-rose-500 stroke-black text-rose-600" size={15} />
              <span className="text-xs font-black text-black tracking-tight">{hearts}</span>
            </div>

            <div className="h-6 w-[2px] bg-black mx-1 hidden sm:block"></div>

            {/* Mute toggle */}
            <button
              onClick={toggleMute}
              className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black bg-white text-black hover:bg-neutral-100 transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
              title={isMuted ? "Unmute sound effects" : "Mute sound effects"}
              id="sound-mute-btn"
            >
              <LucideIcon name={isMuted ? "VolumeX" : "Volume2"} className="text-black stroke-[2.5]" size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Navigation Sidebar (visible at md: block grids) */}
      <aside className="fixed bottom-0 top-[73px] left-0 hidden w-64 border-r-[3px] border-black bg-white p-5 md:block" id="app-desktop-sidebar">
        <div className="flex h-full flex-col justify-between">
          <div className="space-y-4">
            <p className="px-2 text-[10px] font-black tracking-widest text-[#FF6363] uppercase bg-[#FFEDED] border border-black rounded inline-block">Interactive Path</p>
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const isActive = currentTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setTab(tab.id)}
                    className={`group relative flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-black transition-all border-2 border-black cursor-pointer ${
                      isActive
                        ? 'bg-[#1ABCFE] text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-white text-neutral-700 hover:bg-neutral-50 shadow-[1px_1px_0px_0px_rgba(0,0,0,0.5)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                    }`}
                    id={`sidebar-tab-${tab.id}`}
                  >
                    <LucideIcon
                      name={tab.icon}
                      className="text-black stroke-[2.5]"
                      size={18}
                    />
                    <span className="uppercase tracking-wider text-xs">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick tip box */}
          <div className="rounded-xl border-[3px] border-black bg-[#FFDE4D] p-4 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-8" id="sidebar-designer-quote">
            <span className="text-[9px] font-black tracking-widest text-neutral-900 uppercase border border-black bg-white px-1.5 py-0.5 rounded">DESIGN RULE</span>
            <p className="mt-2 text-xs font-bold leading-relaxed">
              "White space is not wasted space. It is a fundamental layout driver that creates reading rhythm."
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Sticky Bottom Navigation (hidden on desktop) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-[65px] items-center justify-around border-t-[3px] border-black bg-white pb-safe px-2 md:hidden" id="app-mobile-nav">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={`flex flex-col items-center justify-center rounded-lg py-1 px-3.5 text-center transition-all cursor-pointer ${
                isActive ? 'text-black font-black bg-[#E5F9FF] border border-black' : 'text-neutral-500 hover:text-black font-bold'
              }`}
              id={`mobile-tab-${tab.id}`}
            >
              <LucideIcon
                name={tab.icon}
                className={`transition-colors text-black stroke-[2] ${isActive ? 'scale-110' : ''}`}
                size={18}
              />
              <span className="mt-1 text-[9px] font-black tracking-normal uppercase">{tab.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
