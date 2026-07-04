/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight, Github, Linkedin, Cpu, MapPin, Sparkles, CheckCircle } from "lucide-react";
import avatarImg from "../assets/images/developer_avatar_1783051836759.jpg";

const roles = [
    "Frontend Web Developer",
    "React Specialist",
    "UI/UX Craftsman",
    "Python Developer",
];

export default function Hero() {
    const [typedRole, setTypedRole] = useState(roles[0]);
    const [isDownloading, setIsDownloading] = useState(false);
    const [downloadProgress, setDownloadProgress] = useState(0);
    const [downloadSuccess, setDownloadSuccess] = useState(false);

    useEffect(() => {
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let timeoutId;

        const tick = () => {
            const currentRole = roles[roleIndex];
            if (!isDeleting) {
                setTypedRole(currentRole.substring(0, charIndex + 1));
                charIndex += 1;
                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    timeoutId = setTimeout(tick, 1400);
                    return;
                }
            } else {
                setTypedRole(currentRole.substring(0, charIndex - 1));
                charIndex -= 1;
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    timeoutId = setTimeout(tick, 500);
                    return;
                }
            }
            timeoutId = setTimeout(tick, isDeleting ? 70 : 120);
        };

        tick();
        return () => clearTimeout(timeoutId);
    }, []);

    const handleDownload = (e) => {
        if (isDownloading || downloadSuccess) {
            e.preventDefault();
            return;
        }
        setIsDownloading(true);
        setDownloadProgress(0);

        const interval = setInterval(() => {
            setDownloadProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsDownloading(false);
                    setDownloadSuccess(true);
                    setTimeout(() => setDownloadSuccess(false), 3000);
                    return 100;
                }
                return prev + 10;
            });
        }, 120);
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 px-6 bg-[#080808]">
            <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
            <div className="absolute top-24 left-10 w-[35vw] h-[35vw] rounded-full bg-indigo-600/10 blur-[140px] pointer-events-none" />
            <div className="max-w-7xl mx-auto w-full grid gap-10 lg:grid-cols-[1.35fr_0.95fr] items-center">
                <div className="space-y-8 px-4 py-8 lg:px-0">
                    <div className="inline-flex items-center gap-3 rounded-none border border-[#4F46E5]/20 bg-[#111111]/80 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-[#4F46E5]">
                        <Sparkles className="w-4 h-4" />
                        Digital Portfolio
                    </div>
                    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <h1 className="text-5xl sm:text-6xl font-black leading-tight text-white tracking-tight">
                            Full Stack
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-300 to-[#4F46E5]">Developer</span>
                        </h1>
                        <p className="mt-6 max-w-2xl text-sm text-white/60 leading-relaxed">
                            I create beautiful, high-performance web experiences with React, TypeScript, Tailwind CSS, and Framer Motion. Combining clean architecture, responsive design, and fluid animations, I build interfaces that are fast, accessible, and crafted with attention to every detail. </p>
                    </motion.div>
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs uppercase tracking-[0.3em] text-[#9ca3af]">Current role</span>
                            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-white/90">{typedRole}</span>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                                className="inline-flex items-center gap-2 rounded-none border border-white/10 bg-[#4F46E5] px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-bold text-white transition hover:bg-[#6366f1]/90"
                            >
                                Explore My Work
                                <ArrowRight className="w-4 h-4" />
                            </button>
                            <a
                                href="https://drive.google.com/file/d/1fqF7Z5P6XJHGCeb88Ww3zBjUfoOgy1KD/view?usp=drive_link"
                                download="Ranganathan_R_Resume.pdf"
                                onClick={handleDownload}
                                className="inline-flex items-center gap-2 rounded-none border border-white/10 bg-white/5 px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-bold text-white transition hover:border-indigo-400"
                            >
                                {downloadSuccess ? (
                                    <CheckCircle className="w-4 h-4 text-emerald-300" />
                                ) : (
                                    <Download className="w-4 h-4" />
                                )}

                                {downloadSuccess
                                    ? "Downloaded"
                                    : isDownloading
                                        ? `Preparing ${downloadProgress}%`
                                        : "Download CV"}
                            </a>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
                        <div className="rounded-none border border-white/10 bg-white/5 p-4 text-center">
                            <Cpu className="mx-auto mb-2 h-5 w-5 text-indigo-400" />
                            <p className="text-sm font-bold text-white">React</p>
                        </div>
                        <div className="rounded-none border border-white/10 bg-white/5 p-4 text-center">
                            <MapPin className="mx-auto mb-2 h-5 w-5 text-indigo-400" />
                            <p className="text-sm font-bold text-white">Coimbatore</p>
                        </div>
                        <div className="rounded-none border border-white/10 bg-white/5 p-4 text-center">
                            <Sparkles className="mx-auto mb-2 h-5 w-5 text-indigo-400" />
                            <p className="text-sm font-bold text-white">Polished UI</p>
                        </div>
                    </div>
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-none border border-white/10 bg-white/5 overflow-hidden"
                >
                    <img src='https://i.ibb.co/gFfrFmZw/project-1-jpg.png' alt="Ranganathan R" className="w-full h-[380px] object-cover" />
                    <div className="p-6">
                        <div className="mb-4 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-none border border-white/10 bg-indigo-500/10 text-indigo-300">R</div>
                            <div>
                                <p className="text-xs uppercase tracking-[0.3em] text-[#4F46E5]">Ranganathan. R</p>
                                <p className="text-sm text-white/70"> Web Developer</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-xs text-white/60">
                            <div className="rounded-none border border-white/10 bg-white/5 p-3">Visual Interface</div>
                            <div className="rounded-none border border-white/10 bg-white/5 p-3">React + Vite</div>
                            <div className="rounded-none border border-white/10 bg-white/5 p-3">Motion Design</div>
                            <div className="rounded-none border border-white/10 bg-white/5 p-3">Responsive</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
