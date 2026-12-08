
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const STORAGE_KEY = "tidewell-habits-v1";

const categories = [
  "All",
  "Health",
  "Movement",
  "Mindfulness",
  "Productivity",
  "Learning"
];

function getSavedHabits() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function Home() {
  const [habits, setHabits] = useState(getSavedHabits);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Health");
  const [frequency, setFrequency] = useState("Daily");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [message, setMessage] = useState("");

  const [posts, setPosts] = useState([]);
  const [apiStatus, setApiStatus] = useState("Loading inspiration...");
  const [loading, setLoading] = useState(false);

  // Save habits in Local Storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  // Search and category filtering
  const filteredHabits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return habits.filter((habit) => {
      const matchesSearch =
        habit.name.toLowerCase().includes(query) ||
        habit.category.toLowerCase().includes(query) ||
        habit.frequency.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "All" ||
        habit.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [habits, search, activeCategory]);

  // Array methods: every() and some()
  const allHaveNames = habits.every(
    (habit) => habit.name.trim() !== ""
  );

  const hasMovementHabit = habits.some(
    (habit) => habit.category === "Movement"
  );

  // Add and Update Habit
  function handleSubmit(event) {
    event.preventDefault();

    const cleanName = name.trim();

    if (!cleanName) {
      setMessage("Please enter a habit name.");
      return;
    }

    if (editingId) {
      setHabits((previous) =>
        previous.map((habit) =>
          habit.id === editingId
            ? { ...habit, name: cleanName, category, frequency }
            : habit
        )
      );

      setMessage("Habit updated successfully.");
    } else {
      const newHabit = {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        name: cleanName,
        category,
        frequency,
        createdAt: new Date().toLocaleDateString()
      };

      setHabits((previous) => [newHabit, ...previous]);
      setMessage("Habit added successfully.");
    }

    resetForm();
  }

  // Reset Form
  function resetForm() {
    setName("");
    setCategory("Health");
    setFrequency("Daily");
    setEditingId(null);
  }

  // Find and Edit Habit
  function editHabit(id) {
    const habit = habits.find((item) => item.id === id);

    if (!habit) return;

    setName(habit.name);
    setCategory(habit.category);
    setFrequency(habit.frequency);
    setEditingId(id);
    setMessage("You are editing: " + habit.name);

    document.getElementById("habit-tracker")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  // Delete Habit
  function deleteHabit(id) {
    const habit = habits.find((item) => item.id === id);

    if (!habit) return;

    if (!window.confirm(`Are you sure you want to delete ${habit.name}?`)) {
      return;
    }

    setHabits((previous) =>
      previous.filter((item) => item.id !== id)
    );

    if (editingId === id) resetForm();

    setMessage("Habit deleted successfully.");
  }

  // Fetch English API Posts using Axios
  async function loadApiData() {
    setLoading(true);
    setApiStatus("Loading English posts...");
    setPosts([]);

    try {
      const response = await axios.get(
        "https://dummyjson.com/posts?limit=6"
      );

      const englishPosts = response.data.posts;

      setPosts(englishPosts);

      setApiStatus(
        `Successfully loaded ${englishPosts.length} community posts.`
      );
    } catch (error) {
      console.error("API Error:", error);

      setApiStatus(
        "Unable to load posts. Please check your internet connection."
      );
    } finally {
      setLoading(false);
    }
  }

  // Load API data when Home page opens
  useEffect(() => {
    loadApiData();
  }, []);

  return (
    <main className="bg-slate-50 text-slate-800">

      {/* HERO */}
      <section className="bg-teal-700 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-teal-100">
            Welcome to Tidewell
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Small Habits. Better Days.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-teal-50">
            Build positive routines, track your daily progress
            and take small steps towards a healthier lifestyle.
          </p>

          <a
            href="#habit-tracker"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-teal-700 hover:bg-teal-50"
          >
            Start Tracking
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-14 text-center">
        <h2 className="text-3xl font-bold text-slate-900">
          Make Every Day Count
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
          Consistency is the key to personal growth. Use Tidewell
          to organize your habits and stay motivated every day.
        </p>
      </section>

      {/* HABIT TRACKER */}
      <section id="habit-tracker" className="bg-white px-6 py-16">
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 text-center">
            <p className="font-semibold uppercase tracking-widest text-teal-600">
              Personal Wellness
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              My Habit Tracker
            </h2>

            <p className="mt-3 text-slate-600">
              Add, manage and track your daily habits.
            </p>
          </div>

          {/* HABIT FORM */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
            <h3 className="mb-6 text-xl font-bold text-slate-900">
              {editingId ? "Update Habit" : "Add a New Habit"}
            </h3>

            <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label htmlFor="habit-name" className="mb-2 block text-sm font-semibold">
                  Habit Name
                </label>

                <input
                  id="habit-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Example: Drink more water"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label htmlFor="habit-category" className="mb-2 block text-sm font-semibold">
                  Category
                </label>

                <select
                  id="habit-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3"
                >
                  {categories.slice(1).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="habit-frequency" className="mb-2 block text-sm font-semibold">
                  Frequency
                </label>

                <select
                  id="habit-frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3"
                >
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-3 md:col-span-2">
                <button
                  type="submit"
                  className="rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800"
                >
                  {editingId ? "Update Habit" : "Add Habit"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setMessage("");
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <p
                className="text-sm font-medium text-teal-700 md:col-span-2"
                aria-live="polite"
              >
                {message}
              </p>
            </form>
          </div>

          {/* HABIT LIST */}
          <div className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  My Habits
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {habits.length} {habits.length === 1 ? "habit" : "habits"}
                </p>
              </div>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search habits..."
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 md:w-64"
              />
            </div>

            {/* CATEGORY FILTERS */}
            <div className="mt-6 flex flex-wrap gap-3">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveCategory(item)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold ${
                    activeCategory === item
                      ? "bg-teal-600 text-white"
                      : "bg-slate-100 hover:bg-slate-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <p className="mt-5 text-sm text-slate-500">
              {filteredHabits.length} shown | {habits.length} saved
            </p>

            {/* DYNAMIC HABIT CARDS */}
            <div className="mt-5 grid gap-4">
              {filteredHabits.map((habit) => (
                <article
                  key={habit.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-slate-900">
                        {habit.name}
                      </h4>

                      <p className="mt-2 text-sm text-slate-500">
                        {habit.category} | {habit.frequency} | Added: {habit.createdAt}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => editHabit(habit.id)}
                        className="rounded-lg border px-4 py-2 text-sm font-semibold"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteHabit(habit.id)}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredHabits.length === 0 && (
              <p className="mt-5 rounded-xl bg-slate-50 p-8 text-center text-slate-500">
                No habits found. Add your first habit above!
              </p>
            )}

            <p className="mt-4 text-sm font-medium text-teal-700">
              {allHaveNames && habits.length > 0
                ? "All saved habits have names."
                : ""}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Movement habit exists: {hasMovementHabit ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </section>

      {/* PUBLIC API SECTION */}
      <section id="inspiration" className="px-6 py-16">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-semibold uppercase tracking-widest text-teal-600">
              Daily Inspiration
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Community Inspiration
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Explore English posts loaded dynamically from a public JSON API.
            </p>
          </div>

          {/* API STATUS */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600" aria-live="polite">
              {apiStatus}
            </p>

            <button
              type="button"
              onClick={loadApiData}
              disabled={loading}
              className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
            >
              {loading ? "Loading..." : "Reload Posts"}
            </button>
          </div>

          {/* API POSTS */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-bold uppercase text-teal-600">
                  Community Post #{post.id}
                </p>

                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {post.body}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Why Build Healthy Habits?
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              [
                "Stay Consistent",
                "Track your routines and make consistency a part of your everyday life."
              ],
              [
                "Stay Organized",
                "Manage your habits by category and find them easily with search."
              ],
              [
                "Keep Improving",
                "Take small steps every day and work towards your personal goals."
              ]
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-2xl bg-slate-50 p-7 text-center"
              >
                <h3 className="text-xl font-bold text-teal-700">
                  {title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
