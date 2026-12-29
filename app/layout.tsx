import type { Metadata } from 'next';
import './globals.css';
import AppHeader from '@/components/Appheader';

export const metadata: Metadata = {
    title: 'Study Blog',
    description: 'Учебный блог на Next.js',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="ru">
            <body>
              <AppHeader />
              {children}
              <footer className="site-footer">
                <p>Study Blog Next.js</p>
              </footer>
              </body>
        </html>
    );
}
