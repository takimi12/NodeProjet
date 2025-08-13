import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import apiV1 from "./routes/v1";
import bodyParser from "body-parser";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json({ limit: "1mb", type: "application/json" }));
app.use(bodyParser.urlencoded({ limit: "1mb", extended: true }));

app.use(bodyParser.json());

app.use("/api/v1", apiV1);

app.use((req, res, next) => {
  res.status(404).send("<h1>Not found</h1>");
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});