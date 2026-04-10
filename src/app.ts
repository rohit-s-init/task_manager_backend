import express from "express";
import pool from "./config/db.js";
import cors from "cors"
import dotenv from "dotenv"
import router from "./router/task.router.js";

const app = express();

app.use(cors({
  origin: "*"
}));
app.use(express.json());
dotenv.config();

app.use("/tasks", router)
pool.query("SELECT 1")
  .then(() => {
    console.log("DB connected");
  })
  .catch((e) => {
    console.log("DB connection failed", e);
  });
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello World from the task manager");
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});