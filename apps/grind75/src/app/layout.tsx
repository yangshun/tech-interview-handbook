import '@fontsource-variable/mona-sans/wght.css';
import '@fontsource-variable/mona-sans/wght-italic.css';
import '../styles/globals.css';

import type { Metadata } from 'next';
import Footer from '../components/global/footer';
import GoogleAnalytics from '../components/global/google-analytics';
import Navbar from '../components/global/navbar';
import ThemeScript from '../components/global/theme-script';
import logo from '../images/logo.svg';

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
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <ThemeScript />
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
