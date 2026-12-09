document.addEventListener("DOMContentLoaded", function () {
  // BMI Calculator
  const bmiForm = document.getElementById("bmiForm");
  if (bmiForm) {
    bmiForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const weight = parseFloat(document.getElementById("bmiWeight").value);
      const heightCm = parseFloat(document.getElementById("bmiHeight").value);

      if (isNaN(weight) || isNaN(heightCm) || heightCm <= 0) return;

      const heightM = heightCm / 100;
      const bmiValue = weight / (heightM * heightM);
      const bmi = bmiValue.toFixed(1);
      let category = "";

      if (bmiValue < 18.5) category = "Underweight";
      else if (bmiValue < 25) category = "Normal weight";
      else if (bmiValue < 30) category = "Overweight";
      else category = "Obesity";

      const resultBox = document.getElementById("bmiResult");
      resultBox.innerHTML = `Your BMI is <strong>${bmi}</strong> — Category: <strong>${category}</strong>.`;
      resultBox.classList.remove("d-none");
    });
  }

  // Calorie Calculator
  const calorieForm = document.getElementById("calorieForm");
  if (calorieForm) {
    calorieForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const gender = document.getElementById("calGender").value;
      const age = parseFloat(document.getElementById("calAge").value);
      const weight = parseFloat(document.getElementById("calWeight").value);
      const height = parseFloat(document.getElementById("calHeight").value);
      const activity = parseFloat(document.getElementById("calActivity").value);

      if (isNaN(age) || isNaN(weight) || isNaN(height) || isNaN(activity)) return;

      let bmr = 10 * weight + 6.25 * height - 5 * age;
      bmr += gender === "male" ? 5 : -161;

      const maintenance = Math.round(bmr * activity);
      const cut = maintenance - 200;
      const bulk = maintenance + 100;

      const resultBox = document.getElementById("calorieResult");
      resultBox.innerHTML = `
        <strong>Daily Maintenance Intake:</strong> ${maintenance} kcal/day<br>
        <strong>Weight Loss (-200 kcal):</strong> ${cut} kcal/day<br>
        <strong>Lean Muscle Gain (+100 kcal):</strong> ${bulk} kcal/day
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
        message = `<strong>Green Light (Score: ${total}/9):</strong> Great recovery! Push for progressive overload today.`;
      } else if (total >= 5) {
        message = `<strong>Yellow Light (Score: ${total}/9):</strong> Solid day for normal volume, avoid going to total failure.`;
      } else {
        message = `<strong>Red Light (Score: ${total}/9):</strong> Low recovery! Best option is to take a rest day!.`;
      }

      const resultBox = document.getElementById("readinessResult");
      resultBox.innerHTML = message;
      resultBox.classList.remove("d-none");
    });
  }
});