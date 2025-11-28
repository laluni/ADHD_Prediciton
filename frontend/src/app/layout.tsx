import "./globals.css";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Providers from "./providers";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "DetectiKid",
  description: "ADHD discovery and parent resources",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground transition-colors">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
          <Providers>
            <Navbar />
            <main className="pt-16">
              {children}
            </main>
            <Footer />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
