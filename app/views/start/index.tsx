import { useState } from "react";
import Item from "../../components/item";
import { useTodos } from "../../hooks/useTodos";

export function Start() {
  const { todos, addTodo, updateTodo } = useTodos();
  const [text, setText] = useState("");

  return (
    <main className="flex flex-col items-center justify-center pt-16 pb-4">
      <header className="flex flex-col items-center">
        <div className="w-full p-4">
          <h1 className="block text-center text-4xl md:text-5xl xl:text-6xl text-black w-full dark:text-white">
            <span className="text-pink-600">✓</span>TODO
          </h1>
        </div>
      </header>
      <div className="w-full space-y-6 md:max-w-2xl">
        <p className="leading-6 text-gray-700 dark:text-gray-200 text-center">
          <input type="text"
            onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { addTodo(text); setText("") } }}
            value={text}
            className="border-pink-100 border-2 rounded-3xl p-2 px-5 text-gray-700 dark:text-gray-200 outline-0 w-full"
            placeholder="Add a task..."
            maxLength={60}>
          </input>
        </p>
        <ul>
          {todos.map(todo => (
            <Item
              key={todo.id}
              onToggle={() => updateTodo(todo.id, !todo.done)}
              id={todo.id}
              text={todo.text}
              done={todo.done}
            />
          ))}
        </ul>
      </div>
    </main>
  );
}
