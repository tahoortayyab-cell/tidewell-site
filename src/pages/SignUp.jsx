
import React from "react";
import { Link } from "react-router-dom";

export default function SignUp() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Account creation is not connected to a backend yet.");
  };

  return (
    <main className="min-h-[calc(100vh-73px)] bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">

          <section className="order-2 bg-cyan-600 p-8 text-white md:order-1 md:p-12">
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
              Join Tidewell
            </span>

            <h1 className="mt-8 text-4xl font-bold leading-tight md:text-5xl">
              Start your journey today.
            </h1>

            <p className="mt-5 leading-7 text-cyan-50">
              Create your Tidewell account and discover a simpler way
              to build positive everyday routines.
            </p>

            <section className="mt-10 space-y-4">
              <article className="rounded-2xl bg-white/10 p-5">
                <div className="text-2xl">🌱</div>
                <h2 className="mt-3 font-bold">Simple routines</h2>
                <p className="mt-1 text-sm text-cyan-50">
                  Keep your wellness habits easy and manageable.
                </p>
              </article>

              <article className="rounded-2xl bg-white/10 p-5">
                <div className="text-2xl">📈</div>
                <h2 className="mt-3 font-bold">Track progress</h2>
                <p className="mt-1 text-sm text-cyan-50">
                  Stay consistent and see your everyday progress.
                </p>
              </article>

              <article className="rounded-2xl bg-white/10 p-5">
                <div className="text-2xl">✨</div>
                <h2 className="mt-3 font-bold">Better days</h2>
                <p className="mt-1 text-sm text-cyan-50">
                  Turn small actions into meaningful habits.
                </p>
              </article>
            </section>
          </section>

          <section className="order-1 p-8 md:order-2 md:p-12">
            <div className="mx-auto max-w-md">
              <header className="text-center">
                <h2 className="text-3xl font-bold text-slate-900">
                  Create an account
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Join Tidewell and start building better habits.
                </p>
              </header>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="signup-name" className="mb-2 block text-sm font-semibold text-slate-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="signup-name"
                    name="name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  />
                </div>

                <div>
                  <label htmlFor="signup-email" className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="signup-email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  />
                </div>

                <div>
                  <label htmlFor="signup-password" className="mb-2 block text-sm font-semibold text-slate-700">
                    Password
                  </label>
                  <input
                    type="password"
                    id="signup-password"
                    name="password"
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Use at least 8 characters.
                  </p>
                </div>

                <div>
                  <label htmlFor="signup-confirm-password" className="mb-2 block text-sm font-semibold text-slate-700">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="signup-confirm-password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  />
                </div>

                <div className="flex gap-3">
                  <input
                    type="checkbox"
                    id="signup-terms"
                    name="terms"
                    required
                    className="mt-1 h-4 w-4 rounded border-slate-300"
                  />
                  <label htmlFor="signup-terms" className="text-sm leading-6 text-slate-600">
                    I agree to the{" "}
                    <a href="#" className="font-semibold text-cyan-600">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="font-semibold text-cyan-600">
                      Privacy Policy
                    </a>.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white transition hover:bg-cyan-700"
                >
                  Create Account
                </button>
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-slate-200"></div>
                <span className="text-sm text-slate-400">OR</span>
                <div className="h-px flex-1 bg-slate-200"></div>
              </div>

              <button
                type="button"
                onClick={() => alert("Google sign up is not connected yet.")}
                className="w-full rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Sign up with Google
              </button>

              <p className="mt-8 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/signin"
                  className="font-semibold text-cyan-600 hover:text-cyan-700"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
