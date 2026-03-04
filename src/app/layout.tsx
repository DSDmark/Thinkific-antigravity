import type { Metadata } from "next";
import ThemeRegistry from "@/components/ThemeRegistry/ThemeRegistry";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Removed global css for standard MUI functionality to ensure correct baseline
// import "./globals.css";

export const metadata: Metadata = {
  title: "Emotional Intelligence Academy | 6 Seconds",
  description: "Courses, Certifications, and paths for Emotional Intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <Navbar />
          <main style={{ minHeight: '80vh' }}>
            {children}
          </main>
          <Footer />
        </ThemeRegistry>
      </body>
    </html>
  );
}
