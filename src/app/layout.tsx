import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { AppStoreProvider, ToastProvider } from '@/lib/store';

export const metadata: Metadata = {
  title: 'Soilo — Soil Intelligence',
  description: 'Real-time soil intelligence platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="theme-dark h-full">
        <AuthProvider>
          <AppStoreProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </AppStoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
