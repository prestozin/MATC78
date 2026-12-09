import { computed, effect, Injectable } from '@angular/core';
import { MODULES } from '../../data/modules.data';
import { Achievement, LearningModule, ModuleStatus, Theme, ViewName } from '../../models/learning.models';
import { LearningState } from '../state/learning.state';
import { LearningStorageService } from '../services/learning-storage.service';

@Injectable({ providedIn: 'root' })
export class LearningFacade {
  readonly modules = MODULES;
  readonly progress = this.state.progress;
  readonly theme = this.state.theme;
  readonly currentView = this.state.currentView;
  readonly currentModuleId = this.state.currentModuleId;
  readonly currentStage = this.state.currentStage;
  readonly quizAnswers = this.state.quizAnswers;
  readonly quizSubmitted = this.state.quizSubmitted;
  readonly toastMessage = this.state.toastMessage;
  readonly sidebarOpen = this.state.sidebarOpen;

  readonly currentModule = computed(() => MODULES[this.currentModuleId() - 1]);
  readonly currentLearningModule = computed(() =>
    MODULES.find(module =>
      !this.progress().completed.includes(module.id) && module.id <= this.progress().unlocked
    ) ?? MODULES[MODULES.length - 1]
  );
  readonly currentLearningProgress = computed(() => {
    const module = this.currentLearningModule();
    if (this.progress().completed.includes(module.id)) return 100;
    if (this.currentModuleId() !== module.id) return 0;
    return Math.round((this.currentStage() / (module.stages.length + 1)) * 100);
  });
  readonly completedCount = computed(() => this.progress().completed.length);
  readonly progressPercent = computed(() => Math.round(this.completedCount() / MODULES.length * 100));
  readonly quizScore = computed(() => {
    const module = this.currentModule();
    const answers = this.quizAnswers();
    const correct = module.quiz.filter((question, index) => answers[index] === question.a).length;
    return Math.round(correct / module.quiz.length * 100);
  });
  readonly answeredCount = computed(() => Object.keys(this.quizAnswers()).length);
  readonly isQuizStage = computed(() => this.currentStage() === this.currentModule().stages.length);
  readonly achievements = computed<Achievement[]>(() => [
    { icon: '✺', title: 'Primeira descoberta', description: 'Conclua seu primeiro módulo', earned: this.completedCount() >= 1 },
    { icon: '♡', title: 'Parceiro do respeito', description: 'Conclua o módulo sobre convivência', earned: this.progress().completed.includes(2) },
    { icon: '⌘', title: 'Pensamento lógico', description: 'Conclua o módulo de lógica', earned: this.progress().completed.includes(3) },
    { icon: '✦', title: 'Agente de transformação', description: 'Conclua todos os módulos', earned: this.completedCount() === MODULES.length }
  ]);

  private toastTimeout?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly state: LearningState,
    private readonly storage: LearningStorageService
  ) {
    this.state.progress.set(this.storage.loadProgress());
    this.state.theme.set(this.storage.loadTheme());

    effect(() => this.storage.saveProgress(this.state.progress()));
    effect(() => {
      const theme = this.state.theme();
      this.storage.saveTheme(theme);
      document.body.dataset['theme'] = theme;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#111827' : '#f7f8fc');
    });
  }

  navigate(view: ViewName): void {
    this.state.currentView.set(view);
    this.state.sidebarOpen.set(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  continueLearning(): void {
    const next = MODULES.find(module =>
      !this.progress().completed.includes(module.id) && module.id <= this.progress().unlocked
    );
    if (next) this.openModule(next.id);
    else this.navigate('journey');
  }

  openModule(moduleId: number): void {
    if (moduleId > this.progress().unlocked && !this.progress().completed.includes(moduleId)) return;
    this.state.currentModuleId.set(moduleId);
    this.state.currentStage.set(0);
    this.state.quizAnswers.set({});
    this.state.quizSubmitted.set(false);
    this.navigate('lesson');
  }

  setStage(stage: number | 'quiz'): void {
    const module = this.currentModule();
    this.state.currentStage.set(stage === 'quiz' ? module.stages.length : stage);
  }

  previousStage(): void {
    this.state.currentStage.update(stage => Math.max(0, stage - 1));
  }

  nextStage(): void {
    if (!this.isQuizStage()) {
      this.state.currentStage.update(stage => stage + 1);
      return;
    }

    if (this.quizSubmitted()) {
      if (this.quizScore() >= 75) this.finishModule();
      else this.retryQuiz();
      return;
    }

    if (this.answeredCount() !== this.currentModule().quiz.length) {
      this.showToast('Responda a todas as perguntas antes de conferir.');
      return;
    }

    this.state.quizSubmitted.set(true);
  }

  answerQuestion(questionIndex: number, optionIndex: number): void {
    const answers = this.quizAnswers();
    if (this.quizSubmitted() || Object.prototype.hasOwnProperty.call(answers, questionIndex)) return;
    this.state.quizAnswers.set({ ...answers, [questionIndex]: optionIndex });
  }

  retryQuiz(): void {
    this.state.quizAnswers.set({});
    this.state.quizSubmitted.set(false);
  }

  finishModule(): void {
    const module = this.currentModule();
    if (this.quizScore() < 75) {
      this.retryQuiz();
      this.showToast('Revise as explicações e tente novamente. Você consegue!');
      return;
    }

    const progress = this.progress();
    if (!progress.completed.includes(module.id)) {
      this.state.progress.set({
        ...progress,
        completed: [...progress.completed, module.id],
        stars: progress.stars + 3,
        unlocked: Math.min(MODULES.length, Math.max(progress.unlocked, module.id + 1))
      });
      this.showToast('Módulo concluído! +3 estrelas conquistadas.');
    }

    this.navigate('home');
  }

  toggleTheme(theme: Theme): void {
    this.state.theme.set(theme);
  }

  toggleSidebar(): void {
    this.state.sidebarOpen.update(open => !open);
  }

  closeSidebar(): void {
    this.state.sidebarOpen.set(false);
  }

  moduleStatus(module: LearningModule): ModuleStatus {
    if (this.progress().completed.includes(module.id)) return 'done';
    return module.id <= this.progress().unlocked ? 'open' : 'locked';
  }

  isAnswered(questionIndex: number): boolean {
    return Object.prototype.hasOwnProperty.call(this.quizAnswers(), questionIndex);
  }

  isCorrect(questionIndex: number, optionIndex: number): boolean {
    return this.quizAnswers()[questionIndex] === this.currentModule().quiz[questionIndex].a && optionIndex === this.currentModule().quiz[questionIndex].a;
  }

  isWrong(questionIndex: number, optionIndex: number): boolean {
    return this.isAnswered(questionIndex)
      && this.quizAnswers()[questionIndex] === optionIndex
      && this.quizAnswers()[questionIndex] !== this.currentModule().quiz[questionIndex].a;
  }

  showToast(message: string): void {
    this.state.toastMessage.set(message);
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => this.state.toastMessage.set(''), 2600);
  }
}