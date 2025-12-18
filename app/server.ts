'use client'
import { createServer } from "miragejs";

export function makeServer() {
  const namespace = "/api/v1";

  return createServer({
    routes() {
      this.namespace = namespace

      // Seed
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

      this.put("/todos/:id", (schema, request) => {
        const id = Number(request.params.id);
        const attrs = JSON.parse(request.requestBody);
        const todo = todos.find(t => t.id === id);
        todo.done = attrs.done
        
        console.log(todo)
        return todo;
      });
      
      // Let all non-/api requests pass
      this.passthrough((req) => !req.url.startsWith(namespace));
    },
  });
}