
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css'
})
export class TodoFormComponent {

  taskTitle: string = '';

  @Output() taskAdded = new EventEmitter<string>();

  addTask() {
    const title = this.taskTitle.trim();

    if (title === '') {
      return;
    }

    this.taskAdded.emit(title);
    this.taskTitle = '';
  }
}
