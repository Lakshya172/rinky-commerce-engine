'use client';

import { useState } from 'react';

const tips = [
  { id: 'gold', title: 'Cleaning plain gold', text: 'For plain gold without stones, use lukewarm water and a little mild soap. Rinse and pat dry with a soft cloth. Ask your jeweller before soaking pieces with stones or glued settings.' },
  { id: 'silver', title: 'Storing silver', text: 'Dry silver thoroughly and store each piece in a closed pouch away from humidity. For plain silver, use a silver polishing cloth gently. Avoid rubbing plated pieces or intentionally darkened details.' },
  { id: 'daily', title: 'Everyday wear', text: 'Put jewellery on after applying perfume or lotion. Remove it before swimming or cleaning, and store pieces separately to prevent scratches.' },
];

export default function JewelleryCareTips() {
  const [openId, setOpenId] = useState(null);
  return (
    <section className="care" aria-labelledby="care-title">
      <h2 id="care-title">Jewellery care tips</h2>
      {tips.map(({ id, title, text }) => (
        <div className="tip" key={id}>
          <h3><button type="button" aria-expanded={openId === id} aria-controls={id}
            onClick={() => setOpenId(openId === id ? null : id)}>
            {title}<span aria-hidden="true">{openId === id ? '−' : '+'}</span>
          </button></h3>
          <p id={id} hidden={openId !== id}>{text}</p>
        </div>
      ))}
    </section>
  );
}
