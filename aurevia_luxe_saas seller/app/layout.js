import { Inter } from "next/font/google";
import "./globals.css";
import LayoutContent from './LayoutContent';

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Aurevia Luxe | Seller Dashboard",
  description: "Luxury Merchant Portal for Aurevia Luxe",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
