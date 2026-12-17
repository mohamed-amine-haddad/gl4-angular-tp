import { Component, input, output } from '@angular/core';
import { TODO_STATUSES, Todo, TodoStatus } from '../model/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
})
export class TodoListComponent {
  readonly title = input.required<string>();
  readonly todos = input.required<Todo[]>();
  readonly color = input.required<string>();

  readonly statusChange = output<{ id: string; status: TodoStatus }>();
  readonly remove = output<Todo>();

  readonly statuses = TODO_STATUSES;

  onStatusChange(todo: Todo, event: Event): void {
    const status = (event.target as HTMLSelectElement).value as TodoStatus;
    this.statusChange.emit({ id: todo.id, status });
  }
}