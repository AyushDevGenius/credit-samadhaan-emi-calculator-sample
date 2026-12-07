
import { useState } from 'react';

function App() {
  const [amount, setAmount] = useState('1000000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const formatMoney = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(value);

  function calculateEMI(e) {
    e.preventDefault();

    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (
      !amount.trim() ||
      !rate.trim() ||
      !tenure.trim() ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      principal > 1000000000 ||
      annualRate < 0 ||
      annualRate > 100 ||
      years <= 0 ||
      years > 40
    ) {
      setError('Please enter valid loan details. Amount must be positive, interest rate 0–100%, and tenure up to 40 years.');
      setResult(null);
      return;
    }

    setError('');

    const monthlyRate = annualRate / 1200;
    const months = Math.round(years * 12);

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const power = Math.pow(1 + monthlyRate, months);
      emi = principal * monthlyRate * power / (power - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({
      emi,
      totalPayment,
      totalInterest,
      months,
      principal
    });
  }

  function resetCalculator() {
    setAmount('1000000');
    setRate('8.5');
    setTenure('5');
    setResult(null);
    setError('');
  }

  const principalPercent = result
    ? (result.principal / result.totalPayment) * 100
    : 0;

  const interestPercent = result ? 100 - principalPercent : 0;

  return (
    <main className="app">

      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      {/* Credit Samadhaan branding */}
      <nav className="navbar">

        <div className="brand">
          <div className="brand-icon">
            <span>C</span>
            <i></i>
          </div>

          <div className="brand-text">
            <strong>CREDIT SAMADHAAN</strong>
            <small>WE FIX CREDIT</small>
          </div>
        </div>

        <div className="nav-tag">
          <span className="live-dot"></span>
          FINANCIAL CALCULATOR
        </div>

      </nav>

      {/* Hero */}
      <section className="hero">

        <div className="hero-label">
          <span>✦</span>
          SMART FINANCIAL PLANNING
        </div>

        <h1>
          Plan your loan.
          <br />
          <span>Know your EMI.</span>
        </h1>

        <p>
          Calculate your monthly instalments, understand
          interest costs and make informed financial decisions.
        </p>

      </section>

      {/* Main dashboard */}
      <section className="dashboard">

        {/* Input panel */}
        <div className="calculator-panel">

          <div className="panel-heading">
            <div>
              <span className="section-label">01 / LOAN DETAILS</span>
              <h2>Configure your loan</h2>
              <p>Enter your loan information below.</p>
            </div>

            <div className="heading-icon">₹</div>
          </div>

          <form onSubmit={calculateEMI} noValidate>

            <div className="form-group">
              <label htmlFor="amount">Loan amount</label>

              <div className="input-box">
                <span className="input-prefix">₹</span>

                <input
                  id="amount"
                  type="number"
                  min="1"
                  max="1000000000"
                  step="1"
                  value={amount}
                  placeholder="Enter loan amount"
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setResult(null);
                    setError('');
                  }}
                />

                <span className="input-suffix">INR</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="rate">Annual interest rate</label>

              <div className="input-box">
                <input
                  id="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={rate}
                  placeholder="Enter interest rate"
                  onChange={(e) => {
                    setRate(e.target.value);
                    setResult(null);
                    setError('');
                  }}
                />

                <span className="input-suffix">%</span>
              </div>

              <small className="field-hint">
                Enter the annual interest rate offered by your lender.
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="tenure">Loan tenure</label>

              <div className="input-box">
                <input
                  id="tenure"
                  type="number"
                  min="0.1"
                  max="40"
                  step="0.1"
                  value={tenure}
                  placeholder="Enter tenure"
                  onChange={(e) => {
                    setTenure(e.target.value);
                    setResult(null);
                    setError('');
                  }}
                />

                <span className="input-suffix">YEARS</span>
              </div>
            </div>

            {error && (
              <div className="error-message">
                <span>!</span>
                {error}
              </div>
            )}

            <div className="button-group">

              <button type="submit" className="calculate-btn">
                Calculate EMI <span>→</span>
              </button>

              <button
                type="button"
                className="reset-btn"
                onClick={resetCalculator}
                aria-label="Reset calculator"
              >
                ↻
              </button>

            </div>

          </form>

          <div className="secure-note">
            <span>✦</span>
            Your calculations happen locally in your browser.
          </div>

        </div>

        {/* Results panel */}
        <div className="result-panel">

          <div className="result-top">
            <span className="section-label">02 / YOUR ESTIMATE</span>

            <span className="result-status">
              <span className="live-dot"></span>
              {result ? 'CALCULATED' : 'READY'}
            </span>
          </div>

          <div className="emi-display">
            <p>YOUR MONTHLY EMI</p>

            <h2>
              {result ? formatMoney(result.emi) : '₹ —'}
            </h2>

            <span className="emi-caption">
              Your estimated monthly instalment
            </span>
          </div>

          <div className="result-divider"></div>

          <div className="result-details">

            <div className="detail-row">
              <div className="detail-name">
                <span className="detail-dot principal-dot"></span>
                Principal amount
              </div>

              <strong>
                {result ? formatMoney(result.principal) : '₹ —'}
              </strong>
            </div>

            <div className="detail-row">
              <div className="detail-name">
                <span className="detail-dot interest-dot"></span>
                Total interest
              </div>

              <strong>
                {result ? formatMoney(result.totalInterest) : '₹ —'}
              </strong>
            </div>

            <div className="detail-row">
              <div className="detail-name">
                <span className="detail-dot payment-dot"></span>
                Total payment
              </div>

              <strong className="total-value">
                {result ? formatMoney(result.totalPayment) : '₹ —'}
              </strong>
            </div>

          </div>

          {/* Donut chart */}
          <div className="breakdown-section">

            <div className="breakdown-heading">
              <span>Payment breakdown</span>
              <span>{result ? '100%' : '—'}</span>
            </div>

            <div className="donut-wrapper">

              <div
                className="donut-chart"
                style={{
                  background: result
                    ? `conic-gradient(
                        #285aa3 0% ${principalPercent}%,
                        #39952d ${principalPercent}% 100%
                      )`
                    : '#35435b'
                }}
              >
                <div className="donut-center">
                  <strong>
                    {result ? `${principalPercent.toFixed(1)}%` : '—'}
                  </strong>
                  <span>Principal</span>
                </div>
              </div>

              <div className="donut-legend">

                <div>
                  <span className="legend-blue"></span>
                  <div>
                    <small>Principal</small>
                    <strong>
                      {result ? `${principalPercent.toFixed(1)}%` : '—'}
                    </strong>
                  </div>
                </div>

                <div>
                  <span className="legend-green"></span>
                  <div>
                    <small>Interest</small>
                    <strong>
                      {result ? `${interestPercent.toFixed(1)}%` : '—'}
                    </strong>
                  </div>
                </div>

              </div>

            </div>

          </div>

          <div className="result-footer">

            <div>
              <span>REPAYMENT PERIOD</span>
              <strong>
                {result ? `${result.months} months` : '—'}
              </strong>
            </div>

            <div>
              <span>INTEREST RATE</span>
              <strong>{rate || '—'}%</strong>
            </div>

          </div>

        </div>

      </section>

      {/* Features */}
      <section className="info-section">

        <div className="info-item">
          <div className="info-icon">01</div>
          <div>
            <strong>Instant calculations</strong>
            <p>Get your estimated EMI in seconds.</p>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon">02</div>
          <div>
            <strong>Clear breakdown</strong>
            <p>Understand principal and interest.</p>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon">03</div>
          <div>
            <strong>Smarter planning</strong>
            <p>Explore different loan scenarios.</p>
          </div>
        </div>

      </section>

      <footer className="footer">
        <span>CREDIT SAMADHAAN © 2026</span>
        <span>Plan better. Borrow smarter.</span>
      </footer>

      <p className="disclaimer">
        This calculator provides estimates only. Actual loan terms,
        fees and repayment amounts may vary by lender.
      </p>

    </main>
  );
}

export default App;


