import { Component, inject, computed, signal } from '@angular/core';
import { Todo, TodoStatus } from '../model/todo';
import { TodoService } from '../service/todo.service';
import { FormsModule } from '@angular/forms';
import {TodoListComponent} from "../todo-list/todo-list.component";


@Component({
    selector: 'app-todo',
    templateUrl: './todo.component.html',
    styleUrls: ['./todo.component.css'],
    imports: [FormsModule, TodoListComponent]
})
export class TodoComponent {
  private readonly todoService = inject(TodoService);

  readonly waiting = this.todoService.waiting;
  readonly inProgress = this.todoService.inProgress;
  readonly done = this.todoService.done;
  readonly name = signal('');
  readonly content = signal('');
  readonly canAdd = computed(
    () => !!this.name().trim() && !!this.content().trim(),
  );

  addTodo(): void {
    if (!this.canAdd()) return;
    this.todoService.addTodo(new Todo(this.name().trim(), this.content().trim()));
    this.name.set('');
    this.content.set('');
  }

  changeStatus({ id, status }: { id: string; status: TodoStatus }): void {
  this.todoService.changeStatus(id, status);
  }
  
  deleteTodo(todo: Todo): void {
  this.todoService.deleteTodo(todo.id);
  }
}
