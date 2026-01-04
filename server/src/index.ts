import express, { Request, Response } from "express";
import { router } from "./routes/loginRoutes";
//import bodyParser from "body-parser";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(router);

app.listen(3000, () => {
  console.log("Listening on port 3000");
});
