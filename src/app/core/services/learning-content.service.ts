import { Injectable, signal } from '@angular/core';
import { LearningModule } from '../../models/learning.models';
import { MODULES } from '../../data/modules.data';

const CONTENT_KEY = 'ediverso-learning-content';

@Injectable({ providedIn: 'root' })
export class LearningContentService {
  readonly modules = signal<LearningModule[]>(this.load());

  private load(): LearningModule[] {
    try {
      const stored = localStorage.getItem(CONTENT_KEY);
      if (!stored) return MODULES.map(module => ({ ...module, published: true }));
      const parsed = JSON.parse(stored) as LearningModule[];
      if (!Array.isArray(parsed) || !parsed.length) {
        return MODULES.map(module => ({ ...module, published: true }));
      }

      // Acrescenta os materiais iniciais aos conteúdos já salvos sem apagar
      // edições, atividades, progresso ou recursos cadastrados pelo professor.
      const merged = parsed.map(savedModule => {
        const seedModule = MODULES.find(module => module.id === savedModule.id);
        const seedResources = seedModule?.resources ?? [];
        const savedResources = savedModule.resources ?? [];
        const resourcesById = new Map(seedResources.map(resource => [resource.id, resource]));
        savedResources.forEach(resource => resourcesById.set(resource.id, resource));
        return {
          ...savedModule,
          resources: [...resourcesById.values()]
        };
      });

      localStorage.setItem(CONTENT_KEY, JSON.stringify(merged));
      return merged;
    } catch {
      return MODULES.map(module => ({ ...module, published: true }));
    }
  }

  save(modules: LearningModule[]): void {
    this.modules.set(modules);
    localStorage.setItem(CONTENT_KEY, JSON.stringify(modules));
  }

  upsert(module: LearningModule): void {
    const modules = this.modules();
    const exists = modules.some(item => item.id === module.id);
    this.save(exists
      ? modules.map(item => item.id === module.id ? structuredClone(module) : item)
      : [...modules, structuredClone(module)]);
  }

  remove(moduleId: number): void {
    this.save(this.modules().filter(module => module.id !== moduleId));
  }
}
