'use client';

import { ProgressBar } from '@astryxdesign/core/ProgressBar';

// A percentage bar that keeps its decimal (functions can't cross from a server page).
export default function Rate(props) {
  return <ProgressBar hasValueLabel formatValueLabel={(v) => `${v}%`} {...props} />;
}
