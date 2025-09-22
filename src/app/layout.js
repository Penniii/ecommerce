import "./globals.css";
import Navbar from "./components/Navbar"; 
import Footer from "./components/Footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "E-Commerce Pakaian",
  description: "Website jual beli pakaian modern",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex flex-col min-h-screen bg-primary-900 text-white`}>
        <Navbar />
        <main className="flex-grow max-w-7xl mx-auto px-6 pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}