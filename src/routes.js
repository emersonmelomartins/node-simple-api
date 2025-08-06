import { randomUUID } from "node:crypto";
import { Database } from "./db/database.js";
import { validateTask } from "./middlewares/validate-task.js";
import { buildRoutePath } from "./utils/build-route-path.js";

const database = new Database();
const TASKS = "tasks";

export const routes = [
  {
    method: "POST",
    path: buildRoutePath(`/${TASKS}`),
    handler: (req, res) => {
      const error = validateTask(req, res);
      if (error) return res.writeHead(400).end(error);

      const { title, description } = req.body;

      const task = {
        id: randomUUID(),
        title,
        description,
        created_at: new Date().toISOString(),
        completed_at: null,
        updated_at: null,
      };

      database.insert(TASKS, task);
      return res.writeHead(204).end();
    },
  },
  {
    method: "GET",
    path: buildRoutePath(`/${TASKS}`),
    handler: (req, res) => {
      const { query } = req;

      const tasks = database.select(TASKS, query);
      return res.writeHead(200).end(JSON.stringify(tasks));
    },
  },
  {
    method: "PUT",
    path: buildRoutePath(`/${TASKS}/:id`),
    handler: (req, res) => {
      const { id } = req.params;
      const task = database.get(TASKS, id);
      if (!task) {
        return res.writeHead(404).end("Tarefa não encontrada.");
      }

      const error = validateTask(req, res);
      if (error) return res.writeHead(400).end(error);

      const { title, description } = req.body;
      const data = { title, description };

      database.update(TASKS, id, data);
      return res.writeHead(204).end();
    },
  },
  {
    method: "DELETE",
    path: buildRoutePath(`/${TASKS}/:id`),
    handler: (req, res) => {
      const { id } = req.params;
      const task = database.get(TASKS, id);
      if (!task) {
        return res.writeHead(404).end("Tarefa não encontrada.");
      }

      database.delete(TASKS, id);
      return res.writeHead(204).end();
    },
  },
];
