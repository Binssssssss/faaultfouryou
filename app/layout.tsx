import type { Metadata } from "next";
// 1. Import Montserrat
import { Montserrat } from "next/font/google";
import "@/app/globals.css";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";


const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Ruenz Vience | Portfolio",
  description: "Software Developer Portfolio",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* 3. Apply the className to the body to set it as the global default */}
      <body className={`${montserrat.className} antialiased`}>
        <Header /> 
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}