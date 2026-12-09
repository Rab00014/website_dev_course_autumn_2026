// BMI Calculator
const bmiForm = document.getElementById("bmiForm");
if (bmiForm) {
  bmiForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const weight = parseFloat(document.getElementById("bmiWeight").value);
    const heightCm = parseFloat(document.getElementById("bmiHeight").value);
    const heightM = heightCm / 100;

    const bmi = (weight / (heightM * heightM)).toFixed(1);
    let category = "";

    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal weight";
    else if (bmi < 30) category = "Overweight";
    else category = "Obesity";

    const resultBox = document.getElementById("bmiResult");
    resultBox.innerHTML = `Your BMI is <strong>${bmi}</strong> (${category}).`;
    resultBox.classList.remove("d-none");
  });
}

// Calorie (TDEE) Calculator using Mifflin-St Jeor equation
const calorieForm = document.getElementById("calorieForm");
if (calorieForm) {
  calorieForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const gender = document.getElementById("calGender").value;
    const age = parseFloat(document.getElementById("calAge").value);
    const weight = parseFloat(document.getElementById("calWeight").value);
    const height = parseFloat(document.getElementById("calHeight").value);
    const activity = parseFloat(document.getElementById("calActivity").value);

    let bmr = 10 * weight + 6.25 * height - 5 * age;
    bmr += gender === "male" ? 5 : -161;

    const maintenance = Math.round(bmr * activity);
    const cut = maintenance - 400;
    const bulk = maintenance + 300;

    const resultBox = document.getElementById("calorieResult");
    resultBox.innerHTML = `
      <strong>Maintenance:</strong> ${maintenance} kcal/day<br>
      <strong>Weight Loss (-400):</strong> ${cut} kcal/day<br>
      <strong>Lean Muscle Gain (+300):</strong> ${bulk} kcal/day
    `;
    resultBox.classList.remove("d-none");
  });
}

// Training Readiness Test
const readinessForm = document.getElementById("readinessForm");
if (readinessForm) {
  readinessForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const sleep = parseInt(document.getElementById("sleepHours").value, 10);
    const soreness = parseInt(document.getElementById("sorenessLevel").value, 10);
    const energy = parseInt(document.getElementById("energyLevel").value, 10);

    const total = sleep + soreness + energy;
    let message = "";

    if (total >= 8) {
      message = "<strong>Green Light (Score: " + total + "/9):</strong> Great recovery! Push for progressive overload today.";
    } else if (total >= 5) {
      message = "<strong>Yellow Light (Score: " + total + "/9):</strong> Solid day for normal volume, avoid going to total failure.";
    } else {
      message = "<strong>Red Light (Score: " + total + "/9):</strong> Low recovery—keep it light, focus on technique, or take a rest day.";
    }

    const resultBox = document.getElementById("readinessResult");
    resultBox.innerHTML = message;
    resultBox.classList.remove("d-none");
  });
}