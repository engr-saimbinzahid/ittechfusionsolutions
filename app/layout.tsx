import { ChatLauncher } from "@/features/assistant/ChatLauncher";
import { CursorTrail } from "@/features/landing/components/CursorTrail";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./studio.css";
import "./motion.css";
import "./references.css";

const outfit = localFont({
  src: "../public/landing/outfit.ttf",
  weight: "100 900",
  variable: "--font-outfit",
  display: "swap",
});
export const metadata: Metadata = {
  title: "IT TechFusion Solutions | Engineering Services & IT Academy",
  description:
    "Explore cybersecurity, software engineering, AI automation and practical IT courses from IT TechFusion Solutions in Multan, Pakistan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={outfit.variable}>
      <body>
        {children}
        <ChatLauncher />
        <CursorTrail />
      </body>
    </html>
  );
}
