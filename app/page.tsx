import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#030712] text-gray-100 overflow-x-hidden">

      {/* Navigation Header */}
      <Header />

      {/* Main Sections */}
      <main className="flex-1 flex flex-col">
        {/* Intro & Canvas Simulation */}
        <Hero />

        {/* Selected engineering projects */}
        <Projects />

        {/* Core engineering technical skills */}
        <Skills />
      </main>

      {/* Footer and Contacts */}
      <Footer />
    </div>
  );
}
