import { useEffect, useState } from "react";

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const namespace = "/api/v1/";

  useEffect(() => {
    fetch(namespace + "todos")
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
      .then(newTodo => setTodos(prev => [...prev, newTodo])) 
  };

  function updateTodo(id: number, done: boolean) {
    fetch(namespace + "todos/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify({ done })
    })
      .then(res => res.json())
      .then((updatedTodo: Todo) => {
        setTodos(prev =>
          prev.map(todo => (todo.id === updatedTodo.id ? updatedTodo: todo))
        );
      })
      
    console.log()
    console.log(todos)
  }

  return { todos, addTodo, updateTodo };
}