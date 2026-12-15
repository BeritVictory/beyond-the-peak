import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Oswald } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MountainAssistant } from "@/components/ui/MountainAssistant";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BEYOND THE PEAK — Chinh phục giới hạn",
  description:
    "Vượt giới hạn. Chạm tự do. Trải nghiệm kể chuyện tương tác về hành trình leo núi, khám phá thiên nhiên Việt Nam và tinh thần Leave No Trace.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#101413",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${oswald.variable} ${beVietnamPro.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-midnight text-snow antialiased">
        <SmoothScrollProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-sandstone focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-midnight"
          >
            Bỏ qua đến nội dung chính
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <MountainAssistant />
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
