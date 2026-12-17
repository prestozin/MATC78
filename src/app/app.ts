import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LearningFacade } from './core/facades/learning.facade';
import { LearningModule, QuizQuestion } from './models/learning.models';

type ForumReply = { id: string; author: string; body: string; createdAt: string; role?: string };
type ForumPost = { id: string; title: string; body: string; author: string; role: string; category: string; createdAt: string; replies: ForumReply[] };
type SimulatedUser = { id: string; name: string; email: string; role: 'teacher' | 'student'; status: 'Ativo' | 'Pendente'; createdAt: string };
type SystemLog = { id: string; action: string; actor: string; email: string; profile?: string; detail: string; time: string };
type StudentProgressMetric = { id: string; name: string; email: string; completed: number; total: number; performance: number; progressPercent: number; lastActivity: string };

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  isTeacher = false;
  isAdmin = false;
  isLogin = true;
  showProfileMenu = false;
  visualMode: 'light' | 'dark' | 'contrast' = 'light';
  activeProfile: 'admin' | 'teacher' | 'student' = 'student';
  activeUserName = 'Ana Clara';
  activeUserEmail = 'ana@ediverso.edu.br';
  adminTab: 'overview' | 'users' | 'content' | 'metrics' | 'logs' = 'overview';
  forumCategory = 'Todos';
  newForumCategory = 'Geral';
  showForumFilters = false;
  showForumComposer = false;
  showUserComposer = false;
  logActionFilter = 'Todas';
  expandedModuleInsights: number | null = null;
  studentSearch = '';
  expandedStudentId: string | null = null;
  studentModuleFilter: number | null = null;
  adminTeacherStudentsId: string | null = null;
  loginRole: 'admin' | 'teacher' | 'student' = 'admin';
  loginName = '';
  loginEmail = 'admin@ediverso.edu.br';
  loginPassword = '123456';
  newUserName = '';
  newUserEmail = '';
  newUserRole: 'teacher' | 'student' = 'student';
  forumTitle = '';
  forumBody = '';
  replyInputs: Record<string, string> = {};
  forumPosts: ForumPost[] = this.loadLocal<ForumPost[]>('ediverso-forum', [
    {id:'forum-1',title:'Como trabalhar diversidade cultural em sala?',body:'Quais atividades vocês utilizam para abordar diferentes culturas de forma acolhedora com as crianças?',author:'Prof. Marina',role:'Professor',category:'Práticas pedagógicas',createdAt:'Hoje · 09:20',replies:[{id:'reply-1',author:'Prof. João',body:'Tenho utilizado rodas de conversa e histórias de diferentes regiões do Brasil.',createdAt:'Hoje · 10:05'}]},
    {id:'forum-2',title:'Compartilhando uma conquista da turma',body:'Meus alunos criaram uma sequência de comandos para ensinar um personagem a chegar até a escola. Foi muito divertido!',author:'Prof. Rafael',role:'Professor',category:'Lógica e tecnologia',createdAt:'Ontem · 15:40',replies:[]}
  ]);
  simulatedUsers: SimulatedUser[] = this.loadLocal<SimulatedUser[]>('ediverso-users', [
    {id:'teacher-1',name:'Marina Souza',email:'marina@ediverso.edu.br',role:'teacher',status:'Ativo',createdAt:'10/12/2026'},
    {id:'student-1',name:'Ana Clara',email:'ana@ediverso.edu.br',role:'student',status:'Ativo',createdAt:'10/12/2026'},
    {id:'student-2',name:'Pedro Henrique',email:'pedro@ediverso.edu.br',role:'student',status:'Ativo',createdAt:'10/12/2026'}
  ]);
  systemLogs: SystemLog[] = this.loadLocal<SystemLog[]>('ediverso-logs', [
    {id:'log-1',action:'Acesso realizado',actor:'Ana Clara',email:'ana@ediverso.edu.br',detail:'Entrou na área de aprendizagem',time:'11/12/2026 08:30'},
    {id:'log-2',action:'Módulo publicado',actor:'Marina Souza',email:'marina@ediverso.edu.br',detail:'Publicou o módulo 2 para os estudantes',time:'10/12/2026 16:12'},
    {id:'log-3',action:'Aluno cadastrado',actor:'Administrador',email:'admin@ediverso.edu.br',detail:'Cadastrou Pedro Henrique',time:'10/12/2026 14:05'}
  ]).map(log => ({...log,email:log.email ?? '',profile:log.profile ?? ''})).filter(log => !/simulad/i.test(log.action) && !/simulad/i.test(log.detail));
  private moduleOwners: Record<string, string> = this.loadLocal<Record<string,string>>('ediverso-module-owners', {});
  teacherTab: 'overview' | 'content' | 'editor' | 'activities' | 'reports' | 'metrics' = 'overview';
  editingModule: LearningModule | null = null;
  selectedModuleGrade: string | null = null;

  constructor(readonly facade: LearningFacade, private readonly sanitizer: DomSanitizer) {
    const savedMode = this.loadLocal<'light' | 'dark' | 'contrast' | null>('ediverso-visual-mode', null);
    this.visualMode = savedMode ?? (this.loadLocal<boolean>('ediverso-high-contrast', false) ? 'contrast' : this.facade.theme());
    this.applyVisualMode();
    this.ensureSampleLogs();
  }

  setVisualMode(mode: 'light' | 'dark' | 'contrast'): void {
    this.visualMode = mode;
    this.persistLocal('ediverso-visual-mode', mode);
    this.persistLocal('ediverso-high-contrast', mode === 'contrast');
    this.facade.toggleTheme(mode === 'dark' ? 'dark' : 'light');
    this.applyVisualMode();
  }

  private applyVisualMode(): void {
    document.body.dataset['theme'] = this.visualMode === 'dark' ? 'dark' : 'light';
    if (this.visualMode === 'contrast') document.body.setAttribute('data-contrast', 'high');
    else document.body.removeAttribute('data-contrast');
  }

  embeddedVideoUrl(url: string): SafeResourceUrl {
    const youtubeId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/)?.[1];
    const embedUrl = youtubeId ? `https://www.youtube-nocookie.com/embed/${youtubeId}` : url;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }

  private ensureSampleLogs(): void {
    const samples: SystemLog[] = [
      {id:'sample-log-publish',action:'Publicação no fórum',actor:'Marina Souza',email:'marina@ediverso.edu.br',profile:'Professor',detail:'Compartilhou uma proposta de atividade sobre diversidade cultural.',time:'13/12/2026 10:35'},
      {id:'sample-log-reply',action:'Resposta no fórum',actor:'João Martins',email:'joao@ediverso.edu.br',profile:'Professor',detail:'Respondeu à discussão “Como trabalhar diversidade cultural em sala?”.',time:'13/12/2026 10:22'},
      {id:'sample-log-complete',action:'Atividade concluída',actor:'Ana Clara',email:'ana@ediverso.edu.br',profile:'Aluno',detail:'Concluiu a atividade “Sequência de comandos”.',time:'13/12/2026 09:48'},
      {id:'sample-log-module',action:'Módulo concluído',actor:'Pedro Henrique',email:'pedro@ediverso.edu.br',profile:'Aluno',detail:'Concluiu o módulo “Primeiros passos na lógica”.',time:'13/12/2026 09:10'},
      {id:'sample-log-published',action:'Módulo publicado',actor:'Marina Souza',email:'marina@ediverso.edu.br',profile:'Professor',detail:'Publicou o módulo “Lógica no cotidiano” para os estudantes.',time:'12/12/2026 16:40'},
      {id:'sample-log-save',action:'Conteúdo salvo',actor:'Marina Souza',email:'marina@ediverso.edu.br',profile:'Professor',detail:'Atualizou lições e questões de avaliação do módulo “Lógica no cotidiano”.',time:'12/12/2026 15:55'}
    ];
    const existing = new Set(this.systemLogs.map(log => log.id));
    const missing = samples.filter(log => !existing.has(log.id));
    if (missing.length) {
      this.systemLogs = [...missing, ...this.systemLogs].slice(0,100);
      this.persistLocal('ediverso-logs', this.systemLogs);
    }
  }

  private loadLocal<T>(key: string, fallback: T): T {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) as T : fallback;
    } catch { return fallback; }
  }

  private persistLocal(key: string, value: unknown): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  login(): void {
    if (!this.loginEmail.trim() || !this.loginPassword.trim()) {
      this.facade.showToast('Informe seu e-mail e sua senha para continuar.');
      return;
    }
    this.loginAs('admin');
  }

  loginAs(role: 'admin' | 'teacher' | 'student'): void {
    this.activeSection = 'app';
    this.showUserComposer = false;
    this.showForumComposer = false;
    this.editingModule = null;
    this.expandedModuleInsights = null;
    this.teacherTab = 'overview';
    this.adminTab = 'overview';
    this.activeProfile = role;
    this.isAdmin = role === 'admin';
    this.isTeacher = role === 'teacher';
    this.isLogin = false;
    this.showProfileMenu = false;
    const email = this.loginEmail.trim().toLowerCase() || this.activeUserEmail;
    const registered = this.simulatedUsers.find(user => user.email.toLowerCase() === email);
    this.activeUserEmail = email;
    this.activeUserName = this.loginName.trim() || registered?.name || email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase());
    this.facade.navigate(role === 'teacher' ? 'teacher' : 'home');
    this.addLog('Acesso realizado', this.activeUserName, `Entrou no ambiente como ${this.profileLabel(role)}`);
  }

  switchProfile(role: 'admin' | 'teacher' | 'student'): void {
    this.loginEmail = role === 'teacher' ? 'marina@ediverso.edu.br' : role === 'student' ? 'ana@ediverso.edu.br' : 'admin@ediverso.edu.br';
    this.loginName = '';
    this.loginAs(role);
  }

  canViewModuleInsights(module: LearningModule): boolean {
    return this.isAdmin || (this.isTeacher && this.moduleTeacherName(module) === this.activeUserName);
  }

  logout(): void {
    this.showProfileMenu = false;
    this.isLogin = true;
    this.isAdmin = false;
    this.isTeacher = false;
    this.activeProfile = 'student';
    this.facade.navigate('home');
  }

  profileLabel(role: 'admin' | 'teacher' | 'student'): string {
    return role === 'admin' ? 'Administrador' : role === 'teacher' ? 'Professor' : 'Aluno';
  }

  openForum(): void {
    this.showProfileMenu = false;
    this.facade.navigate('home');
    this.activeSection = 'forum';
  }

  activeSection: 'app' | 'forum' = 'app';

  backToWorkspace(): void {
    this.activeSection = 'app';
    this.facade.navigate(this.isTeacher ? 'teacher' : 'home');
  }

  openUserComposer(): void {
    this.adminTab = 'users';
    this.showUserComposer = true;
  }

  addUser(): void {
    const name = this.newUserName.trim();
    const email = this.newUserEmail.trim();
    if (!name || !email || !email.includes('@')) {
      this.facade.showToast('Informe nome e e-mail válidos.');
      return;
    }
    if (!confirm(`Confirma o cadastro de ${name} como ${this.newUserRole === 'teacher' ? 'professor' : 'aluno'}?`)) return;
    const user = {id:this.newId(),name,email,role:this.newUserRole,status:'Ativo' as const,createdAt:new Date().toLocaleDateString('pt-BR')};
    this.simulatedUsers = [user, ...this.simulatedUsers];
    this.persistLocal('ediverso-users', this.simulatedUsers);
    this.addLog(this.newUserRole === 'teacher' ? 'Professor cadastrado' : 'Aluno cadastrado', this.activeUserName, name);
    this.newUserName = '';
    this.newUserEmail = '';
    this.showUserComposer = false;
    this.facade.showToast(`${this.newUserRole === 'teacher' ? 'Professor' : 'Aluno'} adicionado(a) com sucesso.`);
  }

  removeUser(userId: string): void {
    const user = this.simulatedUsers.find(item => item.id === userId);
    if (!user || !confirm(`Deseja remover ${user.name} da plataforma?`)) return;
    this.simulatedUsers = this.simulatedUsers.filter(item => item.id !== userId);
    this.persistLocal('ediverso-users', this.simulatedUsers);
    this.addLog('Usuário removido', this.activeUserName, user.name);
  }

  addLog(action: string, actor: string, detail: string, email = this.activeUserEmail): void {
    this.systemLogs = [{id:this.newId(),action,actor,email,profile:this.profileLabel(this.activeProfile),detail,time:new Date().toLocaleString('pt-BR')}, ...this.systemLogs].slice(0,100);
    this.persistLocal('ediverso-logs', this.systemLogs);
  }

  get logActionOptions(): string[] {
    return ['Todas', ...new Set(this.systemLogs.map(log => log.action))];
  }

  get filteredSystemLogs(): SystemLog[] {
    return this.logActionFilter === 'Todas' ? this.systemLogs : this.systemLogs.filter(log => log.action === this.logActionFilter);
  }

  logProfileLabel(log: SystemLog): string {
    if (log.profile) return log.profile;
    const user = this.simulatedUsers.find(item => item.email.toLowerCase() === (log.email ?? '').toLowerCase() || item.name.toLowerCase() === log.actor.toLowerCase());
    if (user) return this.profileLabel(user.role);
    if ((log.email ?? '').toLowerCase().startsWith('admin@') || /administrador/i.test(log.actor)) return 'Administrador';
    if (/prof\.?/i.test(log.actor) || /professor/i.test(log.detail)) return 'Professor';
    return 'Aluno';
  }

  get teachersFromCommunity(): SimulatedUser[] {
    const teachers = this.simulatedUsers.filter(user => user.role === 'teacher');
    const authors = this.forumPosts.flatMap(post => [
      ...(post.role === 'Professor' ? [post.author] : []),
      ...post.replies.filter(reply => reply.role === 'Professor' || /^prof\.?\s/i.test(reply.author)).map(reply => reply.author)
    ]);
    for (const [index, rawName] of authors.entries()) {
      const name = rawName.replace(/^prof\.?\s*/i, '').trim();
      if (!name || teachers.some(user => user.name.toLowerCase() === name.toLowerCase() || user.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(user.name.toLowerCase()))) continue;
      const slug = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '');
      teachers.push({id:`forum-teacher-${index}`,name,email:`${slug}@ediverso.edu.br`,role:'teacher',status:'Ativo',createdAt:'13/12/2026'});
    }
    return teachers;
  }

  get filteredTeacherStudents(): StudentProgressMetric[] {
    const query = this.studentSearch.trim().toLocaleLowerCase('pt-BR');
    return this.teacherStudentsProgress.filter(student => !query || student.name.toLocaleLowerCase('pt-BR').includes(query));
  }

  toggleStudentDetails(studentId: string): void {
    this.expandedStudentId = this.expandedStudentId === studentId ? null : studentId;
  }

  openModuleStudents(module: LearningModule): void {
    this.studentModuleFilter = module.id;
    this.studentSearch = '';
    this.expandedStudentId = null;
    this.teacherTab = 'reports';
    this.facade.navigate('teacher');
  }

  clearStudentModuleFilter(): void {
    this.studentModuleFilter = null;
    this.studentSearch = '';
  }

  toggleAdminTeacherStudents(teacherId: string): void {
    this.adminTeacherStudentsId = this.adminTeacherStudentsId === teacherId ? null : teacherId;
    this.studentSearch = '';
    this.expandedStudentId = null;
  }

  activityMetrics(module: LearningModule, activityIndex: number) {
    const base = this.moduleMetrics(module);
    const participants = Math.max(0, base.enrolled - (activityIndex % 4) * 2);
    const completionRate = Math.max(48, Math.min(98, base.completionRate - activityIndex * 4 + 6));
    const completed = Math.round(participants * completionRate / 100);
    return { participants, completed, completionRate, performance: Math.max(55, Math.min(99, base.performance - activityIndex * 3 + 4)), averageAttempts: 1 + (activityIndex % 3) };
  }

  get teacherStudentsProgress(): StudentProgressMetric[] {
    const defaultStudents = [
      {id:'student-3',name:'Lucas Santos',email:'lucas@ediverso.edu.br',role:'student' as const,status:'Ativo' as const,createdAt:'10/12/2026'},
      {id:'student-4',name:'Beatriz Oliveira',email:'beatriz@ediverso.edu.br',role:'student' as const,status:'Ativo' as const,createdAt:'10/12/2026'},
      {id:'student-5',name:'Gabriel Costa',email:'gabriel@ediverso.edu.br',role:'student' as const,status:'Ativo' as const,createdAt:'10/12/2026'}
    ];
    const students = [...this.simulatedUsers.filter(user => user.role === 'student')];
    for (const student of defaultStudents) if (!students.some(item => item.email === student.email)) students.push(student);
    const samples = [
      {completed:4,performance:92,lastActivity:'Hoje, 09:15'},
      {completed:3,performance:86,lastActivity:'Hoje, 08:40'},
      {completed:2,performance:78,lastActivity:'Ontem, 16:20'},
      {completed:1,performance:71,lastActivity:'Ontem, 14:05'},
      {completed:4,performance:95,lastActivity:'12/12/2026, 11:30'}
    ];
    const total = this.facade.studentModules.length;
    return students.map((student,index) => {
      const sample = samples[index % samples.length];
      const completed = Math.min(total, sample.completed);
      return {...student,completed,total,performance:sample.performance,progressPercent:total ? Math.round(completed / total * 100) : 0,lastActivity:sample.lastActivity};
    });
  }

  moduleTeacherName(module: LearningModule): string {
    return this.moduleOwners[String(module.id)] || 'Conteúdo institucional';
  }

  get adminTeacherMetrics() {
    return this.teachersFromCommunity.map((teacher, index) => {
      const ownedModules = this.facade.allModules.filter(module => this.moduleTeacherName(module) === teacher.name);
      const base = this.demoClassMetrics[index % this.demoClassMetrics.length];
      const enrolled = Math.max(0, base.students - index * 2);
      const passed = Math.min(enrolled, Math.round(enrolled * (base.performance / 100)));
      const failed = enrolled - passed;
      const completed = Math.min(passed, Math.round(base.completed - index));
      return { teacher, modules: ownedModules, enrolled, passed, failed, completed, passRate: enrolled ? Math.round(passed / enrolled * 100) : 0, failRate: enrolled ? Math.round(failed / enrolled * 100) : 0 };
    });
  }

  publishForumPost(): void {
    const title = this.forumTitle.trim();
    const body = this.forumBody.trim();
    if (!title || !body) { this.facade.showToast('Preencha o título e a mensagem.'); return; }
    this.forumPosts = [{id:this.newId(),title,body,author:this.activeUserName,role:this.profileLabel(this.activeProfile),category:this.newForumCategory,createdAt:new Date().toLocaleString('pt-BR'),replies:[]}, ...this.forumPosts];
    this.persistLocal('ediverso-forum', this.forumPosts);
    this.addLog('Publicação no fórum', this.activeUserName, title);
    this.forumTitle = '';
    this.forumBody = '';
    this.newForumCategory = 'Geral';
    this.showForumComposer = false;
  }

  deleteForumPost(postId: string): void {
    if (!this.isAdmin) return;
    const post = this.forumPosts.find(item => item.id === postId);
    if (!post || !confirm(`Excluir a discussão “${post.title}” e todas as respostas?`)) return;
    this.forumPosts = this.forumPosts.filter(item => item.id !== postId);
    this.persistLocal('ediverso-forum', this.forumPosts);
    this.addLog('Discussão removida', this.activeUserName, post.title);
  }

  deleteForumReply(postId: string, replyId: string): void {
    if (!this.isAdmin) return;
    const post = this.forumPosts.find(item => item.id === postId);
    const reply = post?.replies.find(item => item.id === replyId);
    if (!post || !reply || !confirm(`Excluir a resposta de ${reply.author}?`)) return;
    this.forumPosts = this.forumPosts.map(item => item.id === postId ? {...item,replies:item.replies.filter(answer => answer.id !== replyId)} : item);
    this.persistLocal('ediverso-forum', this.forumPosts);
    this.addLog('Resposta removida', this.activeUserName, `Discussão: ${post.title}`);
  }

  replyToPost(postId: string, body: string): void {
    const message = body.trim();
    if (!message) return;
    this.forumPosts = this.forumPosts.map(post => post.id === postId ? {...post,replies:[...post.replies,{id:this.newId(),author:this.activeUserName,body:message,role:this.profileLabel(this.activeProfile),createdAt:new Date().toLocaleString('pt-BR')}] } : post);
    this.persistLocal('ediverso-forum', this.forumPosts);
    this.addLog('Resposta no fórum', this.activeUserName, 'Resposta adicionada a uma discussão');
  }

  toggleModuleInsights(module: LearningModule): void {
    this.expandedModuleInsights = this.expandedModuleInsights === module.id ? null : module.id;
  }

  moduleMetrics(module: LearningModule) {
    const index = Math.max(0, this.facade.allModules.findIndex(item => item.id === module.id));
    const sample = this.demoClassMetrics[index % this.demoClassMetrics.length];
    const enrolled = sample.students;
    const passed = Math.round(enrolled * sample.performance / 100);
    const failed = enrolled - passed;
    const completed = Math.min(enrolled, sample.completed);
    return { enrolled, completed, passed, failed, performance: sample.performance, completionRate: Math.round(completed / enrolled * 100), attempts: enrolled + Math.round(enrolled * .35), averageTime: 12 + (index % 4) * 3 };
  }

  contentLogs(module: LearningModule): SystemLog[] {
    return this.systemLogs.filter(log => log.detail === module.title || log.detail.includes(module.title)).slice(0, 8);
  }

  get filteredForumPosts() {
    return this.forumCategory === 'Todos' ? this.forumPosts : this.forumPosts.filter(post => post.category === this.forumCategory);
  }

  get totalActivities(): number {
    return this.facade.allModules.reduce((total, module) => total + (module.activities?.length ?? 0), 0);
  }

  // Indicadores consolidados por professor.
  private readonly demoClassMetrics = [
    { students: 28, completed: 21, performance: 88 },
    { students: 26, completed: 18, performance: 84 },
    { students: 24, completed: 16, performance: 81 },
    { students: 22, completed: 14, performance: 86 },
    { students: 20, completed: 12, performance: 79 }
  ];

  get demoModuleMetrics() {
    return this.facade.allModules.map((module, index) => {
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

  get demoOverallCompletionRate(): number {
    const metrics = this.demoModuleMetrics;
    return metrics.length ? Math.round(metrics.reduce((total, metric) => total + metric.completionRate, 0) / metrics.length) : 0;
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
    this.activeSection = 'app';
    this.adminTab = 'overview';
    this.teacherTab = 'overview';
    this.isAdmin = false;
    this.activeProfile = 'teacher';
    this.activeUserName = 'Marina Souza';
    this.isTeacher = true;
    this.teacherTab = 'overview';
    this.facade.navigate('teacher');
  }

  enterStudent(): void {
    this.activeSection = 'app';
    this.adminTab = 'overview';
    this.teacherTab = 'overview';
    this.isAdmin = false;
    this.activeProfile = 'student';
    this.activeUserName = 'Ana Clara';
    this.isTeacher = false;
    this.facade.navigate('home');
  }

  get moduleGrades(): string[] {
    const grades = new Set(this.facade.allModules.map(module => module.grade ?? 'Ano não definido'));
    return [...grades].sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }));
  }

  get teacherGradeModules(): LearningModule[] {
    return this.facade.allModules.filter(module => module.grade === this.selectedModuleGrade);
  }

  get adminGradeModules(): LearningModule[] {
    return this.facade.allModules.filter(module => module.grade === this.selectedModuleGrade);
  }

  selectModuleGrade(grade: string): void {
    this.selectedModuleGrade = grade;
    this.expandedModuleInsights = null;
  }

  openAdminCreateModule(): void {
    this.createModule();
    this.isTeacher = false;
    this.isAdmin = true;
    this.facade.navigate('teacher');
  }

  openAdminEditModule(module: LearningModule): void {
    this.editModule(module);
    this.isTeacher = false;
    this.isAdmin = true;
    this.facade.navigate('teacher');
  }

  createModule(): void {
    if (!this.selectedModuleGrade) {
      this.facade.showToast('Selecione uma série antes de criar um módulo.');
      return;
    }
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
      grade: this.selectedModuleGrade,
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
    if (!this.isAdmin) { this.moduleOwners[String(this.editingModule.id)] = this.activeUserName; this.persistLocal('ediverso-module-owners', this.moduleOwners); }
    this.addLog('Conteúdo salvo', this.activeUserName, `${this.editingModule.title} · ${this.editingModule.activities?.length ?? 0} atividades, ${this.editingModule.stages.length} lições e ${this.editingModule.quiz.length} questões`);
    this.editingModule = null;
    this.teacherTab = 'content';
    if (this.isAdmin) this.facade.navigate('home');
  }

  cancelEditor(): void {
    this.editingModule = null;
    this.teacherTab = 'content';
    if (this.isAdmin) this.facade.navigate('home');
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
    const action = module.published === false ? 'publicar' : 'despublicar';
    if (!confirm(`Confirma ${action} o módulo “${module.title}”?`)) return;
    if (module.published !== false && this.facade.allModules.some(item => item.id > module.id && item.published !== false)) {
      this.facade.showToast('Despublique os módulos seguintes primeiro para preservar a sequência.');
      return;
    }
    this.facade.saveModule({ ...module, published: module.published === false });
    if (!this.isAdmin && !this.moduleOwners[String(module.id)]) { this.moduleOwners[String(module.id)] = this.activeUserName; this.persistLocal('ediverso-module-owners', this.moduleOwners); }
    this.addLog(module.published === false ? 'Conteúdo publicado' : 'Conteúdo despublicado', this.activeUserName, module.title);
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
    if (!confirm(`Excluir o módulo “${module.title}”? Esta ação não poderá ser desfeita.`)) return;
    this.facade.deleteModule(module.id);
    this.addLog('Conteúdo removido', this.activeUserName, module.title);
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
