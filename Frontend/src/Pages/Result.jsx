
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const { name, age, gender, height, weight } = location.state || {};

  if (!location.state) {
    return (
      <div className="result-page">
        <div className="no-result">
          <h1>No Data Found</h1>
          <button
            className="result-back-btn"
            onClick={() => navigate("/bmi")}
          >
            Back to BMI
          </button>
        </div>
      </div>
    );
  }

  const h = Number(height) / 100;
  const w = Number(weight);
  const a = Number(age);

  // BMI CALCULATION
  const bmi = w / (h * h);
  const score = bmi.toFixed(1);

  // BMI CATEGORY
  let category = "";
  let categoryColor = "";

  if (bmi < 18.5) {
    category = "Underweight";
    categoryColor = "#60a5fa";
  } else if (bmi < 25) {
    category = "Normal Weight";
    categoryColor = "#8bff6a";
  } else if (bmi < 30) {
    category = "Overweight";
    categoryColor = "#facc15";
  } else {
    category = "Obese";
    categoryColor = "#fb7185";
  }

  // BMR CALCULATION
  let bmr = 0;

  if (gender === "Male") {
    bmr = 10 * w + 6.25 * Number(height) - 5 * a + 5;
  } else {
    bmr = 10 * w + 6.25 * Number(height) - 5 * a - 161;
  }

  // DAILY CALORIES
  const calories = Math.round(bmr * 1.2);

  // WALKING STEPS
  let steps = 7000;

  if (bmi < 18.5) {
    steps = 6000;
  } else if (bmi < 25) {
    steps = 8000;
  } else if (bmi < 30) {
    steps = 7000;
  } else {
    steps = 6000;
  }

  // WORKOUT SETS & REPS
  let sets = 3;
  let reps = 15;

  if (bmi < 18.5) {
    sets = 3;
    reps = 10;
  } else if (bmi < 25) {
    sets = 3;
    reps = 15;
  } else if (bmi < 30) {
    sets = 3;
    reps = 12;
  } else {
    sets = 2;
    reps = 10;
  }

  // WORKOUT PLAN
  const workouts = [
    { name: "Squats" },
    { name: "Push-ups" },
    { name: "Lunges" },
    { name: "Dumbbell Rows" },
    { name: "Shoulder Press" },
    { name: "Plank" },
    { name: "Jumping Jacks" },
    { name: "Mountain Climbers" },
  ];

  return (
    <div className="result-page">
      <div className="result-container">

        {/* TOP HEADER */}
        <div className="result-top">
          <button
            className="result-back-btn"
            onClick={() => navigate("/bmi")}
          >
            ← Back to BMI
          </button>

          <div className="result-header">
            <h1>
              Your <span>Fitness Report</span>
            </h1>

            <p className="result-welcome">
              Hello, {name}! Your results are ready.
            </p>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="result-grid">

          {/* LEFT SIDE */}
          <div className="result-left">

            {/* BMI SCORE */}
            <div className="result-card bmi-result-card">
              <h2>BMI Score</h2>

              <div
                className="bmi-circle"
                style={{ "--bmi-color": categoryColor }}
              >
                <span className="bmi-label">YOUR BMI</span>
                <h3>{score}</h3>
                <span className="bmi-unit">kg/m²</span>
              </div>

              <h3
                className="bmi-category"
                style={{ color: categoryColor }}
              >
                {category}
              </h3>

              <p className="bmi-description">
                Based on your height & weight
              </p>
            </div>

            {/* WALKING STEPS */}
            <div className="result-card steps-card">
              <h2>Daily Walking</h2>

              <div className="steps-icon">🚶</div>

              <h3>{steps.toLocaleString("en-IN")}</h3>

              <p>Steps per day</p>

              <div className="steps-progress">
                <div
                  className="steps-progress-fill"
                  style={{ width: `${(steps / 10000) * 100}%` }}
                ></div>
              </div>

              <small>Daily walking target</small>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="result-right">

            {/* WORKOUT CARD */}
            <div className="result-card workout-card">
              <div className="workout-heading">
                <div>
                  <h2>Full Body Workout</h2>
                  <p>Common workout plan based on your data</p>
                </div>

                <span className="workout-icon">💪</span>
              </div>

              {/* SETS / REPS / REST */}
              <div className="workout-summary">
                <div>
                  <span>Sets</span>
                  <h3>{sets}</h3>
                </div>

                <div>
                  <span>Reps</span>
                  <h3>{reps}</h3>
                </div>

                <div>
                  <span>Rest</span>
                  <h3>60 sec</h3>
                </div>
              </div>

              {/* WORKOUT LIST */}
              <div className="workout-list">
                {workouts.map((workout, index) => (
                  <div className="workout-item" key={index}>
                    <span className="workout-number">
                      {index + 1}
                    </span>

                    <span className="workout-name">
                      {workout.name}
                    </span>

                    <span className="workout-count">
                      {sets} × {reps} reps
                    </span>
                  </div>
                ))}
              </div>

              <p className="workout-footer">
                {sets} sets × {reps} reps per exercise · Rest 60 sec
          between sets
              </p>
            </div>

            {/* CALORIES CARD */}
            <div className="result-card calorie-card">
              <div>
                <h2>Daily Calorie Requirement</h2>
                <p>Estimated maintenance calories</p>
              </div>

              <div className="calorie-value">
                {calories.toLocaleString("en-IN")}
                <span> kcal/day</span>
              </div>

              <div className="calorie-info">
                <span>Estimated BMR</span>
                <strong>{Math.round(bmr)} kcal</strong>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="personalized-note">
           Your results and fitness plan are personalized using your age,
          gender, height and weight.
        </div>
      </div>
    </div>
  );
}

export default Result;
