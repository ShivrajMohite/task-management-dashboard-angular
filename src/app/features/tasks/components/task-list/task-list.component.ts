import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TaskFormComponent } from '../task-form/task-form.component';
import { v4 as uuid } from 'uuid';
import { TaskService } from '../../../../core/services/task.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];
  filter = 'All';
  isCompletedView = false;

  constructor(
    private taskService: TaskService,
    private dialog: MatDialog,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.url.subscribe(url => {
      this.isCompletedView = url.some(segment => segment.path === 'completed');
    });

    this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  openForm(task: any = null) {
    const dialogRef = this.dialog.open(TaskFormComponent, {
      autoFocus: false,
      data: task
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (task) {
          this.taskService.updateTask({ ...task, ...result });
        } else {
          this.taskService.addTask({
            id: uuid(),
            ...result
          });
        }
      }
    });
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id);
  }

  filteredTasks() {
    if (this.isCompletedView) {
      return this.tasks.filter(t => t.status === 'Completed');
    }

    if (this.filter === 'All') return this.tasks;
    return this.tasks.filter(t => t.status === this.filter);
  }
}
