export type TodoStatus = 'waiting' | 'in progress' | 'done';

export class Todo {
  constructor(
    public readonly name = '',
    public content = '',
    public readonly status: TodoStatus = 'waiting',
    public readonly id: string = crypto.randomUUID(),
  ) {}
}
