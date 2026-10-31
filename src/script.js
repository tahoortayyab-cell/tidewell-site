
(() => {
    // Local Storage key
    const STORAGE_KEY = "tidewell-habits-v1";

    // Get HTML elements
    const form = document.getElementById("habit-form");
    const nameInput = document.getElementById("habit-name");
    const categoryInput = document.getElementById("habit-category");
    const frequencyInput = document.getElementById("habit-frequency");
    const submitButton = document.getElementById("habit-submit");
    const cancelButton = document.getElementById("habit-cancel");
    const message = document.getElementById("habit-form-message");
    const searchInput = document.getElementById("habit-search");
    const habitList = document.getElementById("habit-list");
    const emptyMessage = document.getElementById("habit-empty");

    let habits = loadHabits();
    let editingId = null;
    let activeCategory = "All";

    // READ: Load saved habits from Local Storage
    function loadHabits() {
        try {
            const savedHabits = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            return Array.isArray(savedHabits) ? savedHabits : [];
        } catch (error) {
            console.error("Error loading habits:", error);
            return [];
        }
    }

    // SAVE: Store habits in Local Storage
    function saveHabits() {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(habits)
        );
    }

    // Generate unique ID
    function generateId() {
        return Date.now().toString() +
            Math.random().toString(16).slice(2);
    }

    // DISPLAY: Show habits on the page
    function displayHabits() {
        const searchText = searchInput.value.trim().toLowerCase();

        // FILTER: Search and category filtering
        const filteredHabits = habits.filter(function (habit) {
            const matchesSearch =
                habit.name.toLowerCase().includes(searchText) ||
                habit.category.toLowerCase().includes(searchText) ||
                habit.frequency.toLowerCase().includes(searchText);

            const matchesCategory =
                activeCategory === "All" ||
                habit.category === activeCategory;

            return matchesSearch && matchesCategory;
        });

        habitList.replaceChildren();

        // MAP: Create HTML cards for habits
        filteredHabits.map(function (habit) {
            const card = document.createElement("article");
            card.className = "rounded-xl border border-slate-200 p-4";

            const heading = document.createElement("h4");
            heading.className = "font-bold text-slate-900";
            heading.textContent = habit.name;

            const details = document.createElement("p");
            details.className = "mt-2 text-sm text-slate-500";
            details.textContent =
                habit.category + " | " +
                habit.frequency + " | Added: " +
                habit.createdAt;

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.className =
                "mr-2 mt-3 rounded-lg border px-4 py-2 text-sm font-semibold";

            editButton.addEventListener("click", function () {
                editHabit(habit.id);
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.className =
                "mt-3 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600";

            deleteButton.addEventListener("click", function () {
                deleteHabit(habit.id);
            });

            card.append(
                heading,
                details,
                editButton,
                deleteButton
            );

            habitList.appendChild(card);
        });

        emptyMessage.classList.toggle(
            "hidden",
            filteredHabits.length > 0
        );

        document.getElementById("habit-count").textContent =
            habits.length + (habits.length === 1 ? " habit" : " habits");

        document.getElementById("habit-summary").textContent =
            filteredHabits.length + " shown | " +
            habits.length + " saved";

        // EVERY: Check that all habits have names
        const allHaveNames = habits.every(function (habit) {
            return habit.name.trim() !== "";
        });

        document.getElementById("habit-validation").textContent =
            allHaveNames && habits.length > 0
                ? "All saved habits have names."
                : "";
    }

    // CREATE: Add a new habit
    function addHabit(name, category, frequency) {
        const newHabit = {
            id: generateId(),
            name: name,
            category: category,
            frequency: frequency,
            createdAt: new Date().toLocaleDateString()
        };

        habits.unshift(newHabit);
        saveHabits();
        displayHabits();
    }

    // UPDATE: Edit an existing habit
    function editHabit(id) {
        const selectedHabit = habits.find(function (habit) {
            return habit.id === id;
        });

        if (!selectedHabit) return;

        editingId = id;

        nameInput.value = selectedHabit.name;
        categoryInput.value = selectedHabit.category;
        frequencyInput.value = selectedHabit.frequency;

        submitButton.textContent = "Update Habit";
        cancelButton.hidden = false;

        message.textContent =
            "You are editing: " + selectedHabit.name;

        nameInput.focus();
    }

    // DELETE: Remove a habit
    function deleteHabit(id) {
        const selectedHabit = habits.find(function (habit) {
            return habit.id === id;
        });

        if (!selectedHabit) return;

        const confirmed = confirm(
            "Are you sure you want to delete " +
            selectedHabit.name + "?"
        );

        if (!confirmed) return;

        habits = habits.filter(function (habit) {
            return habit.id !== id;
        });

        if (editingId === id) {
            resetForm();
        }

        saveHabits();
        displayHabits();

        message.textContent = "Habit deleted successfully.";
    }

    // Reset form
    function resetForm() {
        form.reset();
        editingId = null;

        submitButton.textContent = "Add Habit";
        cancelButton.hidden = true;
        message.textContent = "";
    }

    // Handle form submission
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = nameInput.value.trim();
        const category = categoryInput.value;
        const frequency = frequencyInput.value;

        if (name === "") {
            message.textContent = "Please enter a habit name.";
            return;
        }

        if (editingId !== null) {
            // FIND: Get habit that needs updating
            const selectedHabit = habits.find(function (habit) {
                return habit.id === editingId;
            });

            if (selectedHabit) {
                selectedHabit.name = name;
                selectedHabit.category = category;
                selectedHabit.frequency = frequency;
            }

            message.textContent = "Habit updated successfully.";
        } else {
            addHabit(name, category, frequency);
            message.textContent = "Habit added successfully.";
        }

        saveHabits();
        resetForm();
        displayHabits();
    });

    // Cancel editing
    cancelButton.addEventListener("click", resetForm);

    // Search habits
    searchInput.addEventListener("input", displayHabits);

    // Filter habits by category
    const filterButtons = document.querySelectorAll(".habit-filter");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            activeCategory = button.dataset.category;

            filterButtons.forEach(function (item) {
                item.classList.remove("bg-teal-600", "text-white");
                item.classList.add("bg-slate-100");
            });

            button.classList.add("bg-teal-600", "text-white");
            button.classList.remove("bg-slate-100");

            displayHabits();
        });
    });

    // SOME: Check whether any habit exists in a category
    const hasMovementHabit = habits.some(function (habit) {
        return habit.category === "Movement";
    });

    console.log("Movement habit exists:", hasMovementHabit);

    // Display saved habits when page loads
    displayHabits();

    // ----------------------------------
    // AXIOS PUBLIC API INTEGRATION
    // ----------------------------------

    const apiCards = document.getElementById("api-cards");
    const apiStatus = document.getElementById("api-status");
    const reloadButton = document.getElementById("reload-api");

    // GET: Fetch posts from public API
    async function loadApiData() {
        apiStatus.textContent = "Loading inspiration...";
        reloadButton.disabled = true;

        apiCards.replaceChildren();

        try {
            const response = await axios.get(
                "https://jsonplaceholder.typicode.com/posts?_limit=6"
            );

            // MAP: Display API data dynamically
            response.data.map(function (post) {
                const card = document.createElement("article");
                card.className =
                    "rounded-2xl border border-slate-200 bg-slate-50 p-6";

                const label = document.createElement("p");
                label.className =
                    "text-xs font-bold uppercase text-teal-600";

                label.textContent = "Community Post #" + post.id;

                const title = document.createElement("h3");
                title.className =
                    "mt-3 text-lg font-bold text-slate-900";

                title.textContent = post.title;

                const description = document.createElement("p");
                description.className =
                    "mt-3 text-sm leading-6 text-slate-600";

                description.textContent = post.body;

                card.append(label, title, description);
                apiCards.appendChild(card);
            });

            apiStatus.textContent =
                "Successfully loaded " +
                response.data.length +
                " posts from the public API.";

        } catch (error) {
            console.error("API Error:", error);

            apiStatus.textContent =
                "Unable to load data. Please check your internet connection.";
        } finally {
            reloadButton.disabled = false;
        }
    }

    // Reload API data
    reloadButton.addEventListener("click", loadApiData);

    // Load API data when page opens
    loadApiData();

})();
