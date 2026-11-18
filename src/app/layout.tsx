import "./globals.css";
import { Chivo, Space_Grotesk } from "next/font/google";
import { ShopProvider } from "@/components/ShopState";

const chivo = Chivo({
  variable: "--font-chivo",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "APEX LABS - Athletic Performance Nutrition",
  description:
    "Clinically validated athletic supplementation engineered without compromise",
  icons: {
    icon: "/apex-labs-emblem.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${chivo.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="bg-[#050607] font-body-md text-body-md text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
        <div className="relative mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-surface shadow-[0_0_80px_rgba(0,0,0,0.9)] lg:max-w-none lg:shadow-none">
          <ShopProvider>{children}</ShopProvider>
        </div>
      </body>
    </html>
  );
}
