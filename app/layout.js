import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@/theme/sand.css';
import './globals.css';
import SiteTheme from '@/components/SiteTheme';

export const metadata = {
  title: 'Md Jawad Siddique',
  description:
    'Md Jawad Siddique: backend engineer building reliable AI systems. Python, FastAPI and AWS in production; research on drones, edge vision-language models and LLM-agent security.',
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap"
        />
      </head>
      <body>
        <SiteTheme>{children}</SiteTheme>
        {/* GoatCounter: free, cookie-free visitor counts. Dashboard: https://jawadcuet12.goatcounter.com */}
        <script
          data-goatcounter="https://jawadcuet12.goatcounter.com/count"
          async
          src="https://gc.zgo.at/count.js"
        />
      </body>
    </html>
  );
}
