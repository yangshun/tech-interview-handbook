import MainLayout from '../components/layouts/main-layout';
import Footer from '../components/global/footer';
import '../styles/globals.css';

import type { Metadata } from 'next';
import GoogleAnalytics from '../components/global/google-analytics';
import Navbar from '../components/global/navbar';

export const metadata: Metadata = {
  title:
    'Grind 75 - A better Blind 75 you can customize, by the author of Blind 75',
  description:
    'Grind 75 is a better version of Blind 75 which goes beyond 75 questions. You can customize the available time you have, difficulty, topics, etc. The possibilities are endless.',
};

export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <div className="isolate">
          <GoogleAnalytics />
          <Navbar />
          <MainLayout>{children}</MainLayout>
          <Footer />
        </div>
      </body>
    </html>
  );
}
