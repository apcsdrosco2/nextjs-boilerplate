"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "./actions";

const LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/applications", label: "Applications" },
];

export function Nav({ email }: { email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-pink-100 bg-white/90 backdrop-blur dark:border-pink-900 dark:bg-rose-950/90">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight text-rose-950 dark:text-pink-50"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-pink-600 text-sm font-bold text-white dark:bg-pink-500 dark:text-rose-950"
              aria-hidden="true"
            >
              J
            </span>
            JobSearch
          </Link>
          <nav className="hidden items-center gap-1 sm:flex">
            {LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-pink-100 text-rose-950 dark:bg-pink-900 dark:text-pink-50"
                      : "text-rose-600 hover:bg-pink-50 hover:text-rose-950 dark:text-pink-300 dark:hover:bg-pink-900/50 dark:hover:text-pink-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <span className="max-w-[14rem] truncate text-sm text-rose-500 dark:text-pink-400">
            {email}
          </span>
          <form action={signOut}>
            <button
              type="submit"
              className="flex h-9 min-h-9 items-center justify-center rounded-md border border-pink-200 px-3 text-sm font-medium text-rose-700 transition-colors hover:bg-pink-50 dark:border-pink-800 dark:text-pink-200 dark:hover:bg-pink-900/50"
            >
              Sign out
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="flex h-11 w-11 items-center justify-center rounded-md text-rose-700 sm:hidden dark:text-pink-300"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="h-6 w-6"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div className="border-t border-pink-100 px-4 pb-4 sm:hidden dark:border-pink-900">
          <nav className="flex flex-col gap-1 pt-2">
            {LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex h-11 items-center rounded-md px-3 text-base font-medium ${
                    isActive
                      ? "bg-pink-100 text-rose-950 dark:bg-pink-900 dark:text-pink-50"
                      : "text-rose-700 dark:text-pink-300"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-2 flex items-center justify-between border-t border-pink-100 pt-3 dark:border-pink-900">
            <span className="truncate text-sm text-rose-500 dark:text-pink-400">
              {email}
            </span>
            <form action={signOut}>
              <button
                type="submit"
                className="flex h-11 min-h-11 items-center justify-center rounded-md border border-pink-200 px-3 text-sm font-medium text-rose-700 dark:border-pink-800 dark:text-pink-200"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </header>
  );
}
