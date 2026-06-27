import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToastContainer from '@/components/Toast';
import AiAssistant from '@/components/AiAssistant';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Luxora Store | Luxury Redefined',
  description:
    'Discover curated premium products with AI-guided shopping concierge and one-click checkout. Experience the absolute pinnacle of luxury retail.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: 'dark' }}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-gold/20 selection:text-gold">
        <StoreProvider>
          <Navbar />
          <main className="flex-1 flex flex-col pt-16">{children}</main>
          <Footer />
          <ToastContainer />
          <AiAssistant />
        </StoreProvider>
      </body>
    </html>
  );
}
