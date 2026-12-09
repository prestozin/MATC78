import { Injectable, signal } from '@angular/core';
import { LearningProgress, Theme, ViewName } from '../../models/learning.models';

const DEFAULT_PROGRESS: LearningProgress = {
  completed: [],
  stars: 0,
  answers: {},
  unlocked: 1
};

@Injectable({ providedIn: 'root' })
export class LearningState {
  readonly progress = signal<LearningProgress>(DEFAULT_PROGRESS);
  readonly theme = signal<Theme>('light');
  readonly currentView = signal<ViewName>('home');
  readonly currentModuleId = signal(1);
  readonly currentStage = signal(0);
  readonly quizAnswers = signal<Record<number, number>>({});
  readonly quizSubmitted = signal(false);
  readonly toastMessage = signal('');
  readonly sidebarOpen = signal(false);
}