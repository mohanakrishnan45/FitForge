import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BMI() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !age || !gender || !height || !weight) {
      alert("Please fill in all details!");
      return;
    }

    if (
      Number(age) <= 0 ||
      Number(height) <= 0 ||
      Number(weight) <= 0
    ) {
      alert("Please enter valid details!");
      return;
    }

    navigate("/result", {
      state: {
        name,
        age,
        gender,
        height,
        weight,
      },
    });
  }

  return (
    <div className="bmi-page">
      <div className="bmi-container">

        <h1>
          BMI <span>Calculator</span>
        </h1>

        <p>Enter your details to discover your fitness level</p>

        <form className="bmi-form" onSubmit={handleSubmit}>

          {/* NAME */}
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z\s]/g, ""))}
            />
          </div>

          {/* AGE AND GENDER */}
          <div className="form-row">

            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                placeholder="Enter your age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

          </div>

          {/* HEIGHT AND WEIGHT */}
          <div className="form-row">

            <div className="form-group">
              <label>Height (cm)</label>
              <input
                type="number"
                placeholder="Enter height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Weight (kg)</label>
              <input
                type="number"
                placeholder="Enter weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>

          </div>

          {/* BUTTON */}
          <button type="submit" className="bmi-btn">
            Calculate BMI & See Results
          </button>

        </form>
      </div>
    </div>
  );
}

export default BMI;