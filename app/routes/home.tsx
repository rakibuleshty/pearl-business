import type { Route } from "./+types/home";
import About from "~/about/about";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Pearl WP - Endless opportunities" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <About />;
}