import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasksSubject = new BehaviorSubject<Task[]>(this.loadTasks());
  tasks$ = this.tasksSubject.asObservable();

  private saveTasks(tasks: Task[]) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  private loadTasks(): Task[] {
    return JSON.parse(localStorage.getItem('tasks') || '[]');
  }

  getTasks() {
    return this.tasksSubject.value;
  }

  addTask(task: Task) {
    const tasks = [...this.getTasks(), task];
    this.tasksSubject.next(tasks);
    this.saveTasks(tasks);
  }

  updateTask(updatedTask: Task) {
    const tasks = this.getTasks().map(t =>
      t.id === updatedTask.id ? updatedTask : t
    );
    this.tasksSubject.next(tasks);
    this.saveTasks(tasks);
  }

  deleteTask(id: string) {
    const tasks = this.getTasks().filter(t => t.id !== id);
    this.tasksSubject.next(tasks);
    this.saveTasks(tasks);
  }
  
}
