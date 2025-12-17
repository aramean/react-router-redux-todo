'use client'
import { createServer } from "miragejs";

export function makeServer() {
  return createServer({
    routes() {
      this.namespace = "api/v1"

      let todos = [
          { id: 1, text: "React" , done: false },
          { id: 2, text: "React Router", done: false },
          { id: 3, text: "Redux", done: false },
          { id: 4, text: "Mirage", done: false },
        ]

      this.get("/todos", () => ({ todos }));
  
      this.post("/todos",  (schema, request) => {
        const attrs = JSON.parse(request.requestBody);

        const newTodo = {
          id: todos.length + 1,
          text: attrs.text,
          done: false
        };

        todos.push(newTodo);
        return newTodo;
      });
      
      // Let all non-/api requests pass
      this.passthrough((req) => !req.url.startsWith("/api"));
    },
  });
}