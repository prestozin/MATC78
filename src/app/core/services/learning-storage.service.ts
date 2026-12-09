import { Injectable } from '@angular/core';
import { LearningProgress, Theme } from '../../models/learning.models';

const PROGRESS_KEY = 'trilha-progress';
const THEME_KEY = 'trilha-theme';

const DEFAULT_PROGRESS: LearningProgress = {
  completed: [],
  stars: 0,
  answers: {},
  unlocked: 1
};

@Injectable({ providedIn: 'root' })
export class LearningStorageService {
  loadProgress(): LearningProgress {
    try {
      const stored = localStorage.getItem(PROGRESS_KEY);
      if (!stored) return { ...DEFAULT_PROGRESS };
      const parsed = JSON.parse(stored) as Partial<LearningProgress>;
      return {
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        stars: Number(parsed.stars) || 0,
        answers: parsed.answers ?? {},
        unlocked: Math.min(5, Math.max(1, Number(parsed.unlocked) || 1))
      };
    } catch {
      return { ...DEFAULT_PROGRESS };
    }
  }

  saveProgress(progress: LearningProgress): void {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }

  loadTheme(): Theme {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  }

  saveTheme(theme: Theme): void {
    localStorage.setItem(THEME_KEY, theme);
  }
}