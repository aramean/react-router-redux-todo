import type { Route } from "./+types/about";
import { About } from "../views/about"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About" }
  ];
}

export default function() {
  return <About />;
}