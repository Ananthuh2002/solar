import React, { useState } from "react";
import "./SolarCalculator.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalculator, faRupeeSign, faSun } from '@fortawesome/free-solid-svg-icons';

const SolarCalculator = () => {
  const [monthlyBill, setMonthlyBill] = useState("");
  const [roofArea, setRoofArea] = useState("");
  const [results, setResults] = useState(null);

  const calculateSolar = () => {
    if (!monthlyBill || monthlyBill <= 0) {
      alert("Please enter a valid monthly electricity bill");
      return;
    }

    const bill = parseFloat(monthlyBill);
    const area = roofArea ? parseFloat(roofArea) : null;

    // Average calculations (Kerala rates)
    const avgUnitCost = 7.5; // Rs per unit
    const monthlyUnits = bill / avgUnitCost;
    const dailyUnits = monthlyUnits / 30;
    const systemSizeKW = dailyUnits / 4.5; // Assuming 4.5 hours of peak sun
    const systemSize = Math.ceil(systemSizeKW);

    // Cost estimation (Rs per kW)
    const costPerKW = 55000;
    const totalCost = systemSize * costPerKW;
    const subsidy = totalCost * 0.3; // 30% subsidy
    const netCost = totalCost - subsidy;

    // Savings
    const monthlySavings = bill * 0.9; // 90% reduction
    const yearlySavings = monthlySavings * 12;
    const paybackPeriod = (netCost / yearlySavings).toFixed(1);
    const lifetimeSavings = yearlySavings * 20; // 20 years

    // Roof area check
    const requiredArea = systemSize * 10; // 10 sqm per kW
    const areaStatus = area ? (area >= requiredArea ? "sufficient" : "insufficient") : null;

    setResults({
      systemSize,
      totalCost,
      subsidy,
      netCost,
      monthlySavings,
      yearlySavings,
      paybackPeriod,
      lifetimeSavings,
      requiredArea,
      areaStatus
    });
  };

  return (
    <section className="calculator-section">
      <div className="container">
        <div className="calculator-header">
          <h2 className="section-title">
            <FontAwesomeIcon icon={faCalculator} className="title-icon" />
            Solar Savings Calculator
          </h2>
          <p className="section-subtitle">Calculate your potential savings and system requirements</p>
        </div>

        <div className="calculator-content">
          <div className="calculator-form">
            <div className="form-group">
              <label>
                <FontAwesomeIcon icon={faRupeeSign} /> Monthly Electricity Bill (₹)
              </label>
              <input
                type="number"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(e.target.value)}
                placeholder="e.g., 5000"
                min="0"
              />
            </div>

            <div className="form-group">
              <label>
                <FontAwesomeIcon icon={faSun} /> Available Roof Area (sq. meters) - Optional
              </label>
              <input
                type="number"
                value={roofArea}
                onChange={(e) => setRoofArea(e.target.value)}
                placeholder="e.g., 100"
                min="0"
              />
            </div>

            <button className="calculate-btn" onClick={calculateSolar}>
              Calculate Savings
            </button>
          </div>

          {results && (
            <div className="calculator-results">
              <h3>Your Solar Solution</h3>
              
              <div className="results-grid">
                <div className="result-card primary">
                  <div className="result-label">Recommended System Size</div>
                  <div className="result-value">{results.systemSize} kW</div>
                </div>

                <div className="result-card">
                  <div className="result-label">Total Investment</div>
                  <div className="result-value">₹{results.totalCost.toLocaleString('en-IN')}</div>
                </div>

                <div className="result-card highlight">
                  <div className="result-label">After Subsidy (30%)</div>
                  <div className="result-value">₹{results.netCost.toLocaleString('en-IN')}</div>
                </div>

                <div className="result-card">
                  <div className="result-label">Monthly Savings</div>
                  <div className="result-value">₹{results.monthlySavings.toLocaleString('en-IN')}</div>
                </div>

                <div className="result-card">
                  <div className="result-label">Yearly Savings</div>
                  <div className="result-value">₹{results.yearlySavings.toLocaleString('en-IN')}</div>
                </div>

                <div className="result-card">
                  <div className="result-label">Payback Period</div>
                  <div className="result-value">{results.paybackPeriod} years</div>
                </div>

                <div className="result-card highlight">
                  <div className="result-label">20-Year Lifetime Savings</div>
                  <div className="result-value">₹{results.lifetimeSavings.toLocaleString('en-IN')}</div>
                </div>

                <div className="result-card">
                  <div className="result-label">Required Roof Area</div>
                  <div className="result-value">{results.requiredArea} sq. meters</div>
                  {results.areaStatus && (
                    <div className={`area-status ${results.areaStatus}`}>
                      {results.areaStatus === "sufficient" ? "✓ Sufficient" : "⚠ Insufficient"}
                    </div>
                  )}
                </div>
              </div>

              <div className="results-note">
                <p>* Calculations are estimates based on average conditions. Actual results may vary.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SolarCalculator;

