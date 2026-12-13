export type Theme = 'light' | 'dark';
export type ViewName = 'home' | 'journey' | 'achievements' | 'lesson' | 'teacher';
export type ModuleStatus = 'done' | 'open' | 'locked';

export interface LearningStage {
  title: string;
  body: string;
  callout?: string;
  media?: LearningResource;
  mediaQuestions?: QuizQuestion[];
  mediaQuestionStart?: number;
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  a: number;
  why: string;
}

export type LearningActivityType = 'logic' | 'reflection' | 'collaborative' | 'creative';

export interface LearningActivity {
  id: string;
  title: string;
  type: LearningActivityType;
  instructions: string;
}

export interface LearningResource {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'pdf' | 'image' | 'link';
  url: string;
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
  axis?: 'Diversidade Cultural' | 'Lógica de Programação';
  grade?: string;
  published?: boolean;
  activities?: LearningActivity[];
  resources?: LearningResource[];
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