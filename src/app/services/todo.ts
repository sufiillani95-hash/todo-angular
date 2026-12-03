
import { Injectable, signal, computed } from '@angular/core';
import { Todo, TodoFilter } from '../models/todo.model';
import { TodoAsync } from './todo-async';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
      todoAsync = new TodoAsync();

      async testAsync() {
  const message = await this.todoAsync.showMessage();
  console.log(message);
}

  tasks = signal<Todo[]>([]);

  filter = signal<TodoFilter>('All');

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
    this.testAsync();
    
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
      this.tasks.set(JSON.parse(savedTasks));
    }
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks()));
  }

  addTask(title: string) {
    const newTask: Todo = {
      id: Date.now(),
      title: title,
      completed: false,
      createdAt: new Date()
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

  setFilter(filter: TodoFilter) {
    this.filter.set(filter);
  }
}
