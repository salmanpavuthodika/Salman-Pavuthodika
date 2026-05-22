import React, { useState } from 'react';
import { UserProgress } from '../types';
import LucideIcon from './LucideIcon';
import { audio } from '../utils/audio';

interface ProfileViewProps {
  progress: UserProgress;
  onUpdateName: (name: string) => void;
  onUpdateRole: (role: string) => void;
  onRefillHearts: () => void;
  onResetProgress: () => void;
  userName: string;
  userRole: string;
}

export default function ProfileView({
  progress,
  onUpdateName,
  onUpdateRole,
  onRefillHearts,
  onResetProgress,
  userName,
  userRole
}: ProfileViewProps) {
  const [editing, setEditing] = useState<boolean>(false);
  const [tempName, setTempName] = useState<string>(userName);
  const [tempRole, setTempRole] = useState<string>(userRole);

  const rolesCatalog = [
    'Junior UI/UX Medic',
    'Typography Enthusiast',
    'Grid Alignment Critic',
    'Spacing Specialist',
    'Design Hobbyist',
    'Full-Stack Design Wizard'
  ];

  const handleSave = () => {
    onUpdateName(tempName || 'Creative Learner');
    onUpdateRole(tempRole);
    setEditing(false);
    audio.playCorrect();
  };

  const handleHeartRefillClick = () => {
    if (progress.hearts >= 5) {
      alert("Your design lives are already filled up (5/5 hearts)!");
      return;
    }
    onRefillHearts();
    audio.playCorrect();
  };

  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);

  const handleResetClick = () => {
    setShowResetConfirm(true);
  };

  const handleConfirmReset = () => {
    onResetProgress();
    setShowResetConfirm(false);
  };

  const handleCancelReset = () => {
    setShowResetConfirm(false);
  };

  return (
    <div className="pb-24 space-y-8" id="profile-stage-panel">
      {/* Page Header */}
      <div>
        <span className="text-[10px] font-black uppercase tracking-widest text-[#FF6363] border-2 border-black bg-[#FFEDED] px-2.5 py-1 rounded inline-block">DESIGNER BADGE CARD</span>
        <h1 className="text-3xl font-black tracking-tight text-neutral-950 mt-4 uppercase leading-none">Designer ID</h1>
        <p className="mt-3 text-xs text-neutral-700 font-bold leading-relaxed max-w-lg">
          Personalize your Design Amigo membership card. Choose your core specialization and manage your applet diagnostics.
        </p>
      </div>

      {/* Decorative ID Card Badge */}
      <div className="relative rounded-3xl border-[3px] border-black bg-white p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]" id="designer-id-card-element">
        {/* Holographic header accent */}
        <div className="absolute top-0 left-0 right-0 h-3.5 bg-gradient-to-r from-[#1ABCFE] via-[#FFDE4D] to-[#00E5A3] border-b-2 border-black rounded-t-2xl" />
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mt-6">
          
          {/* Avatar and Info */}
          <div className="flex items-start gap-4">
            {/* Avatar circle */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[#E2DEFF] text-black font-black text-xl select-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {userName.substring(0, 2).toUpperCase()}
            </div>

            <div>
              {editing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    placeholder="Enter name"
                    className="rounded-lg border-2 border-black px-3 py-1.5 text-xs font-black text-neutral-950 focus:outline-none focus:ring-2 focus:ring-[#1ABCFE] block w-full bg-white"
                    maxLength={24}
                    id="edit-profile-name"
                  />
                  <select
                    value={tempRole}
                    onChange={(e) => setTempRole(e.target.value)}
                    className="rounded-lg border-2 border-black px-3 py-1.5 text-xs font-black text-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#1ABCFE] block w-full bg-white"
                    id="edit-profile-role"
                  >
                    {rolesCatalog.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-black text-neutral-950 uppercase leading-none">
                    {userName}
                  </h3>
                  <p className="text-xs text-black font-black uppercase mt-1.5 bg-[#E5F9FF] border border-black px-2 py-0.5 rounded inline-block">
                    {userRole}
                  </p>
                  <p className="text-[10px] text-neutral-500 font-bold mt-1.5">
                    ID: AMIGO-{progress.totalXp}-MEDIC
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Edit toggle btn */}
          <div>
            {editing ? (
              <div className="flex gap-2">
                <button
                  onClick={() => setEditing(false)}
                  className="rounded-lg border-2 border-black bg-white px-3 py-1.5 text-[11px] font-black uppercase text-neutral-700 hover:bg-neutral-50 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  id="cancel-edit-profile-btn"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="rounded-lg border-2 border-black bg-[#00E5A3] px-3 py-1.5 text-[11px] font-black uppercase text-black hover:translate-y-[-1px] cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  id="save-edit-profile-btn"
                >
                  Save Badge
                </button>
              </div>
            ) : (
              <button
                onClick={() => setEditing(true)}
                className="rounded-lg border-2 border-black bg-white px-3.5 py-1.5 text-[11px] font-black uppercase text-neutral-800 hover:bg-[#F9FAFB] hover:translate-y-[-1px] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-[0px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
                id="edit-profile-trigger"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Card stats */}
        <div className="mt-8 grid grid-cols-3 gap-2 border-t-2 border-black pt-6 text-center" id="designer-id-stats-sub">
          <div>
            <span className="text-[9px] font-black text-[#FF6363] uppercase tracking-widest block">Accumulated</span>
            <span className="text-lg font-black text-neutral-950">{progress.totalXp} XP</span>
          </div>
          <div className="border-x-2 border-black">
            <span className="text-[9px] font-black text-[#1ABCFE] uppercase tracking-widest block">Lessons Done</span>
            <span className="text-lg font-black text-neutral-950">{progress.completedLessons.length}</span>
          </div>
          <div>
            <span className="text-[9px] font-black text-[#00E5A3] uppercase tracking-widest block">Streak Day</span>
            <span className="text-lg font-black text-neutral-950">{progress.streak}d</span>
          </div>
        </div>
      </div>

      {/* Heart Refill Station */}
      <div className="rounded-2xl border-[3px] border-black bg-white p-5 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]" id="lives-refill-station">
        <div>
          <h2 className="text-base font-black header uppercase text-neutral-950 leading-none">Energy Station</h2>
          <p className="text-xs text-neutral-600 font-bold mt-1">Run out of lives during a dynamic slider calibration? No worries—replenish them instantly here for free.</p>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between bg-[#F8FAFC] p-4 rounded-xl border-2 border-black gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-[#FFE1E6] text-black">
              <LucideIcon name="Heart" className="fill-rose-500 text-rose-600" size={20} />
            </div>
            <div>
              <span className="text-xs font-black uppercase text-neutral-950 block">Design Energy</span>
              <span className="text-xs text-neutral-500 font-extrabold italic">{progress.hearts} / 5 Hearts available</span>
            </div>
          </div>

          <button
            onClick={handleHeartRefillClick}
            disabled={progress.hearts >= 5}
            className={`rounded-xl px-4 py-2.5 text-xs font-black uppercase transition-all border-[3px] border-black ${
              progress.hearts >= 5
                ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none'
                : 'bg-[#00E5A3] text-black hover:bg-[#10F5B3] hover:translate-x-[-1px] hover:translate-y-[-1px] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-[0px] active:translate-y-[0px] cursor-pointer'
            }`}
            id="refill-hearts-action"
          >
            Refill Energy
          </button>
        </div>
      </div>

      {/* Troubleshooting Zone */}
      <div className="rounded-2xl border-[3px] border-black bg-[#FFEDE0] p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" id="profile-danger-zone">
        <h3 className="text-sm font-black text-red-950 uppercase tracking-tight">Troubleshooting & Cache Zone</h3>
        <p className="mt-1 text-xs text-neutral-800 font-bold">Re-initialize progress metrics to restart the game from scratch.</p>
        
        {!showResetConfirm ? (
          <button
            onClick={handleResetClick}
            className="mt-4 rounded-xl border-2 border-black bg-red-100 hover:bg-red-200 px-4 py-2 text-xs font-black text-red-800 uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all cursor-pointer"
            id="system-factory-reset-btn"
          >
            Reset All Progress
          </button>
        ) : (
          <div className="mt-4 p-4 rounded-xl bg-white border-2 border-black space-y-3" id="confirm-reset-box">
            <p className="text-xs font-black uppercase text-red-800 flex items-center gap-1.5 leading-tight">
              <LucideIcon name="AlertTriangle" size={14} className="stroke-[3]" />
              <span>Are you absolutely sure? This will delete all progress!</span>
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={handleConfirmReset}
                className="rounded-lg border-2 border-black bg-red-600 hover:bg-red-700 text-white px-3.5 py-2 text-[10px] font-black uppercase shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] transition-all cursor-pointer"
                id="reset-destroy-btn"
              >
                Yes, Start Fresh
              </button>
              <button
                onClick={handleCancelReset}
                className="rounded-lg border-2 border-black bg-neutral-100 hover:bg-neutral-200 text-neutral-800 px-3.5 py-2 text-[10px] font-black uppercase shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] transition-all cursor-pointer"
                id="reset-cancel-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
