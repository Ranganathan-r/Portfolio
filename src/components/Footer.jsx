/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail, Clock, ShieldCheck } from "lucide-react";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    const updateTime = () => {
      const date = new Date();
      setTime(
        date.toLocaleTimeString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 px-6 border-t border-white/10 bg-[#080808] overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[150px] rounded-full bg-indigo-600/20 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3 items-center">
        <div className="space-y-4 text-center md:text-left">
          <p className="text-xs font-bold text-white flex items-center justify-center gap-2 md:justify-start">
            <span>Ranganathan R</span>
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </p>
          <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-mono">
            Crafted with Modern Excellence &copy; {new Date().getFullYear()}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 md:justify-start text-[10px] font-mono tracking-widest uppercase text-white/40">
            <Clock className="w-4 h-4 text-indigo-400" />
            <span>Local Time</span>
            <span className="rounded-none border border-white/10 bg-white/[0.06] px-2 py-0.5 text-indigo-400 font-bold">
              {time || "Loading..."}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/Ranganathan-r"
            target="_blank"
            rel="noreferrer"
            className="rounded-none border border-white/10 bg-white/[0.02] p-3 text-white/50 transition hover:bg-white/10"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/ranganathan-r-72a465395/"
            target="_blank"
            rel="noreferrer"
            className="rounded-none border border-white/10 bg-white/[0.02] p-3 text-white/50 transition hover:bg-white/10"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:ranganathan3020@gmail.com"
            className="rounded-none border border-white/10 bg-white/[0.02] p-3 text-white/50 transition hover:bg-white/10"
            aria-label="Mail"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-3 text-center md:text-right">
          <div className="flex items-center justify-center md:justify-end gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-[9px] uppercase tracking-widest text-white/40">Modern portfolio design</span>
          </div>
          <p className="text-[10px] text-white/40">Fast, polished, and responsive with clean UX.</p>
        </div>
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-none bg-[#4F46E5] text-white shadow-lg shadow-indigo-500/15 transition hover:bg-[#6366f1]"
            aria-label="Scroll to top"
            id="scroll-to-top-button"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
