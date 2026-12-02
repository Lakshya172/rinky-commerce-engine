'use client';

import { useState } from 'react';

export default function GoldCalculator({ karats }) {
  const [weight, setWeight] = useState('10');
  const [karat, setKarat] = useState(22);
  const input = weight.trim();
  const grams = Number(input);
  const valid = /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(input) && Number.isFinite(grams) && grams > 0;
  const estimate = valid ? grams * (karat / 24) : null;
  const formatted = valid ? estimate.toLocaleString('en-IN', { maximumSignificantDigits: 6 }) : '—';

  return (
    <section className="card calculator" aria-labelledby="calculator-title">
      <h2 id="calculator-title">Gold content calculator</h2>
      <p>Use the metal weight in grams. Exclude stones and other non-gold fittings.</p>
      <div className="fields">
        <label>Weight (g)
          <input inputMode="decimal" value={weight} onChange={e => setWeight(e.target.value)}
            aria-invalid={!valid && input !== ''} aria-describedby="weight-help" />
        </label>
        <label>Gold purity
          <select value={karat} onChange={e => setKarat(Number(e.target.value))}>
            {karats.map(k => <option key={k} value={k}>{k} KT</option>)}
          </select>
        </label>
      </div>
      <p id="weight-help">{valid ? 'Pure gold ≈ metal weight × karat ÷ 24.' : 'Enter a positive weight in grams.'}</p>
      <output aria-live="polite"><strong>{formatted}{valid && ' g'}</strong>Estimated pure gold</output>
    </section>
  );
}
