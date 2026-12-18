'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Text } from '@astryxdesign/core/Text';

// Muted looping clip of the deer detector, with a pause control.
// Stays paused for visitors who prefer reduced motion.
export default function HeroVideo() {
  const ref = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause();
    setPaused(v.paused);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className="clip">
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/assets/deer-detection-poster.jpg"
        aria-label="Night-time roadside footage: a detector draws boxes labelled deer, with confidence around 0.9, as deer cross near a road"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      >
        <source src="/assets/deer-detection.mp4" type="video/mp4" />
      </video>
      <figcaption>
        <Text color="secondary">My YOLOv5 deer detector running on night-time roadside footage.</Text>
        <Button className="pause" label={paused ? 'Play' : 'Pause'} onClick={toggle} />
      </figcaption>
    </figure>
  );
}
