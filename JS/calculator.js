function calculateBMI() {

    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight <= 0 || height <= 0 || weight === "" || height === "") {
        document.getElementById("bmi-result").innerHTML =
            "Please enter valid weight and height!";
        return;
    }

    height = height / 100;

    let bmi = weight / (height * height);

    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } 
    else if (bmi < 25) {
        category = "Normal Weight";
    } 
    else if (bmi < 30) {
        category = "Overweight";
    } 
    else {
        category = "Obese";
    }

    document.getElementById("bmi-result").innerHTML =
        "Your BMI is: " + bmi.toFixed(2) +
        "<br>Category: " + category;
}
function calculateWater() {

    let weight = document.getElementById("water-weight").value;

    if (weight === "" || weight <= 0) {
        document.getElementById("water-result").innerHTML =
            "Please enter a valid weight!";
        return;
    }

    let water = weight * 35;
    let liters = water / 1000;

    document.getElementById("water-result").innerHTML =
        "Your daily water needs: " + liters.toFixed(2) + " Liters";
}
function calculateCalories() {

    let weight = Number(document.getElementById("cal-weight").value);
    let height = Number(document.getElementById("cal-height").value);
    let age = Number(document.getElementById("age").value);

    let gender = document.getElementById("gender").value;
    let activity = Number(document.getElementById("activity").value);

    if (weight <= 0 || height <= 0 || age <= 0 ||
        gender === "" || activity === 0) {

        document.getElementById("calories-result").innerHTML =
            "Please fill in all fields correctly!";
        return;
    }

    let bmr;

    if (gender === "male") {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    let calories = bmr * activity;

    document.getElementById("calories-result").innerHTML =
        "Your daily calories: " + Math.round(calories) + " kcal";
}
