
import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="bg-slate-50 text-slate-800">

      {/* Page Introduction */}
      <section className="bg-white" aria-labelledby="about-heading">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <span className="rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
            About Tidewell
          </span>

          <h1 id="about-heading" className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            Wellness made simple.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Tidewell is designed to make everyday wellness easier through simple
            routines, mindful habits, and a calm digital experience.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16" aria-labelledby="mission-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600">
              Our Mission
            </p>

            <h2 id="mission-heading" className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Helping people build better everyday habits.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              We believe wellness does not need to be complicated. Small,
              consistent actions can create meaningful changes in everyday life.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              Tidewell brings simple ideas for mindfulness, movement, nutrition,
              and rest into one clean and accessible experience.
            </p>

            <Link to="/contact" className="mt-7 inline-block rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white hover:bg-cyan-700">
              Get in Touch
            </Link>
          </div>

          <article className="rounded-3xl bg-cyan-50 p-8" aria-label="Small habits summary">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="text-4xl" aria-hidden="true">🌿</div>

              <h3 className="mt-5 text-2xl font-bold text-slate-900">
                Small habits.
              </h3>

              <p className="mt-3 text-slate-600">
                Simple routines that fit naturally into everyday life.
              </p>

              <div className="mt-6 h-2 rounded-full bg-slate-100">
                <div className="h-2 w-3/4 rounded-full bg-cyan-500"></div>
              </div>

              <p className="mt-2 text-right text-sm text-slate-500">
                Daily progress
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16" aria-labelledby="values-heading">
        <div className="mx-auto max-w-7xl px-6">
          <header className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600">
              What We Value
            </p>

            <h2 id="values-heading" className="mt-3 text-3xl font-bold text-slate-900">
              Built around simple principles
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Every part of Tidewell focuses on making wellness practical,
              approachable, and easy to understand.
            </p>
          </header>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-2xl" aria-hidden="true">
                🌱
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">Simplicity</h3>
              <p className="mt-3 leading-7 text-slate-600">
                We keep ideas clear and routines easy to understand.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-2xl" aria-hidden="true">
                💙
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">Balance</h3>
              <p className="mt-3 leading-7 text-slate-600">
                We believe wellness is about creating balance in everyday life.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-2xl" aria-hidden="true">
                ✨
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">Consistency</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Small actions become meaningful when they become consistent.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16" aria-label="Tidewell statistics">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-3xl bg-slate-900 p-8 text-white md:p-12">
            <div className="grid gap-8 text-center md:grid-cols-4">
              <article>
                <p className="text-3xl font-bold">10K+</p>
                <p className="mt-2 text-sm text-slate-300">Daily users</p>
              </article>

              <article>
                <p className="text-3xl font-bold">50+</p>
                <p className="mt-2 text-sm text-slate-300">Wellness routines</p>
              </article>

              <article>
                <p className="text-3xl font-bold">24/7</p>
                <p className="mt-2 text-sm text-slate-300">Accessible experience</p>
              </article>

              <article>
                <p className="text-3xl font-bold">4.9/5</p>
                <p className="mt-2 text-sm text-slate-300">User experience</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white py-16" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-5xl px-6">
          <header className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600">
              Our Approach
            </p>

            <h2 id="approach-heading" className="mt-3 text-3xl font-bold text-slate-900">
              A simple path to better days
            </h2>
          </header>

          <div className="mt-12 space-y-6">
            {[
              {
                number: "1",
                title: "Discover",
                description: "Explore simple wellness ideas that match your everyday routine."
              },
              {
                number: "2",
                title: "Practice",
                description: "Turn small ideas into simple actions that fit naturally into your day."
              },
              {
                number: "3",
                title: "Grow",
                description: "Build consistency and create healthier everyday patterns."
              }
            ].map((step) => (
              <article key={step.number} className="flex gap-5 rounded-2xl border border-slate-200 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-600 font-bold text-white">
                  {step.number}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-slate-600">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl bg-cyan-600 px-8 py-14 text-center text-white md:px-16">
            <h2 id="cta-heading" className="text-3xl font-bold md:text-4xl">
              Ready to make small changes?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-cyan-50">
              Start exploring simple ways to make your everyday routine feel better.
            </p>

            <Link to="/signup" className="mt-7 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-cyan-700 hover:bg-cyan-50">
              Create Your Account
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
