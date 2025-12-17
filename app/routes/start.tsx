import type { Route } from "./+types/start";
import { Start } from "../views/start";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Todo App" },
    { name: "description", content: "Todo" },
  ];
}

export default function() {
  return <Start />;
}
