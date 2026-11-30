import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Israel Nicodemus (@izzytech254) — Software Engineer & ML Researcher',
  description:
    'Portfolio of Israel Nicodemus — Software Engineer, BSc Computer Science in Nairobi, Kenya, Zindi & Kaggle participant.',
  openGraph: {
    title: 'Israel Nicodemus (@izzytech254) — Software Engineer & ML Researcher',
    description:
      'Portfolio of Israel Nicodemus — Software Engineer, BSc Computer Science in Nairobi, Kenya, Zindi & Kaggle participant.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Israel Nicodemus (@izzytech254) — Software Engineer & ML Researcher',
    description:
      'Portfolio of Israel Nicodemus — Software Engineer, BSc Computer Science in Nairobi, Kenya, Zindi & Kaggle participant.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${spaceGrotesk.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white text-slate-900 font-sans antialiased"
      >
        {children}
      </body>
    </html>
  );
}
