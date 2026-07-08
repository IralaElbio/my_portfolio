import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  
  const title = "Elbio Irala | Systems & Gameplay Programmer & Backend Developer";
  
  const description = locale === "en"
    ? "Professional portfolio of Elbio Irala. Complex systems development, autonomous agent simulation in Unity/C#, game engine architecture in C++/SFML, and transactional microservices in Python."
    : "Portafolio profesional de Elbio Irala. Desarrollo de sistemas complejos, simulación de agentes inteligentes en Unity/C#, arquitectura de motores de juegos en C++/SFML y microservicios transaccionales en Python.";
    
  return {
    title,
    description,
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
      title,
      description,
      type: "website",
      locale: locale === "en" ? "en_US" : "es_ES"
    }
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#030303] text-gray-100 selection:bg-cyan-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}
