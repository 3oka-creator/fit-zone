// FITZONE Workout JavaScript

// Selected Options

let selectedLevel = "Beginner";
let selectedDays = 4;
let selectedSplit = "PPL";


// Training Level

const levelCards = document.querySelectorAll(".level-card");

levelCards.forEach(card => {

    card.addEventListener("click", function () {

        levelCards.forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");

        selectedLevel = this.dataset.level;

    });

});


// Training Days

const dayCards = document.querySelectorAll(".day-card");

dayCards.forEach(card => {

    card.addEventListener("click", function () {

        dayCards.forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");

        selectedDays = Number(this.dataset.days);

    });

});


// Workout Split

const splitCards = document.querySelectorAll(".split-card");

splitCards.forEach(card => {

    card.addEventListener("click", function () {

        splitCards.forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");

        selectedSplit = this.dataset.split;

    });

});


// Exercises Database

const exercises = {

    Chest: [
        {
            name: "Bench Press",
            sets: 3,
            reps: "10-12",
            rest: "90 sec"
        },
        {
            name: "Incline Dumbbell Press",
            sets: 3,
            reps: "10-12",
            rest: "60 sec"
        },
        {
            name: "Chest Fly",
            sets: 3,
            reps: "12-15",
            rest: "60 sec"
        }
    ],

    Back: [
        {
            name: "Lat Pulldown",
            sets: 3,
            reps: "10-12",
            rest: "60 sec"
        },
        {
            name: "Seated Cable Row",
            sets: 3,
            reps: "10-12",
            rest: "60 sec"
        },
        {
            name: "Deadlift",
            sets: 3,
            reps: "6-8",
            rest: "120 sec"
        }
    ],

    Arms: [
        {
            name: "Bicep Curl",
            sets: 3,
            reps: "12",
            rest: "60 sec"
        },
        {
            name: "Triceps Pushdown",
            sets: 3,
            reps: "12",
            rest: "60 sec"
        },
        {
            name: "Hammer Curl",
            sets: 3,
            reps: "12",
            rest: "60 sec"
        }
    ],

    Shoulders: [
        {
            name: "Shoulder Press",
            sets: 3,
            reps: "10-12",
            rest: "90 sec"
        },
        {
            name: "Lateral Raise",
            sets: 3,
            reps: "12-15",
            rest: "60 sec"
        }
    ],

    Legs: [
        {
            name: "Squat",
            sets: 3,
            reps: "10-12",
            rest: "120 sec"
        },
        {
            name: "Leg Press",
            sets: 3,
            reps: "12",
            rest: "90 sec"
        },
        {
            name: "Leg Curl",
            sets: 3,
            reps: "12",
            rest: "60 sec"
        }
    ],

    Abs: [
        {
            name: "Crunches",
            sets: 3,
            reps: "15",
            rest: "45 sec"
        },
        {
            name: "Plank",
            sets: 3,
            reps: "30-45 sec",
            rest: "45 sec"
        }
    ]

};


// Select Muscle

const muscleCards = document.querySelectorAll(".muscle-card");

const exerciseContainer =
    document.getElementById("exercise-container");

const exerciseTitle =
    document.getElementById("exercise-title");

const exerciseDescription =
    document.getElementById("exercise-description");


muscleCards.forEach(card => {

    card.addEventListener("click", function () {

        muscleCards.forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");

        const muscle = this.dataset.muscle;

        showExercises(muscle);

    });

});


// Display Exercises

function showExercises(muscle) {

    exerciseTitle.textContent = muscle + " Exercises";

    exerciseDescription.textContent =
        "Exercises for your " + muscle + " muscles.";

    exerciseContainer.innerHTML = "";

    exercises[muscle].forEach(exercise => {

        const card = document.createElement("div");

        card.className = "exercise-card";

        card.innerHTML = `
            <h3>${exercise.name}</h3>

            <p>Sets: ${exercise.sets}</p>

            <p>Reps: ${exercise.reps}</p>

            <p>Rest: ${exercise.rest}</p>

            <button class="add-btn">
                Add to Favorites
            </button>
        `;

        const button = card.querySelector(".add-btn");

        button.addEventListener("click", function () {

            let favorites = JSON.parse(
                localStorage.getItem("favorites") || "[]"
            );

            if (favorites.includes(exercise.name)) {
                alert("This exercise is already in favorites!");
                return;
            }

            favorites.push(exercise.name);

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            );

            this.textContent = "Added ✓";

        });

        exerciseContainer.appendChild(card);

    });

}


// Selected options can be used later
console.log({
    selectedLevel,
    selectedDays,
    selectedSplit
});
// =========================
// GENERATE WORKOUT PLAN
// =========================

const generateButton = document.getElementById("generate-plan");
const planResult = document.getElementById("plan-result");

const weeklyPlans = {

    "PPL": {
        3: ["Push", "Pull", "Legs"],
        4: ["Push", "Pull", "Legs", "Push"],
        5: ["Push", "Pull", "Legs", "Push", "Pull"],
        6: ["Push", "Pull", "Legs", "Push", "Pull", "Legs"]
    },

    "Upper Lower": {
        3: ["Upper Body", "Lower Body", "Upper Body"],
        4: ["Upper Body", "Lower Body", "Upper Body", "Lower Body"],
        5: ["Upper Body", "Lower Body", "Upper Body", "Lower Body", "Full Body"],
        6: ["Upper Body", "Lower Body", "Upper Body", "Lower Body", "Upper Body", "Lower Body"]
    },

    "Full Body": {
        3: ["Full Body A", "Full Body B", "Full Body C"],
        4: ["Full Body A", "Full Body B", "Full Body C", "Full Body A"],
        5: ["Full Body A", "Full Body B", "Full Body C", "Full Body A", "Full Body B"],
        6: ["Full Body A", "Full Body B", "Full Body C", "Full Body A", "Full Body B", "Full Body C"]
    },

    "Bro Split": {
        3: ["Chest + Triceps", "Back + Biceps", "Legs + Shoulders"],
        4: ["Chest", "Back", "Shoulders", "Legs + Arms"],
        5: ["Chest", "Back", "Shoulders", "Arms", "Legs"],
        6: ["Chest", "Back", "Shoulders", "Arms", "Legs", "Abs"]
    }
};

// Workout details based on selected level

const levelSettings = {
    "Beginner": {
        sets: 2,
        reps: "10-12",
        rest: "60 seconds"
    },

    "Intermediate": {
        sets: 3,
        reps: "8-12",
        rest: "60-90 seconds"
    },

    "Advanced": {
        sets: 4,
        reps: "8-12",
        rest: "90 seconds"
    }
};

generateButton.addEventListener("click", function() {

    const days = weeklyPlans[selectedSplit][selectedDays];
    const settings = levelSettings[selectedLevel];

    const weekDays = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    planResult.innerHTML = "";

    weekDays.forEach(function(day, index) {

        const card = document.createElement("div");
        card.className = "plan-day";

        if (index < days.length) {

            card.innerHTML = `
                <h3>${day}</h3>
                <p><strong>Workout:</strong> ${days[index]}</p>
                <p><strong>Level:</strong> ${selectedLevel}</p>
                <p><strong>Sets:</strong> ${settings.sets}</p>
                <p><strong>Reps:</strong> ${settings.reps}</p>
                <p><strong>Rest:</strong> ${settings.rest}</p>
            `;

        } else {

            card.classList.add("rest-day");

            card.innerHTML = `
                <h3>${day}</h3>
                <p>Rest Day 😴</p>
                <p>Recover and get ready for your next workout!</p>
            `;
        }

        planResult.appendChild(card);

    });

    planResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});