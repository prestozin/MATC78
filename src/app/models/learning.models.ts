export type Theme = 'light' | 'dark';
export type ViewName = 'home' | 'journey' | 'achievements' | 'lesson';
export type ModuleStatus = 'done' | 'open' | 'locked';

export interface LearningStage {
  title: string;
  body: string;
  callout?: string;
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  a: number;
  why: string;
}

export interface LearningModule {
  id: number;
  title: string;
  tag: string;
  description: string;
  icon: string;
  tone: string;
  color: string;
  time: string;
  stages: LearningStage[];
  quiz: QuizQuestion[];
}

export interface LearningProgress {
  completed: number[];
  stars: number;
  answers: Record<string, number>;
  unlocked: number;
}

export interface Achievement {
  icon: string;
  title: string;
  description: string;
  earned: boolean;
}