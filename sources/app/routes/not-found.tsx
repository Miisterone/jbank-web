import { data } from "react-router";
import { NotFound } from "../pages/not-found/not-found";

export function loader() {
  return data(null, { status: 404 });
}

export function meta() {
  return [{ title: "Page introuvable - JBank" }];
}

export default function NotFoundRoute() {
  return <NotFound />;
}
