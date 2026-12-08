
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-3">
        <section>
          <Link to="/" className="text-2xl font-bold text-teal-600">
            Tidewell
          </Link>
          <p className="mt-3 text-sm text-slate-500">
            Small habits. Better days.
          </p>
        </section>

        <nav aria-label="Explore">
          <h2 className="font-semibold text-slate-900">Explore</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <Link to="/" className="block hover:text-teal-600">Home</Link>
            <Link to="/about" className="block hover:text-teal-600">About</Link>
            <Link to="/contact" className="block hover:text-teal-600">Contact</Link>
          </div>
        </nav>

        <nav aria-label="Account">
          <h2 className="font-semibold text-slate-900">Account</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <Link to="/signin" className="block hover:text-teal-600">Sign In</Link>
            <Link to="/signup" className="block hover:text-teal-600">Sign Up</Link>
          </div>
        </nav>
      </div>

      <div className="border-t border-slate-200 py-5 text-center text-sm text-slate-500">
        <small>© 2026 Tidewell. All rights reserved.</small>
      </div>
    </footer>
  );
}
