import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A R Firebreak LLC | Forestry Mulching & Land Clearing",
  description:
    "Forestry mulching, land clearing, gravel driveways, junk removal, demolition, and stump removal serving North Arkansas and Southern Missouri.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
