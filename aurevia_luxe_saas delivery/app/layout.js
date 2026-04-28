import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Aurevia Logistics | Dispatch Management",
  description: "Luxury logistics for Aurevia Luxe merchants and fleet partners.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 dark:bg-slate-950 min-h-screen selection:bg-amber-600/10 transition-colors duration-500`}>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
