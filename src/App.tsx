import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HomeProgressMap from './components/HomeProgressMap';
import ChallengesHub from './components/ChallengesHub';
import ProgressAchievements from './components/ProgressAchievements';
import ProfileView from './components/ProfileView';
import ActiveLessonFlow from './components/ActiveLessonFlow';
import LoginScreen from './components/LoginScreen';
import { MODULES } from './data/lessons';
import { UserProgress, Lesson } from './types';
import { audio } from './utils/audio';

const STORAGE_KEY = 'design_amigo_progress';
const PROFILE_NAME_KEY = 'design_amigo_username';
const PROFILE_ROLE_KEY = 'design_amigo_userrole';
const MUTE_STATE_KEY = 'design_amigo_muted';
const LOGGED_IN_KEY = 'design_amigo_logged_in';

const INITIAL_PROGRESS: UserProgress = {
  totalXp: 0,
  streak: 1, // Fresh install starts with a motivating 1-day active streak
  lastActive: null,
  completedLessons: [],
  completedChallenges: [],
  unlockedLevel: 1,
  hearts: 5,
  unlockedBadges: []
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [userName, setUserName] = useState<string>('Guest Designer');
  const [userRole, setUserRole] = useState<string>('Junior UI/UX Medic');
  const [currentTab, setTab] = useState<string>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Synchronize on mount
  useEffect(() => {
    // Progress
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProgress(parsed);
      } catch {
        setProgress(INITIAL_PROGRESS);
      }
    } else {
      setProgress(INITIAL_PROGRESS);
    }

    // Name
    const savedName = localStorage.getItem(PROFILE_NAME_KEY);
    if (savedName) setUserName(savedName);
    else setUserName('Design Amigo');

    // Role
    const savedRole = localStorage.getItem(PROFILE_ROLE_KEY);
    if (savedRole) setUserRole(savedRole);
    else setUserRole('Junior UI/UX Medic');

    // Login status
    const savedLogin = localStorage.getItem(LOGGED_IN_KEY);
    if (savedLogin === 'true') {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }

    // Muted
    const savedMute = localStorage.getItem(MUTE_STATE_KEY);
    if (savedMute) {
      const parsedMute = savedMute === 'true';
      setIsMuted(parsedMute);
      if (parsedMute) {
        audio.toggleMute();
      }
    }
  }, []);

  // Save changes wrapper
  const saveProgressState = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
  };

  const handleUpdateName = (name: string) => {
    setUserName(name);
    localStorage.setItem(PROFILE_NAME_KEY, name);
  };

  const handleUpdateRole = (role: string) => {
    setUserRole(role);
    localStorage.setItem(PROFILE_ROLE_KEY, role);
  };

  const handleLoginSuccess = (name: string, role: string) => {
    setUserName(name);
    setUserRole(role);
    setIsLoggedIn(true);
    localStorage.setItem(PROFILE_NAME_KEY, name);
    localStorage.setItem(PROFILE_ROLE_KEY, role);
    localStorage.setItem(LOGGED_IN_KEY, 'true');
    audio.playCorrect();
  };

  const handleMuteToggle = () => {
    const muted = audio.toggleMute();
    setIsMuted(muted);
    localStorage.setItem(MUTE_STATE_KEY, String(muted));
  };

  const handleRefillHearts = () => {
    const updated = {
      ...progress,
      hearts: 5
    };
    saveProgressState(updated);
  };

  const handleHeartLost = () => {
    const updated = {
      ...progress,
      hearts: Math.max(0, progress.hearts - 1)
    };
    saveProgressState(updated);
  };

  const handleResetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PROFILE_NAME_KEY);
    localStorage.removeItem(PROFILE_ROLE_KEY);
    localStorage.removeItem(LOGGED_IN_KEY);
    setUserName('Design Amigo');
    setUserRole('Junior UI/UX Medic');
    setProgress(INITIAL_PROGRESS);
    setTab('home');
    setActiveLesson(null);
    setIsLoggedIn(false);
    audio.playCompletion(); // happy chime for fresh start
  };

  // Triggered when a lesson block completes
  const handleLessonCompleted = (lessonId: string, xpEarned: number, startNext: boolean = false) => {
    // 1. Mark lesson as completed
    const alreadyDone = progress.completedLessons.includes(lessonId);
    const updatedCompleted = alreadyDone
      ? progress.completedLessons
      : [...progress.completedLessons, lessonId];

    // 2. Adjust level unlocking heuristics
    let currentLevel = progress.unlockedLevel;
    if (updatedCompleted.length >= 3) currentLevel = 2;
    if (updatedCompleted.length >= 6) currentLevel = 3;

    // 3. Keep streak rolling
    let activeStreak = progress.streak;
    const nowStr = new Date().toDateString();
    
    if (progress.lastActive !== nowStr) {
      if (progress.lastActive) {
        const lastDate = new Date(progress.lastActive);
        const dayDifference = Math.floor((Date.now() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        if (dayDifference === 1) {
          activeStreak += 1; // increase consecutive daily streak!
        } else if (dayDifference > 1) {
          activeStreak = 1; // broken streak refills to 1
        }
      } else {
        activeStreak = 1; // fallback
      }
    }

    const updated = {
      ...progress,
      totalXp: progress.totalXp + xpEarned,
      completedLessons: updatedCompleted,
      unlockedLevel: currentLevel,
      lastActive: nowStr,
      streak: activeStreak
    };

    saveProgressState(updated);

    if (startNext) {
      const allLessons = MODULES.flatMap((m) => m.lessons);
      const currentIdx = allLessons.findIndex((l) => l.id === lessonId);
      if (currentIdx !== -1 && currentIdx < allLessons.length - 1) {
        const nextLesson = allLessons[currentIdx + 1];
        if (updated.hearts <= 0) {
          alert("Out of design lives! Please refill them on your Designer ID or Profile tab first.");
          setActiveLesson(null);
        } else {
          setActiveLesson(nextLesson);
        }
      } else {
        setActiveLesson(null);
      }
    } else {
      setActiveLesson(null);
    }
  };

  // Conditional Rendering of Authenticator checkpoint
  if (!isLoggedIn) {
    return (
      <LoginScreen
        onLoginSuccess={handleLoginSuccess}
        savedName={userName}
        savedRole={userRole}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] pb-16 md:pb-0" id="main-app-shell">
      {/* Dynamic Header & Sidebar Layout */}
      {!activeLesson && (
        <Navigation
          currentTab={currentTab}
          setTab={setTab}
          xp={progress.totalXp}
          streak={progress.streak}
          hearts={progress.hearts}
          isMuted={isMuted}
          toggleMute={handleMuteToggle}
        />
      )}

      {/* Primary body section */}
      <div className={`mx-auto max-w-5xl px-4 py-8 ${activeLesson ? '' : 'md:pl-72'}`}>
        {activeLesson ? (
          /* Locked active full-screen simulator */
          <ActiveLessonFlow
            key={activeLesson.id}
            lesson={activeLesson}
            hearts={progress.hearts}
            onHeartLost={handleHeartLost}
            onLessonCompleted={handleLessonCompleted}
            onClose={() => setActiveLesson(null)}
            onRefillHearts={handleRefillHearts}
          />
        ) : (
          /* Normal tab switching stage */
          <div id="active-tab-container">
            {currentTab === 'home' && (
              <HomeProgressMap
                modules={MODULES}
                progress={progress}
                onStartLesson={(lesson) => {
                  if (progress.hearts <= 0) {
                    alert("Out of design lives! Please refill them on your Designer ID or Profile tab first.");
                  } else {
                    setActiveLesson(lesson);
                  }
                }}
              />
            )}

            {currentTab === 'challenges' && (
              <ChallengesHub
                onEarnXp={(amount) => {
                  const updated = {
                    ...progress,
                    totalXp: progress.totalXp + amount
                  };
                  saveProgressState(updated);
                }}
                onHeartLost={handleHeartLost}
                hearts={progress.hearts}
              />
            )}

            {currentTab === 'progress' && (
              <ProgressAchievements
                progress={progress}
                modules={MODULES}
              />
            )}

            {currentTab === 'profile' && (
              <ProfileView
                progress={progress}
                userName={userName}
                userRole={userRole}
                onUpdateName={handleUpdateName}
                onUpdateRole={handleUpdateRole}
                onRefillHearts={handleRefillHearts}
                onResetProgress={handleResetProgress}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
