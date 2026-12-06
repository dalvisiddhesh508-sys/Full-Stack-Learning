import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskBadge } from './common/component/task-badge/task-badge';
import { AgeValidation } from './common/AgeValidation/age-validation';

@Component({
  imports: [RouterOutlet, TaskBadge ,AgeValidation],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular');
}
