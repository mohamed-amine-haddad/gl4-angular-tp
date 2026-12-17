import { Component, inject, computed, signal } from '@angular/core';
import { Todo } from '../model/todo';
import { TodoService } from '../service/todo.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-todo',
    templateUrl: './todo.component.html',
    styleUrls: ['./todo.component.css'],
    imports: [FormsModule]
})
export class TodoComponent {
  private readonly todoService = inject(TodoService);

  readonly todos = this.todoService.todos;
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

  deleteTodo(todo: Todo): void {
  this.todoService.deleteTodo(todo.id);
  }
}
