import { FetchTodosAction, DeleteTodoAction } from "./todos.ts";

export enum ActionTypes {
  fetchTodos,
  deleteTodo,
}

export type Action = FetchTodosAction | DeleteTodoAction;
