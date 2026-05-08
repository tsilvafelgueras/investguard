import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { WizardProvider } from '@/context/WizardContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'InvestGuard — Asesor digital de inversiones',
  description:
    'InvestGuard analiza tu perfil financiero, tu objetivo de inversión y el contexto de mercado para generar una recomendación razonada y accionable.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <WizardProvider>{children}</WizardProvider>
      </body>
    </html>
  );
}
