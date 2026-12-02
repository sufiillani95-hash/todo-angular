import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  tasks: string[] = [];
  newTask: string = '';
  completedTasks: number[] = [];
  editingIndex: number | null = null;
  editText: string = '';

  constructor() {
    const savedTasks = localStorage.getItem('tasks');
    const savedCompleted = localStorage.getItem('completedTasks');

    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    }

    if (savedCompleted) {
      this.completedTasks = JSON.parse(savedCompleted);
    }
  }

  saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
    localStorage.setItem('completedTasks', JSON.stringify(this.completedTasks));
  }

  addTask() {
    const task = this.newTask.trim();

    if (task === '') return;

    this.tasks.push(task);
    this.newTask = '';
    this.saveToLocalStorage();
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);

    this.completedTasks = this.completedTasks
      .filter(i => i !== index)
      .map(i => i > index ? i - 1 : i);

    this.saveToLocalStorage();
  }

  editTask(index: number) {
    this.editingIndex = index;
    this.editText = this.tasks[index];
  }

  saveEdit(index: number) {
    const updatedTask = this.editText.trim();

    if (updatedTask === '') return;

    this.tasks[index] = updatedTask;
    this.editingIndex = null;
    this.editText = '';
    this.saveToLocalStorage();
  }

  toggleComplete(index: number) {
    if (this.completedTasks.includes(index)) {
      this.completedTasks = this.completedTasks.filter(i => i !== index);
    } else {
      this.completedTasks.push(index);
    }

    this.saveToLocalStorage();
  }
}