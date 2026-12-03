
import { Component, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoListComponent {

  @Input() tasks: Todo[] = [];

  todoService = inject(TodoService);

  editingId: number | null = null;
  editTitle: string = '';

  editTask(id: number, title: string) {
    this.editingId = id;
    this.editTitle = title;
  }

  saveEdit(id: number) {
    const title = this.editTitle.trim();

    if (title === '') {
      return;
    }

    this.todoService.editTask(id, title);
    this.editingId = null;
    this.editTitle = '';
  }

  deleteTask(id: number) {
    this.todoService.deleteTask(id);
  }

  toggleComplete(id: number) {
    this.todoService.toggleComplete(id);
  }
}
