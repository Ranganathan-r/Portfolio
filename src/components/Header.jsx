/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Menu, X, Code, User, Briefcase, Mail, BookOpen } from "lucide-react";

export default function Header({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", id: "home", icon: Terminal },
    { name: "About", id: "about", icon: User },
    { name: "Skills", id: "skills", icon: Code },
    { name: "Projects", id: "projects", icon: Briefcase },
    { name: "Guestbook", id: "guestbook", icon: BookOpen },
    { name: "Contact", id: "contact", icon: Mail },
  ];

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "py-4 bg-[#080808]/95 border-b border-white/10 shadow-lg"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 group text-left focus:outline-none"
            id="nav-logo"
          >
            <div className="w-8 h-8 rounded-none border border-white/20 flex items-center justify-center bg-white/5 group-hover:border-indigo-500 transition-all duration-300">
              <span className="text-xs font-serif italic text-white">R</span>
            </div>
            <div>
              <h2 className="text-xs font-black tracking-[0.3em] uppercase text-white group-hover:opacity-80 transition-opacity">
                Ranganathan R
              </h2>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-indigo-400">
                FULL STACK DEVELOPER
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`relative px-4 py-2 rounded-none text-[9px] uppercase tracking-[0.2em] font-bold transition-all duration-300 focus:outline-none ${
                    isActive ? "text-white" : "text-white/50 hover:text-white"
                  }`}
                  aria-label={`Go to ${item.name}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTab"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      className="absolute inset-0 bg-[#4F46E5]/20 border border-[#4F46E5] rounded-none"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <item.icon className="w-3 h-3 text-indigo-400" />
                    {item.name}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("contact")}
              className="px-5 py-2.5 rounded-none text-[9px] font-bold tracking-[0.2em] uppercase border border-white/20 bg-transparent text-white hover:border-indigo-400 hover:text-white/90 transition-colors duration-200"
              id="cta-nav-contact"
            >
              Hire Me
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors duration-200"
            aria-label="Toggle menu"
            id="mobile-nav-toggle"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[73px] z-30 md:hidden bg-[#080808]/95 border-b border-white/10 backdrop-blur-lg"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    id={`mobile-nav-item-${item.id}`}
                    className={`flex items-center gap-3 w-full px-5 py-3 rounded-none text-xs uppercase tracking-widest font-bold transition-all ${
                      isActive
                        ? "bg-indigo-600/10 border border-indigo-500/30 text-white"
                        : "text-white/50 hover:text-white"
                    }`}
                  >
                    <item.icon className={`w-3.5 h-3.5 ${isActive ? "text-indigo-400" : "text-white/50"}`} />
                    {item.name}
                  </button>
                );
              })}
              <button
                onClick={() => scrollToSection("contact")}
                id="mobile-cta-contact"
                className="w-full mt-2 py-3 text-center text-xs font-bold uppercase tracking-widest bg-indigo-600 text-white rounded-none shadow-lg focus:outline-none"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
