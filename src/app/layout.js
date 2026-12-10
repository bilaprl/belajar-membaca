import { Quicksand, Andika } from 'next/font/google';
import './globals.css';

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-quicksand',
});

const andika = Andika({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-andika',
});

export const metadata = {
  title: 'Ayo Membaca! - Bahan Ajar Interaktif Kelas 2 SD',
  description: 'Media pembelajaran membaca interaktif untuk siswa kelas 2 SD',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${quicksand.variable} ${andika.variable}`}>
      <body className="font-sans bg-amber-50 text-slate-800 antialiased selection:bg-amber-300 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}