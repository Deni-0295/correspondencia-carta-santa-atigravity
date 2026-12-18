import type { Metadata } from "next";
import { Berkshire_Swash, Nunito } from "next/font/google";
import "./globals.css";

const berkshireSwash = Berkshire_Swash({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const nunito = Nunito({
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Buzón del Polo Norte",
  description:
    "Envía tu carta navideña al Polo Norte y recibe una postal de respuesta de Santa Claus.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${berkshireSwash.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#12163b] text-[#2b1b17]">
        {children}
      </body>
    </html>
  );
}
