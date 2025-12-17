'use client'
import { createServer } from "miragejs";

export function makeServer() {
  return createServer({
    routes() {
      this.get("/api/todos", () => ({
        todos: [
          { id: 1, text: "React" , done: false },
          { id: 2, text: "React Router", done: false },
          { id: 3, text: "Redux", done: false },
          { id: 4, text: "Mirage", done: false },
        ],
      }));

      // Let all non-/api requests pass
      this.passthrough((req) => !req.url.startsWith("/api"));
    },
  });
}