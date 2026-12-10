import { Component } from '@angular/core';
import { LearningFacade } from './core/facades/learning.facade';
import { LearningModule, QuizQuestion } from './models/learning.models';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  isTeacher = false;
  teacherTab: 'overview' | 'content' | 'editor' | 'activities' | 'reports' | 'metrics' = 'overview';
  editingModule: LearningModule | null = null;

  constructor(readonly facade: LearningFacade) {}

  get totalActivities(): number {
    return this.facade.allModules.reduce((total, module) => total + (module.activities?.length ?? 0), 0);
  }

  // Demonstration-only class metrics. Replace with aggregated backend data when available.
  private readonly demoClassMetrics = [
    { students: 28, completed: 21, performance: 88 },
    { students: 26, completed: 18, performance: 84 },
    { students: 24, completed: 16, performance: 81 },
    { students: 22, completed: 14, performance: 86 },
    { students: 20, completed: 12, performance: 79 }
  ];

  get demoModuleMetrics() {
    return this.facade.allModules.filter(module => module.published !== false).map((module, index) => {
      const sample = this.demoClassMetrics[index % this.demoClassMetrics.length];
      const completed = Math.min(sample.completed, sample.students);
      return {
        moduleId: module.id,
        title: module.title,
        students: sample.students,
        completed,
        inProgress: sample.students - completed,
        performance: sample.performance,
        completionRate: Math.round((completed / sample.students) * 100)
      };
    });
  }

  get demoTotalStudents(): number {
    return Math.max(0, ...this.demoModuleMetrics.map(metric => metric.students));
  }

  get demoTotalEnrollments(): number {
    return this.demoModuleMetrics.reduce((total, metric) => total + metric.students, 0);
  }

  get demoTotalCompletions(): number {
    return this.demoModuleMetrics.reduce((total, metric) => total + metric.completed, 0);
  }

  get demoAveragePerformance(): number {
    const metrics = this.demoModuleMetrics;
    return metrics.length ? Math.round(metrics.reduce((total, metric) => total + metric.performance, 0) / metrics.length) : 0;
  }

  enterTeacher(): void {
    this.isTeacher = true;
    this.teacherTab = 'overview';
    this.facade.navigate('teacher');
  }

  enterStudent(): void {
    this.isTeacher = false;
    this.facade.navigate('home');
  }

  createModule(): void {
    const nextId = Math.max(0, ...this.facade.allModules.map(module => module.id)) + 1;
    this.editingModule = {
      id: nextId,
      title: '',
      tag: 'NOVO CONTEÚDO',
      description: '',
      icon: '✦',
      tone: '#e5efff',
      color: '#5988c7',
      time: '10 min',
      axis: 'Diversidade Cultural',
      grade: '1º ano',
      published: false,
      stages: [{ title: 'Nova lição', body: '', callout: '' }],
      quiz: [{ q: '', opts: ['', '', ''], a: 0, why: '' }],
      activities: [],
      resources: []
    };
    this.teacherTab = 'editor';
  }

  editModule(module: LearningModule): void {
    this.editingModule = structuredClone({
      ...module,
      axis: module.axis ?? 'Diversidade Cultural',
      grade: module.grade ?? '1º ano',
      activities: module.activities ?? [],
      resources: module.resources ?? [],
      published: module.published !== false
    });
    this.teacherTab = 'editor';
  }

  saveModule(): void {
    if (!this.editingModule) return;
    if (!this.editingModule.title.trim() || !this.editingModule.description.trim()) {
      this.facade.showToast('Preencha o título e a descrição do módulo.');
      return;
    }
    if (!this.editingModule.stages.length || !this.editingModule.quiz.length) {
      this.facade.showToast('Adicione ao menos uma lição e uma pergunta.');
      return;
    }
    if (this.editingModule.published === false && this.facade.allModules.some(module => module.id > this.editingModule!.id && module.published !== false)) {
      this.facade.showToast('Despublique os módulos seguintes primeiro para preservar a sequência.');
      return;
    }
    if (this.editingModule.published) {
      const previousDraft = this.facade.allModules.find(module => module.id > 5 && module.id < this.editingModule!.id && module.published === false);
      if (previousDraft) {
        this.facade.showToast('Publique os módulos personalizados anteriores antes deste, para manter a sequência da jornada.');
        return;
      }
    }
    this.editingModule.title = this.editingModule.title.trim();
    this.editingModule.description = this.editingModule.description.trim();
    const validStages = this.editingModule.stages.filter(stage => stage.title.trim() && stage.body.trim());
    const validQuestions = this.editingModule.quiz.filter(question =>
      question.q.trim() && question.opts.filter(option => option.trim()).length >= 2
    ).map(question => {
      const correctOption = question.opts[question.a];
      const options = question.opts.filter(option => option.trim());
      return { ...question, opts: options, a: Math.max(0, options.indexOf(correctOption)) };
    });
    if (!validStages.length || !validQuestions.length) {
      this.facade.showToast('Cada módulo precisa de uma lição completa e uma pergunta com pelo menos duas alternativas.');
      return;
    }
    this.editingModule.stages = validStages;
    this.editingModule.quiz = validQuestions;
    this.editingModule.activities = (this.editingModule.activities ?? []).filter(activity => activity.title.trim() && activity.instructions.trim());
    this.editingModule.resources = (this.editingModule.resources ?? []).filter(resource => resource.title.trim() && resource.url.trim());
    this.facade.saveModule(this.editingModule);
    this.editingModule = null;
    this.teacherTab = 'content';
  }

  cancelEditor(): void {
    this.editingModule = null;
    this.teacherTab = 'content';
  }

  addStage(): void {
    this.editingModule?.stages.push({ title: '', body: '', callout: '' });
  }

  removeStage(index: number): void {
    if (this.editingModule && this.editingModule.stages.length > 1) this.editingModule.stages.splice(index, 1);
  }

  moveStage(index: number, direction: number): void {
    if (!this.editingModule) return;
    this.moveItem(this.editingModule.stages, index, direction);
  }

  addQuestion(): void {
    this.editingModule?.quiz.push({ q: '', opts: ['', '', ''], a: 0, why: '' });
  }

  removeQuestion(index: number): void {
    if (this.editingModule && this.editingModule.quiz.length > 1) this.editingModule.quiz.splice(index, 1);
  }

  moveQuestion(index: number, direction: number): void {
    if (!this.editingModule) return;
    this.moveItem(this.editingModule.quiz, index, direction);
  }

  addOption(question: QuizQuestion): void {
    if (question.opts.length < 5) question.opts.push('');
  }

  removeOption(question: QuizQuestion, index: number): void {
    if (question.opts.length > 2) {
      question.opts.splice(index, 1);
      if (question.a >= question.opts.length) question.a = 0;
    }
  }

  addActivity(): void {
    this.editingModule?.activities?.push({
      id: this.newId(), title: '', type: 'reflection', instructions: ''
    });
  }

  removeActivity(index: number): void {
    this.editingModule?.activities?.splice(index, 1);
  }

  addResource(): void {
    this.editingModule?.resources?.push({
      id: this.newId(), title: '', type: 'link', url: ''
    });
  }

  removeResource(index: number): void {
    this.editingModule?.resources?.splice(index, 1);
  }

  togglePublication(module: LearningModule): void {
    if (module.published !== false && this.facade.allModules.some(item => item.id > module.id && item.published !== false)) {
      this.facade.showToast('Despublique os módulos seguintes primeiro para preservar a sequência.');
      return;
    }
    this.facade.saveModule({ ...module, published: module.published === false });
  }

  deleteModule(module: LearningModule): void {
    if (module.id <= 5) {
      this.facade.showToast('Os cinco módulos iniciais são parte da trilha-base e não podem ser removidos.');
      return;
    }
    if (module.published !== false || this.facade.progress().completed.includes(module.id)) {
      this.facade.showToast('Somente rascunhos ainda não iniciados podem ser excluídos.');
      return;
    }
    const lastId = Math.max(...this.facade.allModules.map(item => item.id));
    if (module.id !== lastId) {
      this.facade.showToast('Remova primeiro os módulos personalizados mais recentes.');
      return;
    }
    this.facade.deleteModule(module.id);
  }

  private moveItem<T>(items: T[], index: number, direction: number): void {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    [items[index], items[target]] = [items[target], items[index]];
  }

  private newId(): string {
    return `item-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }
}
