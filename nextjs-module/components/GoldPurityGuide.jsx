'use client';

import { useState } from 'react';

export default function GoldPurityGuide({ karats }) {
  const [selected, setSelected] = useState(22);
  const percent = selected / 24 * 100;
  return (
    <section className="purity card" aria-labelledby="purity-title">
      <h2 id="purity-title">Gold purity guide</h2>
      <p>Karat measures the parts of gold in 24 parts of alloy, by weight.</p>
      <div className="choices" role="group" aria-label="Gold purity">
        {karats.map(k => (
          <button key={k} type="button" aria-pressed={selected === k}
            onClick={() => setSelected(k)}>{k} KT</button>
        ))}
      </div>
      <div className="reading" aria-live="polite">
        <strong>{Number(percent.toFixed(2))}%</strong>
        <span>Nominal purity · {selected} KT</span>
      </div>
      <div className="scale" aria-hidden="true"><span style={{ width: percent + '%' }} /></div>
    </section>
  );
}
