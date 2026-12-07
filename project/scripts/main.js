const workoutsData = [
    {
        id: "w1",
        name: "Bodyweight Squats",
        muscle: "lower-body",
        equipment: "no-equipment",
        sets: "3 sets × 12 reps",
        description: "Stand shoulder-width apart, lower your hips back and down, and push through your heels to stand.",
        image: "images/workout-squat.webp"
    },
    {
        id: "w2",
        name: "Incline Push-Ups",
        muscle: "upper-body",
        equipment: "no-equipment",
        sets: "3 sets × 10 reps",
        description: "Place your hands on a sturdy bench or wall, keep your body straight, and lower your chest with control.",
        image: "images/workout-pushup.webp"
    },
    {
        id: "w3",
        name: "Glute Bridges",
        muscle: "lower-body",
        equipment: "no-equipment",
        sets: "3 sets × 15 reps",
        description: "Lie on your back with knees bent, squeeze your glutes, and lift your hips until your body forms a straight line.",
        image: "images/workout-bridge.webp"
    },
    {
        id: "w4",
        name: "Bird-Dog Core Hold",
        muscle: "full-body",
        equipment: "no-equipment",
        sets: "3 sets × 10 per side",
        description: "From hands and knees, extend opposite arm and leg slowly while keeping your spine neutral and core tight.",
        image: "images/workout-birddog.webp"
    },
    {
        id: "w5",
        name: "Dumbbell Goblet Squat",
        muscle: "full-body",
        equipment: "dumbbells",
        sets: "3 sets × 10 reps",
        description: "Hold one light dumbbell close to your chest to engage your core while performing a controlled squat.",
        image: "images/workout-goblet.webp"
    },
    {
        id: "w6",
        name: "Dumbbell Bent-Over Row",
        muscle: "upper-body",
        equipment: "dumbbells",
        sets: "3 sets × 12 reps",
        description: "Hinge slightly at the hips with a flat back and pull dumbbells toward your waist to strengthen upper back muscles.",
        image: "images/workout-row.webp"
    }
];

const mealsData = [
    {
        id: "m1",
        name: "15-Minute Chicken & Quinoa Bowl",
        category: "high-protein",
        prepTime: "15 mins",
        calories: "460 kcal",
        protein: "36g Protein",
        description: "Pre-cooked quinoa topped with grilled chicken breast, cherry tomatoes, cucumber, and olive oil lemon dressing.",
        image: "images/meal-bowl.webp"
    },
    {
        id: "m2",
        name: "Berry Greek Yogurt Parfait",
        category: "under-15",
        prepTime: "5 mins",
        calories: "310 kcal",
        protein: "24g Protein",
        description: "Plain non-fat Greek yogurt layered with fresh blueberries, chia seeds, and a drizzle of raw honey.",
        image: "images/meal-parfait.webp"
    },
    {
        id: "m3",
        name: "Avocado & Egg Whole-Grain Toast",
        category: "vegetarian",
        prepTime: "10 mins",
        calories: "380 kcal",
        protein: "19g Protein",
        description: "Mashed avocado on toasted whole-grain bread topped with two boiled or poached eggs and black pepper.",
        image: "images/meal-toast.webp"
    },
    {
        id: "m4",
        name: "Lentil & Spinach Skillet",
        category: "vegetarian",
        prepTime: "18 mins",
        calories: "410 kcal",
        protein: "22g Protein",
        description: "Canned brown lentils sautéed with garlic, diced tomatoes, baby spinach, and cumin for a fiber-rich meal.",
        image: "images/meal-lentils.webp"
    },
    {
        id: "m5",
        name: "Tuna & White Bean Salad",
        category: "high-protein",
        prepTime: "10 mins",
        calories: "420 kcal",
        protein: "38g Protein",
        description: "Wild-caught tuna tossed with cannellini beans, red onion, parsley, and lemon juice with zero cooking required.",
        image: "images/meal-tuna.webp"
    },
    {
        id: "m6",
        name: "Banana Oat Protein Smoothie",
        category: "under-15",
        prepTime: "5 mins",
        calories: "350 kcal",
        protein: "30g Protein",
        description: "Blend one ripe banana, rolled oats, milk of choice, peanut butter, and protein powder for instant recovery.",
        image: "images/meal-smoothie.webp"
    }
];

const wellnessTips = [
    "Start every morning with a full glass of water before checking your phone. Proper hydration boosts energy and muscle recovery.",
    "Aim for 20 minutes of movement today—consistency matters far more than intensity when building a lifelong habit.",
    "Include a source of lean protein in every meal to stay full longer and support muscle repair.",
    "Take a 10-minute walk after lunch or dinner to improve digestion and regulate blood sugar naturally.",
    "Prioritize 7 to 8 hours of quality sleep; your body repairs muscle tissue while you rest."
];

function getFavorites() {
    try {
        const stored = localStorage.getItem("fitlifeFavorites");
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        return [];
    }
}

function saveFavorites(favorites) {
    localStorage.setItem("fitlifeFavorites", JSON.stringify(favorites));
}

function toggleFavorite(itemName) {
    let favorites = getFavorites();
    if (favorites.includes(itemName)) {
        favorites = favorites.filter((fav) => fav !== itemName);
    } else {
        favorites.push(itemName);
    }
    saveFavorites(favorites);
}

