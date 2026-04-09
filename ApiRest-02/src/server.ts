import "source-map-support/register";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { taskRouter } from "./routes/tasks";
import errorHandler from "./middeleware/errorHandler";

const app = express();

// Middelware
app.use(cors()); // Aceptar solicitudes de los navegadores
app.use(morgan("tiny")); // Registrar las solicitudes que llegan a la aplicación

app.use(express.json());

app.use("/tasks", taskRouter);

app.use(errorHandler);

export default app;
