import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import IntroAnimation from "./components/IntroAnimation";
import MouseParticles from "./components/MouseParticles";
import BackgroundParticles from "./components/BackgroundParticles";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import FavoriteProjects from "./pages/FavoriteProjects";
import Games from "./pages/Games";
import Future from "./pages/Future";
import Contact from "./pages/Contact";

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#25213A] relative">
      {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}

      <BackgroundParticles />
      <MouseParticles />
      <ScrollToTop />

      <div className="zaxro-content-layer flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/favorite-projects" element={<FavoriteProjects />} />
            <Route path="/games" element={<Games />} />
            <Route path="/future" element={<Future />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}
