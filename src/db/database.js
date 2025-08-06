import fs from "node:fs/promises";

const dbPath = new URL("db.json", import.meta.url);

export class Database {
  #database = {};

  constructor() {
    fs.readFile(dbPath, "utf-8")
      .then((data) => {
        this.#database = JSON.parse(data);
      })
      .catch(() => {
        this.#persist();
      });
  }

  #persist() {
    fs.writeFile(dbPath, JSON.stringify(this.#database));
  }

  insert(table, data) {
    if (Array.isArray(this.#database[table])) {
      this.#database[table].push(data);
    } else {
      this.#database[table] = [data];
    }

    this.#persist();
    return data;
  }

  select(table, query) {
    let data = this.#database[table] ?? [];

    if (query) {
      data = data.filter((item) => {
        return Object.entries(query).some(([key, value]) => {
          return item[key]?.toLowerCase().includes(value.toLowerCase());
        });
      });
    }
    return data;
  }

  update(table, id, data) {
    const taskIndex = this.#database[table].findIndex((task) => task.id === id);

    if (taskIndex > -1) {
      const updatedTask = {
        ...this.#database[table][taskIndex],
        ...data,
        updated_at: new Date().toISOString(),
      };
      this.#database[table][taskIndex] = updatedTask;
      this.#persist();
    }
  }

  delete(table, id) {
    const taskIndex = this.#database[table].findIndex((task) => task.id === id);

    if (taskIndex > -1) {
      this.#database[table].splice(taskIndex, 1);
      this.#persist();
    }
  }

  get(table, id) {
    const task = this.#database[table].find((task) => task.id === id);
    return task;
  }
}
