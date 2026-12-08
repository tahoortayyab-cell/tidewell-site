
import React from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <main className="bg-slate-50 text-slate-800">

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-white" aria-labelledby="contact-heading">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-teal-100 text-teal-700 text-sm font-semibold mb-5">
            Get in touch
          </span>

          <h1 id="contact-heading" className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            We'd love to hear from you.
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-slate-600">
            Have a question, suggestion, or just want to say hello?
            Send us a message and we'll get back to you.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16" aria-label="Contact information">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">

            <article className="bg-white p-7 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-2xl mb-5" aria-hidden="true">
                ✉️
              </div>
              <h2 className="text-xl font-semibold mb-2">Email</h2>
              <address className="not-italic text-slate-600">
                <a href="mailto:hello@tidewell.com" className="hover:text-teal-600">
                  hello@tidewell.com
                </a>
              </address>
            </article>

            <article className="bg-white p-7 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-2xl mb-5" aria-hidden="true">
                📞
              </div>
              <h2 className="text-xl font-semibold mb-2">Phone</h2>
              <address className="not-italic text-slate-600">
                <a href="tel:+18005550123" className="hover:text-teal-600">
                  +1 (800) 555-0123
                </a>
              </address>
            </article>

            <article className="bg-white p-7 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-2xl mb-5" aria-hidden="true">
                📍
              </div>
              <h2 className="text-xl font-semibold mb-2">Location</h2>
              <p className="text-slate-600">Available worldwide</p>
            </article>

          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="pb-20" aria-labelledby="conversation-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            <article>
              <span className="text-teal-600 font-semibold">Contact us</span>

              <h2 id="conversation-heading" className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 mb-5">
                Let's start a conversation.
              </h2>

              <p className="text-slate-600 leading-relaxed mb-8">
                Whether you have feedback about Tidewell or need help with
                something, our team is here to listen.
              </p>

              <div className="space-y-5">

                <article className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-teal-100 flex items-center justify-center" aria-hidden="true">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold">Quick responses</h3>
                    <p className="text-sm text-slate-600">
                      We aim to respond as soon as possible.
                    </p>
                  </div>
                </article>

                <article className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-teal-100 flex items-center justify-center" aria-hidden="true">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold">Friendly support</h3>
                    <p className="text-sm text-slate-600">
                      Your questions are always welcome.
                    </p>
                  </div>
                </article>

                <article className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-teal-100 flex items-center justify-center" aria-hidden="true">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold">Simple communication</h3>
                    <p className="text-sm text-slate-600">
                      No complicated process or unnecessary steps.
                    </p>
                  </div>
                </article>

              </div>
            </article>

            {/* Contact Form */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200" aria-labelledby="form-heading">
              <h2 id="form-heading" className="text-2xl font-bold text-slate-900 mb-6">
                Send us a message
              </h2>

              <form
                action="https://formspree.io/f/mnpnrobz"
                method="POST"
                className="space-y-5"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="New message from Tidewell Contact Form"
                />

                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Write your message..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition"
                >
                  Send Message →
                </button>
              </form>
            </section>

          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 bg-white" aria-labelledby="faq-heading">
        <div className="max-w-4xl mx-auto px-6">

          <header className="text-center mb-10">
            <span className="text-teal-600 font-semibold">FAQ</span>
            <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
              Frequently asked questions
            </h2>
          </header>

          <div className="space-y-4">

            <details className="border border-slate-200 rounded-2xl p-5">
              <summary className="font-semibold cursor-pointer">
                What is Tidewell?
              </summary>
              <p className="text-slate-600 mt-3">
                Tidewell is a modern wellness platform focused on simple
                routines and better everyday habits.
              </p>
            </details>

            <details className="border border-slate-200 rounded-2xl p-5">
              <summary className="font-semibold cursor-pointer">
                How can I get started?
              </summary>
              <p className="text-slate-600 mt-3">
                You can create an account and start exploring simple
                wellness routines.
              </p>
            </details>

            <details className="border border-slate-200 rounded-2xl p-5">
              <summary className="font-semibold cursor-pointer">
                Can I contact the Tidewell team?
              </summary>
              <p className="text-slate-600 mt-3">
                Yes. Use the contact form above and your message will be
                sent through our contact system.
              </p>
            </details>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-teal-600 text-white" aria-labelledby="cta-heading">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold mb-5">
            Ready to build better days?
          </h2>

          <p className="text-teal-50 mb-8">
            Start your Tidewell journey today.
          </p>

          <Link
            to="/signup"
            className="inline-block px-7 py-3 rounded-full bg-white text-teal-700 font-semibold hover:bg-teal-50"
          >
            Create an Account
          </Link>
        </div>
      </section>

    </main>
  );
}
