//IMPORTANT use `npx tsx index.ts` instead of `ts-node index.ts` whenever
//the videos say to use the latter
import axios from "axios";

const url = "https://jsonplaceholder.typicode.com/todos/1";

axios.get(url).then((response) => {
  console.log(response.data);
});
