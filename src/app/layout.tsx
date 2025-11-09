import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata: Metadata = {
  title: 'Bossiz Travel - Your Trusted Travel Partner',
  description: 'Book flights, hotels, cars, cruises, and tour packages with Bossiz Travel. Your trusted partner for all your travel needs.',
  keywords: 'travel, flights, hotels, car rental, cruises, tour packages, booking',
  authors: [{ name: 'Bossiz Travel' }],
  openGraph: {
    title: 'Bossiz Travel - Your Trusted Travel Partner',
    description: 'Book flights, hotels, cars, cruises, and tour packages with Bossiz Travel.',
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="flex flex-col min-h-screen bg-gray-50">
        <AuthProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#10162F',
                color: '#fff',
                borderRadius: '16px',
              },
              success: {
                iconTheme: {
                  primary: '#1B9C85',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
