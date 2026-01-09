import { useState } from 'react';
import './App.css';

export default function Counter() {
  // State for count - stores the current count value
  const [count, setCount] = useState(0);
  
  // State for step - stores how much to increment/decrement by
  // Initial value is 1, and we ensure it never becomes 0
  const [step, setStep] = useState(1);

  // Handler for increment button
  const increment = () => {
    setCount(count + step);
  };

  // Handler for decrement button
  const decrement = () => {
    setCount(count - step);
  };

  // Handler for reset button - resets count to 0
  const reset = () => {
    setCount(0);
  };

  // Handler for double button - multiplies count by 2
  const double = () => {
    setCount(count * 2);
  };

  // Handler for step input change
  const handleStepChange = (e) => {
    const value = parseInt(e.target.value);
    // Validation: if step would be 0, set it to 1 instead
    setStep(value === 0 ? 1 : value);
  };

  return (
    <div className="counter-container">
      <div className="counter-card">
        <h1 className="counter-title">Counter App</h1>
        
        {/* Display current count */}
        <div className="count-display">
          <p className="count-label">Current Count</p>
          <p className="count-value">{count}</p>
        </div>

        {/* Step input */}
        <div className="step-container">
          <label className="step-label">Step Value</label>
          <input
            type="number"
            value={step}
            onChange={handleStepChange}
            className="step-input"
          />
          <p className="step-hint">
            Step cannot be 0 (auto-corrected to 1)
          </p>
        </div>

        {/* Buttons */}
        <div className="button-grid">
          <button onClick={increment} className="btn btn-increment">
            + Add {step}
          </button>
          <button onClick={decrement} className="btn btn-decrement">
            - Subtract {step}
          </button>
        </div>

        <div className="button-grid">
          <button onClick={reset} className="btn btn-reset">
            Reset
          </button>
          <button onClick={double} className="btn btn-double">
            Double
          </button>
        </div>
      </div>
    </div>
  );
}