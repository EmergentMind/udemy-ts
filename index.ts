//IMPORTANT use `npx tsx index.ts` instead of `ts-node index.ts` whenever
//the videos say to use the latter

import axios from "axios";

const url = "https://jsonplaceholder.typicode.com/todos/1";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

axios.get(url).then((response) => {
  const todo = response.data as Todo;

  const id = todo.id;
  const title = todo.title;
  const completed = todo.completed;

  logTodo(id, title, completed);
});

const logTodo = (id: number, title: string, completed: boolean) => {
  console.log(`
                The Todo with ID: ${id}
                Has a title of: ${title}
                Is it completed? ${completed}
                `);
};
