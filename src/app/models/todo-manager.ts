
import { Todo } from './todo.model';

export class TodoManager {

  public managerName: string = 'Todo Manager';

  private totalTasks: number = 0;

  protected status: string = 'Active';

  constructor(public name: string) {
    this.totalTasks = 0;
  }

  displayTodo(todo: Todo): string {
    return todo.title;
  }

  getManagerName(): string {
    return this.name;
  }

  addTaskCount() {
    this.totalTasks++;
  }

  getTaskCount(): number {
    return this.totalTasks;
  }
}
export class SpecialTodoManager extends TodoManager {

  showStatus(): string {
    return this.status;
  }

}