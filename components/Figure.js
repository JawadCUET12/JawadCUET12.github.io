'use client';

import * as Figures from '@lucasmarkes/hairline/react';

// One Hairline line figure, picked by name (see lib/content.js for which goes where).
// `on` is the surface it sits on: its plates are filled with that colour.
export default function Figure({ name, label, on = 'body', play = false, intensity = 0.7 }) {
  const Drawing = Figures[name];
  return <Drawing className={`figure on-${on}`} aria-label={label} play={play} intensity={intensity} />;
}
