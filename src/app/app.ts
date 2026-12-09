import { Component } from '@angular/core';
import { LearningFacade } from './core/facades/learning.facade';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(readonly facade: LearningFacade) {}
}