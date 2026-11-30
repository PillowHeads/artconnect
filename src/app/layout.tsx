import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'ArtConnect — E-Commerce Art Commission Terpusat',
  description: 'Platform transaksi art commission aman dengan escrow dan antrean progresif',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-[#faf9f6] text-[#18221e] min-h-screen antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}