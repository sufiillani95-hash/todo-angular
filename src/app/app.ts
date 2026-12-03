
import { Component, inject } from '@angular/core';
import { TodoFormComponent } from './components/todo-form/todo-form';
import { TodoListComponent } from './components/todo-list/todo-list';
import { TodoService } from './services/todo';

@Component({
  selector: 'app-root',
  imports: [TodoFormComponent, TodoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  todoService = inject(TodoService);

  addTask(title: string) {
    this.todoService.addTask(title);
  }

  setFilter(filter: 'All' | 'Active' | 'Completed') {
    this.todoService.setFilter(filter);
  }
}
