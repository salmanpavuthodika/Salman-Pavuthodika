import React from 'react';

export type ChallengeType =
  | 'better-design' // card visual comparison
  | 'alignment-fix' // clickable grid alignment error
  | 'typography-slider' // responsive line-height/letter-spacing slider
  | 'contrast-picker' // accessibility checker picking best text color
  | 'brand-font-vibes' // branding font archetype match
  | 'layout-rearrange' // simple grid arrangement picker
  | 'quiz'; // standard visual quiz

export interface Challenge {
  id: string;
  type: ChallengeType;
  question: string;
  explanation: string;
  points: number;
  
  // For 'better-design' & 'quiz'
  options?: {
    id: string;
    label?: string;
    // visual metadata to render inside choice
    visual?: React.ReactNode | {
      alignment?: 'left' | 'center' | 'right' | 'justify';
      spacing?: string;
      lineHeight?: string;
      colorBg?: string;
      colorFg?: string;
      fontSize?: string;
      hierarchyHtml?: { tag: string; text: string; sizeClass: string; colorClass: string }[];
    };
    isCorrect: boolean;
  }[];

  // For 'alignment-fix'
  alignmentItems?: {
    id: string;
    label: string;
    offset: number; // in pixels out of line
    correctLabel: string;
  }[];

  // For 'typography-slider'
  sliderConfig?: {
    min: number;
    max: number;
    step: number;
    initial: number;
    targetMin: number;
    targetMax: number;
    unit: string;
    previewText: string;
    property: 'lineHeight' | 'letterSpacing' | 'padding' | 'fontSize';
  };

  // For 'contrast-picker'
  contrastConfig?: {
    backgroundColor: string;
    sampleText: string;
    correctColor: 'dark' | 'light';
    darkColor: string;
    lightColor: string;
    darkRatio: string;
    lightRatio: string;
  };
}

export interface LessonSegment {
  id: string;
  title: string;
  content: string;
  visualType: 'hierarchy-demo' | 'color-palette' | 'spacing-ruler' | 'grid-blueprint' | 'typography-spec';
  visualData: any;
}

export interface Lesson {
  id: string;
  title: string;
  topic: 'typography' | 'color' | 'layout' | 'hierarchy' | 'spacing' | 'ux';
  description: string;
  xpReward: number;
  segments: LessonSegment[];
  challenges: Challenge[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  topic: 'typography' | 'color' | 'layout' | 'hierarchy' | 'spacing' | 'ux';
  icon: string; // Lucide icon name
  lessons: Lesson[];
}

export interface UserProgress {
  totalXp: number;
  streak: number;
  lastActive: string | null; // ISO Date
  completedLessons: string[]; // lessonIds
  completedChallenges: string[]; // challengeIds
  unlockedLevel: number;
  hearts: number; // lives (max 5)
  unlockedBadges: string[]; // badgeIds
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpThreshold?: number;
  lessonCountThreshold?: number;
  streakThreshold?: number;
}
