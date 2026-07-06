import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elbio Irala | Systems & Gameplay Programmer & Backend Developer",
  description: "Portafolio profesional de Elbio Irala. Desarrollo de sistemas complejos, simulación de agentes inteligentes en Unity/C#, arquitectura de motores de juegos en C++/SFML y microservicios transaccionales en Python.",
  keywords: [
    "Gameplay Programmer",
    "Systems Programmer",
    "C++ Developer",
    "Unity Developer",
    "Backend Developer",
    "Simulaciones concurrentes",
    "C#",
    "Python",
    "Elbio Irala"
  ],
  authors: [{ name: "Elbio Irala" }],
  openGraph: {
    title: "Elbio Irala | Systems & Gameplay Programmer",
    description: "Desarrollo de sistemas complejos, simulación de agentes y arquitectura de software.",
    type: "website",
    locale: "es_ES"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#030303] text-gray-100 selection:bg-cyan-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}
