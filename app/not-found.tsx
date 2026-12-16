import { Action } from "@/components/ui/elements";
export default function NotFound() {
  return (
    <section className="wrap legal">
      <h1>Page not found</h1>
      <Action href="/products">Browse products</Action>
    </section>
  );
}
