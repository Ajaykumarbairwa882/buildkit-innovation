import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Best App Development Company in India | BuildKit Innovation", template: "%s | BuildKit Innovation" },
  description:
    "BuildKit Innovation designs and builds mobile apps, web products and software that help startups and enterprises innovate, build and scale.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
    
  );
}
