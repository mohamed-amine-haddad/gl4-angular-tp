import { Injectable, inject, computed, signal } from '@angular/core';
import { Todo, TodoStatus } from '../model/todo';
import { LoggerService } from '../../services/logger.service';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly loggerService = inject(LoggerService);

  // Source unique de vérité, modifiable seulement ici
  private readonly _todos = signal<Todo[]>([]);
  readonly todos = this._todos.asReadonly();

  // Listes dérivées
  readonly waiting = this.byStatus('waiting');
  readonly inProgress = this.byStatus('in progress');
  readonly done = this.byStatus('done');

  /**
   *Elle permet d'ajouter un todo
   *
   * @param todo: Todo
   *
   */
  addTodo(todo: Todo): void {
    this._todos.update((todos) => [...todos, todo]);
  }

  /**
   * Permet de modifier le statut d'un todo
   *
   * @param id: string
   * @param status: TodoStatus
   *
   */
  changeStatus(id: string, status: TodoStatus): void {
    this._todos.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, status } : todo)),
    );
  }

  /**
   * Delete le todo s'il existe
   *
   * @param todo: Todo
   * @returns boolean
   * 
   */
  deleteTodo(id: string): void {
    this._todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  /**
   * Logger la liste des todos
   */
  logTodos() {
    this.loggerService.logger(this._todos());
  }

  private byStatus(status: TodoStatus) {
    return computed(() => this._todos().filter((todo) => todo.status === status));
  }
}
