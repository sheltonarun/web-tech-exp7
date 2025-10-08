import React, { useState } from "react";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");
  const [color, setColor] = useState("");

  const calculateBMI = () => {
    if (height === "" || weight === "") {
      alert("Please enter both height and weight!");
      return;
    }

    if (height <= 0 || weight <= 0) {
      alert("Height and weight must be positive values!");
      return;
    }
    const bmiValue = weight / Math.pow(height / 100, 2);
    setBmi(bmiValue.toFixed(2));
    let bmiStatus = "";
    let statusColor = "";

    if (bmiValue < 18.5) {
      bmiStatus = "Underweight";
      statusColor = "text-info";
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
      bmiStatus = "Normal weight";
      statusColor = "text-success";
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      bmiStatus = "Overweight";
      statusColor = "text-warning";
    } else {
      bmiStatus = "Obese";
      statusColor = "text-danger";
    }

    setStatus(bmiStatus);
    setColor(statusColor);
  };

  const resetFields = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setStatus("");
    setColor("");
  };

  return (
  <div
    className="d-flex justify-content-center align-items-center"
    style={{
      height: "100vh",
      background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
    }}
  >
    <div className="card shadow p-4" style={{ width: "100%", maxWidth: "450px" }}>
      <h2 className="text-center mb-4">BMI Calculator</h2>

      <div className="mb-3">
        <label className="form-label">Height (in cm)</label>
        <input
          type="number"
          className="form-control"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Enter height"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Weight (in kg)</label>
        <input
          type="number"
          className="form-control"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight"
        />
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-primary w-100" onClick={calculateBMI}>
          Calculate BMI
        </button>
        <button className="btn btn-secondary w-100" onClick={resetFields}>
          Reset
        </button>
      </div>

      {bmi && (
        <div className="text-center mt-4">
          <h4>Your BMI: {bmi}</h4>
          <h5 className={color}>Status: {status}</h5>
        </div>
      )}
    </div>
  </div>
);
}
export default App;
