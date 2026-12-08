
import React from "react";
import { Link } from "react-router-dom";

export default function SignIn() {
  return (
    <main className="min-h-[calc(100vh-73px)] bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-6">

        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">

          {/* Welcome Panel */}
          <section className="bg-slate-900 p-8 text-white md:p-12" aria-labelledby="welcome-heading">

            <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
              Welcome Back
            </span>

            <h1 id="welcome-heading" className="mt-8 text-4xl font-bold leading-tight md:text-5xl">
              Good to see you again.
            </h1>

            <p className="mt-5 leading-7 text-slate-300">
              Sign in to continue your Tidewell journey and keep building
              simple habits for better days.
            </p>

            {/* Benefits */}
            <section className="mt-10 space-y-5" aria-label="Tidewell benefits">

              <article className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <h2 className="font-semibold">Track your routines</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Keep your daily wellness habits organized.
                  </p>
                </div>
              </article>

              <article className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <h2 className="font-semibold">Stay consistent</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Build simple routines that fit your lifestyle.
                  </p>
                </div>
              </article>

              <article className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <h2 className="font-semibold">Enjoy a calmer experience</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Keep your wellness journey simple and focused.
                  </p>
                </div>
              </article>

            </section>

            <blockquote className="mt-12 border-l-2 border-cyan-500 pl-5">
              <p className="text-sm italic text-slate-300">
                "Small habits can create meaningful changes."
              </p>
            </blockquote>

          </section>

          {/* Sign In Form Panel */}
          <section className="p-8 md:p-12" aria-labelledby="signin-heading">
            <div className="mx-auto max-w-md">

              <header className="text-center">
                <h2 id="signin-heading" className="text-3xl font-bold text-slate-900">
                  Sign in
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Enter your details to access your account.
                </p>
              </header>

              {/* Sign In Form */}
              <form
                className="mt-8 space-y-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  alert("Sign in functionality is not connected yet.");
                }}
              >

                <div>
                  <label htmlFor="signin-email" className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="signin-email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="signin-password" className="text-sm font-semibold text-slate-700">
                      Password
                    </label>
                    <a href="#" className="text-sm font-medium text-cyan-600 hover:text-cyan-700">
                      Forgot password?
                    </a>
                  </div>

                  <input
                    type="password"
                    id="signin-password"
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    name="remember"
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <label htmlFor="remember" className="text-sm text-slate-600">
                    Remember me
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white transition hover:bg-cyan-700"
                >
                  Sign In
                </button>

              </form>

              {/* Alternative Sign In */}
              <div className="my-7 flex items-center gap-4" aria-hidden="true">
                <div className="h-px flex-1 bg-slate-200"></div>
                <span className="text-sm text-slate-400">OR</span>
                <div className="h-px flex-1 bg-slate-200"></div>
              </div>

              <button
                type="button"
                onClick={() => alert("Google sign in is not connected yet.")}
                className="w-full rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continue with Google
              </button>

              <p className="mt-8 text-center text-sm text-slate-500">
                Don't have an account?{" "}
                <Link to="/signup" className="font-semibold text-cyan-600 hover:text-cyan-700">
                  Create one
                </Link>
              </p>

            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
