import { useEffect, useState } from "react";

interface Todo {
  id: number;
  text: string;
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    fetch("/api/todos") // intercepted by Mirage
      .then((res) => res.json())
      .then((data) => setTodos(data.todos));
  }, []);

  return todos;
}