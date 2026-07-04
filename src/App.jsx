/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useScroll, motion } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Guestbook from "./components/Guestbook";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ["home", "about", "skills", "projects", "guestbook", "contact"];
      const offset = 120; // top buffer offset

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom >= offset) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();

    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  return (
    <div className="portfolio-root bg-[#080808] text-[#f0f0f0] min-h-screen relative font-sans selection:text-indigo-400">
      <motion.div
        className="fixed left-0 right-0 top-0 h-[3px] origin-left bg-indigo-400/70 z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-indigo-600/3 blur-[140px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40vw] h-[40vw] rounded-full bg-indigo-500/2 blur-[140px]" />
      </div>

      <Header activeSection={activeSection} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        {/* <Guestbook /> */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
