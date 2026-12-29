import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MobileNav from "@/components/MobileNav";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fmmportfolio.vercel.app"),
  title: {
    default: "Fernando Mattos – Full Stack Developer",
    template: "%s – Fernando Mattos",
  },
  description:
    "Portfolio of Fernando Mattos, a Full Stack Developer specialising in React, Next.js, TypeScript, NestJS, Express.js and Node.js",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <Header />
          <div className="flex flex-col flex-grow pb-20 md:pb-0">
            {children}
          </div>
          <Footer />
          <MobileNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
