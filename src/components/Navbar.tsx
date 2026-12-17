"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { token, ready, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Main">
        <Link href="/" className="navbar__brand">
          FakeStore
        </Link>
        <ul className="navbar__links">
          <li>
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
              Products
            </Link>
          </li>
          <li>
            {/* Render nothing until we know the auth state, to avoid a flash */}
            {ready &&
              (token ? (
                <button type="button" className="btn btn--secondary btn--small" onClick={handleLogout}>
                  Log out
                </button>
              ) : (
                <Link
                  href="/login"
                  className="btn btn--primary btn--small"
                  aria-current={pathname === "/login" ? "page" : undefined}
                >
                  Log in
                </Link>
              ))}
          </li>
        </ul>
      </nav>
    </header>
  );
}
