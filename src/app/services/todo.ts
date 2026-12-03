
import { Injectable, signal, computed } from '@angular/core';

export interface TodoTask {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  tasks = signal<TodoTask[]>([]);

  filter = signal<'All' | 'Active' | 'Completed'>('All');

  filteredTasks = computed(() => {
    const currentFilter = this.filter();

    if (currentFilter === 'Active') {
      return this.tasks().filter(task => !task.completed);
    }

    if (currentFilter === 'Completed') {
      return this.tasks().filter(task => task.completed);
    }

    return this.tasks();
  });

  constructor() {
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
      this.tasks.set(JSON.parse(savedTasks));
    }
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks()));
  }

  addTask(title: string) {
    const newTask: TodoTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    this.tasks.update(tasks => [...tasks, newTask]);
    this.saveTasks();
  }

  deleteTask(id: number) {
    this.tasks.update(tasks =>
      tasks.filter(task => task.id !== id)
    );

    this.saveTasks();
  }

  editTask(id: number, newTitle: string) {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );

    this.saveTasks();
  }

  toggleComplete(id: number) {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );

    this.saveTasks();
  }

  setFilter(filter: 'All' | 'Active' | 'Completed') {
    this.filter.set(filter);
  }
}
