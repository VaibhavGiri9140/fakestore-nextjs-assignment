import Link from "next/link";

export default function NotFound() {
  return (
    <div className="state">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/" className="btn btn--primary">
        Go to products
      </Link>
    </div>
  );
}
