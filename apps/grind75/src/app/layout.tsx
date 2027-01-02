import '../styles/globals.css';

import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Footer from '../components/global/footer';
import GoogleAnalytics from '../components/global/google-analytics';
import Navbar from '../components/global/navbar';
import ThemeScript from '../components/global/theme-script';
import SavedPlanScript from '../components/questions/saved-plan-script';
import logo from '../images/logo.svg';

// Next.js preloads it. The font shown until then is in globals.css.
const monaSans = localFont({
  src: '../../node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wght-normal.woff2',
  weight: '200 900',
  variable: '--font-mona-sans',
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title:
    'Grind 75 - A better Blind 75 you can customize, by the author of Blind 75',
  description:
    'Grind 75 is a better version of Blind 75 which goes beyond 75 questions. You can customize the available time you have, difficulty, topics, etc. The possibilities are endless.',
  icons: logo.src,
};

export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The script sets the theme on this element before React starts.
    // The padding keeps what has focus clear of the plan bar.
    <html
      lang="en"
      className={`${monaSans.variable} max-xl:scroll-pb-24`}
      suppressHydrationWarning={true}>
      <head>
        <ThemeScript />
        <SavedPlanScript />
      </head>
      <body>
        <div className="isolate">
          <GoogleAnalytics />
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
