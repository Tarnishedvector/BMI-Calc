import { useState } from 'react';
import './App.css';

function App() {
  const [bw, setBw] = useState('');
  const [hgt, setHgt] = useState('');

  function calculateBMI() {
    if (bw && hgt) {
      const heightInMeters = Number(hgt) / 100;
      return (Number(bw) / (heightInMeters * heightInMeters)).toFixed(2);
    }
    return null;
  }

  const bmi = calculateBMI();

  function getBMICategory(bmi) {
    if (!bmi) return '';
    if (bmi < 18.5) return 'You are underweight';
    if (bmi >= 18.5 && bmi < 24.9) return 'You have a normal weight';
    if (bmi >= 25 && bmi < 29.9) return 'You are overweight';
    return 'You are obese';
  }

  return (
    <div className="App">
      <div className="container">
        <h1>BMI Calculator</h1>

        <div className="input-field">
          <label>Weight (kg)</label>
          <input
            type="number"
            value={bw}
            placeholder="Enter your weight"
            onChange={(e) => setBw(e.target.value)}
          />
        </div>

        <div className="input-field">
          <label>Height (cm)</label>
          <input
            type="number"
            value={hgt}
            placeholder="Enter your height"
            onChange={(e) => setHgt(e.target.value)}
          />
        </div>

        <div className="result">
          {bmi && (
            <>
              <h2>Your BMI: {bmi}</h2>
              <p className="category">{getBMICategory(bmi)}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
