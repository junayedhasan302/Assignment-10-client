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
  themeColor: '#0f4c45',
};

export const metadata = {
  applicationName: 'Kena-Becha',
  title: 'Kena-Becha | Buy & Sell Pre-Owned Products',
  description:
    'Discover quality pre-owned products, find great deals, and give your unused items a new home with Kena-Becha.',
  openGraph: {
    type: 'website',
    siteName: 'Kena-Becha',
    title: 'Kena-Becha | Buy & Sell Pre-Owned Products',
    description:
      'Discover quality pre-owned products, find great deals, and give your unused items a new home with Kena-Becha.',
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
      <body className="min-h-full flex flex-col bg-[#f7f3eb] text-[#17211e] dark:bg-[#0d1412] dark:text-[#f7f3eb] transition-colors">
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
