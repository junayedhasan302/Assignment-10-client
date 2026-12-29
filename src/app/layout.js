import { DM_Sans, Manrope, Noto_Sans_Bengali } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { AuthProvider } from '@/components/auth/AuthProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
});

const notoBengali = Noto_Sans_Bengali({
  variable: '--font-bengali',
  subsets: ['bengali'],
});

export const viewport = {
  themeColor: '#ea580c',
};

export const metadata = {
  applicationName: 'Kena-Becha',
  title: 'Kena-Becha | Buy & Sell Pre-Owned Products',
  description:
    'Buy and sell pre-loved products with confidence. Find something useful, give unused items a new home, and make every exchange worthwhile on Kena-Becha.',
  openGraph: {
    type: 'website',
    siteName: 'Kena-Becha',
    title: 'Kena-Becha | Buy & Sell Pre-Owned Products',
    description:
      'Buy and sell pre-loved products with confidence. Find something useful, give unused items a new home, and make every exchange worthwhile on Kena-Becha.',
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('kenabecha-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${dmSans.variable} ${notoBengali.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#fffbf7] text-stone-900 dark:bg-[#110f0e] dark:text-stone-50 transition-colors">
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
