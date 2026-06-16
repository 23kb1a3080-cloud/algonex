import type { Metadata } from "next";
import "@/styles/globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Algonexz — Learn. Build. Compete. Get Certified.",
  description:
    "India's Next Generation Developer Ecosystem. Master algorithms, compete in hackathons, earn certifications, and land your dream job.",
  keywords: ["coding", "algorithms", "hackathons", "developer", "India", "certifications"],
  openGraph: {
    title: "Algonexz",
    description: "India's Next Generation Developer Ecosystem",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-brand-darker min-h-screen antialiased">
        <Navbar />
        <main className="relative">{children}</main>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#12121A",
              color: "#fff",
              border: "1px solid #1E1E2E",
            },
          }}
        />
      </body>
    </html>
  );
}
