'use client';

import { Theme } from '@astryxdesign/core/theme';
import { sandTheme } from '@/theme/sand.js';

export default function SiteTheme({ children }) {
  return <Theme theme={sandTheme}>{children}</Theme>;
}
