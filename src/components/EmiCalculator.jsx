import { useState, useMemo, useRef } from 'react';
import { Home, Percent, TrendingUp, Calendar, ArrowUpRight } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal';

export default function EmiCalculator() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .section-title',
    paragraphSelector: '.calc-intro__desc',
    imageSelector: '',
    blockSelector: '.calc-layout',
  });

  const [priceCr, setPriceCr] = useState(6.0);
  const [downPct, setDownPct] = useState(20);
  const [rateAnnual, setRateAnnual] = useState(9.6);
  const [years, setYears] = useState(19);

  const calc = useMemo(() => {
    const totalPrice = priceCr * 10000000;
    const downAmt = totalPrice * (downPct / 100);
    const principal = totalPrice - downAmt;
    const r = rateAnnual / 12 / 100;
    const n = years * 12;

    const emi =
      (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - principal;

    return {
      emi: `₹${Math.round(emi).toLocaleString('en-IN')}`,
      loan: `₹${(principal / 10000000).toFixed(2)} Cr`,
      downAmt:
        downAmt >= 10000000
          ? `₹${(downAmt / 10000000).toFixed(2)} Cr`
          : `₹${(downAmt / 100000).toFixed(2)} L`,
      interest: `₹${(totalInterest / 10000000).toFixed(2)} Cr`,
    };
  }, [priceCr, downPct, rateAnnual, years]);

  return (
    <section id="calculator" ref={sectionRef} className="section section--ivory calc-sec">
      <div className="container calc-inner">
        <div className="calc-layout">
          <div className="calc-intro">
            <span className="eyebrow eyebrow--dark">Financial Planning</span>
            <h2 className="section-title section-title--dark">
              Mortgage &amp; <br />
              EMI Estimator
            </h2>
            <p className="calc-intro__desc">
              Plan your investment with a transparent, real-time calculator.
            </p>
          </div>

          <div className="calc-sliders">
            <div className="slider-group">
              <div className="slider-group__head">
                <label htmlFor="calc-price">
                  <Home size={14} className="icon-gold" /> Property Price
                </label>
                <span className="slider-group__val">
                  ₹{priceCr.toFixed(2)} Cr
                </span>
              </div>
              <input
                id="calc-price"
                type="range"
                min="1"
                max="20"
                step="0.5"
                value={priceCr}
                onChange={(e) => setPriceCr(parseFloat(e.target.value))}
              />
              <div className="slider-group__bounds">
                <span>₹1 Cr</span>
                <span>₹20 Cr</span>
              </div>
            </div>

            <div className="slider-group">
              <div className="slider-group__head">
                <label htmlFor="calc-down">
                  <Percent size={14} className="icon-gold" /> Down Payment
                </label>
                <span className="slider-group__val">{downPct}%</span>
              </div>
              <input
                id="calc-down"
                type="range"
                min="10"
                max="60"
                step="5"
                value={downPct}
                onChange={(e) => setDownPct(parseFloat(e.target.value))}
              />
              <div className="slider-group__bounds">
                <span>10%</span>
                <span>60%</span>
              </div>
            </div>

            <div className="slider-group">
              <div className="slider-group__head">
                <label htmlFor="calc-rate">
                  <TrendingUp size={14} className="icon-gold" /> Interest Rate (P.A.)
                </label>
                <span className="slider-group__val">
                  {rateAnnual.toFixed(1)}%
                </span>
              </div>
              <input
                id="calc-rate"
                type="range"
                min="6.5"
                max="12"
                step="0.1"
                value={rateAnnual}
                onChange={(e) => setRateAnnual(parseFloat(e.target.value))}
              />
              <div className="slider-group__bounds">
                <span>6.5%</span>
                <span>12%</span>
              </div>
            </div>

            <div className="slider-group">
              <div className="slider-group__head">
                <label htmlFor="calc-tenure">
                  <Calendar size={14} className="icon-gold" /> Loan Tenure
                </label>
                <span className="slider-group__val">{years} Years</span>
              </div>
              <input
                id="calc-tenure"
                type="range"
                min="5"
                max="30"
                step="1"
                value={years}
                onChange={(e) => setYears(parseInt(e.target.value, 10))}
              />
              <div className="slider-group__bounds">
                <span>5 Yrs</span>
                <span>30 Yrs</span>
              </div>
            </div>
          </div>

          <div className="calc-summary">
            <p className="calc-summary__eyebrow">Estimated Monthly EMI</p>
            <div className="calc-summary__emi">{calc.emi}</div>

            <div className="calc-summary__rows">
              <div className="calc-summary__row">
                <span>Loan Amount</span>
                <span>{calc.loan}</span>
              </div>
              <div className="calc-summary__row">
                <span>Down Payment</span>
                <span>{calc.downAmt}</span>
              </div>
              <div className="calc-summary__row">
                <span>Total Interest</span>
                <span>{calc.interest}</span>
              </div>
            </div>

            <a
              href="#consultation"
              className="btn btn--gold btn--pill calc-summary__cta"
            >
              Speak to a Mortgage Advisor
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
