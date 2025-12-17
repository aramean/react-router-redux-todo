import { useEffect, useState } from "react";

interface Todo {
  id: number;
  text: string;
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
const namespace = "/api/v1/";

  useEffect(() => {
    fetch(namespace + "todos") // intercepted by Mirage
      .then((res) => res.json())
      .then((data) => setTodos(data.todos));
  }, []);

  function addTodo(text: string) {
    fetch(namespace + "todos", {
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify({ text })
    })
      // include the new item immediately
      .then(res => res.json())
      .then((newTodo) => setTodos(prev => [...prev, newTodo])) 
  }

  return { todos, addTodo };
}