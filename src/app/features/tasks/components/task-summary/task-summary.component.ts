import { Component, Input } from '@angular/core';
import { Task } from '../../../../core/models/task.model';

@Component({
  selector: 'app-task-summary',
  templateUrl: './task-summary.component.html',
  styleUrl: './task-summary.component.scss'
})
export class TaskSummaryComponent {

  @Input() tasks: Task[] = [];

  count(status: string) {
    return this.tasks.filter(t => t.status === status).length;
  }
  
}
