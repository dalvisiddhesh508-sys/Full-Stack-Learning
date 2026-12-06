import { Component, input, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-badge',
  styleUrl: './task-badge.css',
  templateUrl: './task-badge.html',
})
export class TaskBadge {
  // badgeTypes  = signal('success')
  badgeTypes = input.required<string>();
  badgeDescription = input.required<string>();
}