function initNavigation() {
    const menuToggle = document.querySelector("#menu-toggle");
    const primaryNav = document.querySelector("#primary-nav");

    if (menuToggle && primaryNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = primaryNav.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", `${isOpen}`);
        });
    }
}

function initDailyTips() {
    const tipText = document.querySelector("#daily-tip-text");
    const newTipBtn = document.querySelector("#new-tip-btn");
    let currentIndex = 0;

    if (tipText && newTipBtn) {
        newTipBtn.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % wellnessTips.length;
            tipText.textContent = `${wellnessTips[currentIndex]}`;
        });
    }
}

function renderFavoritesHome() {
    const favoritesList = document.querySelector("#favorites-list");
    const clearBtn = document.querySelector("#clear-favorites-btn");

    if (!favoritesList) return;

    const favorites = getFavorites();
    if (favorites.length === 0) {
        favoritesList.innerHTML = `<li>No favorites saved yet. Visit Workouts or Nutrition to bookmark items!</li>`;
    } else {
        favoritesList.innerHTML = favorites.map((item) => `<li><strong>${item}</strong></li>`).join("");
    }

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            localStorage.removeItem("fitlifeFavorites");
            renderFavoritesHome();
        });
    }
}

function renderWorkouts(filterType = "all") {
    const workoutsGrid = document.querySelector("#workouts-grid");
    if (!workoutsGrid) return;

    const favorites = getFavorites();
    const filteredWorkouts = workoutsData.filter((workout) => {
        if (filterType === "all") return true;
        if (filterType === "no-equipment") return workout.equipment === "no-equipment";
        return workout.muscle === filterType;
    });

    workoutsGrid.innerHTML = filteredWorkouts.map((workout) => {
        const isSaved = favorites.includes(workout.name);
        const buttonLabel = isSaved ? "Saved in Favorites" : "Save Favorite";

        return `
            <article class="card">
                <img src="${workout.image}" alt="${workout.name} exercise demonstration" width="400" height="250" loading="lazy">
                <div class="badge-group">
                    <span class="badge">${workout.muscle}</span>
                    <span class="badge">${workout.sets}</span>
                </div>
                <h3>${workout.name}</h3>
                <p>${workout.description}</p>
                <button type="button" class="btn-secondary fav-action-btn" data-item="${workout.name}">
                    ${buttonLabel}
                </button>
            </article>
        `;
    }).join("");

    workoutsGrid.querySelectorAll(".fav-action-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const itemName = button.getAttribute("data-item");
            toggleFavorite(itemName);
            renderWorkouts(filterType);
        });
    });
}

function initWorkoutFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    if (filterButtons.length === 0) return;

    renderWorkouts("all");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const selectedFilter = btn.getAttribute("data-filter");
            renderWorkouts(selectedFilter);
        });
    });
}

function renderMeals(filterType = "all") {
    const mealsGrid = document.querySelector("#meals-grid");

    if (!mealsGrid) return;

    const favorites = getFavorites();

    const filteredMeals = mealsData.filter((meal) => {
        const proteinAmount = Number.parseInt(meal.protein, 10);
        const prepMinutes = Number.parseInt(meal.prepTime, 10);

        if (filterType === "all") return true;
        if (filterType === "high-protein") return proteinAmount >= 30;
        if (filterType === "under-15") return prepMinutes < 15;
        if (filterType === "vegetarian") {
            return meal.category === "vegetarian";
        }

        return false;
    });

    mealsGrid.innerHTML = filteredMeals.map((meal) => {
        const isSaved = favorites.includes(meal.name);

        const buttonLabel = isSaved
            ? "Saved in Favorites"
            : "Save Favorite";

        return `
            <article class="card">
                <img
                    src="${meal.image}"
                    alt="${meal.name} healthy meal"
                    width="400"
                    height="250"
                    loading="lazy">

                <div class="badge-group">
                    <span class="badge">${meal.prepTime}</span>
                    <span class="badge">${meal.calories}</span>
                    <span class="badge">${meal.protein}</span>
                </div>

                <h3>${meal.name}</h3>

                <p>${meal.description}</p>

                <button
                    type="button"
                    class="btn-secondary fav-action-btn"
                    data-item="${meal.name}">
                    ${buttonLabel}
                </button>
            </article>
        `;
    }).join("");

    mealsGrid.querySelectorAll(".fav-action-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const itemName = button.getAttribute("data-item");

            toggleFavorite(itemName);
            renderMeals(filterType);
        });
    });
}

function initMealFilters() {
    const mealButtons = document.querySelectorAll(".meal-filter-btn");
    if (mealButtons.length === 0) return;
    renderMeals("all");
    mealButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            mealButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const selectedFilter = btn.getAttribute("data-meal-filter");
            renderMeals(selectedFilter);
        });
    });
}

function initContactForm() {
    const form = document.querySelector("#community-form");
    const feedback = document.querySelector("#form-feedback");

    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const userName = document.querySelector("#user-name").value.trim();
        const topic = document.querySelector("#topic-category").value;
        const userEmail = document.querySelector("#user-email").value.trim();
        const userMessage = document.querySelector("#user-message").value.trim();

        if (userName && userEmail && topic && userMessage) {
            feedback.textContent = `Thank you, ${userName}! Your ${topic} message has been received by the FitLife Hub team.`;

            form.reset();
        } else {
            feedback.textContent = `Please complete all required fields before submitting.`;
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initDailyTips();
    renderFavoritesHome();
    initWorkoutFilters();
    initMealFilters();
    initContactForm();
});