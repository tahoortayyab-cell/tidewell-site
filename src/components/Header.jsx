
import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const navClass = ({ isActive }) =>
    `text-sm font-medium transition hover:text-teal-600 ${
      isActive ? "text-teal-700" : "text-slate-700"
    }`;

  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-teal-700">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 20A7 7 0 0 1 4 13C4 5 12 3 20 3c0 8-2 17-10 17Z" />
              <path d="M8 16c2-3 5-6 9-9" />
            </svg>
          </span>
          Tidewell
        </Link>

        <div className="flex flex-wrap items-center gap-5">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
          <NavLink to="/signin" className={navClass}>Sign In</NavLink>
          <NavLink
            to="/signup"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            Sign Up
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
