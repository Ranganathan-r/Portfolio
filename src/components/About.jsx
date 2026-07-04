/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Award, BookOpen, Lightbulb } from "lucide-react";

const tabs = [
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "vision", name: "Vision", icon: Lightbulb },
];

const stats = [
    { label: "Years of Focus", value: "2+", icon: Award },
    { label: "Projects", value: "6+", icon: BookOpen },
    { label: "Satisfied Users", value: "100%", icon: Lightbulb },
];

export default function About() {
    const [activeTab, setActiveTab] = useState("education");

    const activeContent = {
   
        education: (
            <div className="space-y-4">
                <p className="text-sm text-white/60 leading-relaxed">
                    Bachelor of Engineering in Computer Science with a strong foundation in data structures, software engineering, object oriented architecture, and database systems.
                </p>
               
            </div>
        ),
        vision: (
            <div className="space-y-4">
                <p className="text-sm text-white/60 leading-relaxed">
                    I believe great software combines visual polish, accessible interactions, and reliable performance. Every project should feel intuitive and responsive across devices.
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                    My goal is to turn strong design systems into delightful, maintainable applications.
                </p>
            </div>
        ),
    };

    return (
        <section id="about" className="py-24 px-6 relative bg-[#080808] border-t border-white/10 overflow-hidden">
            <div className="absolute inset-x-0 top-8 mx-auto h-[300px] w-[300px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#4F46E5] mb-2 inline-block">
                        Who I Am
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                        About Me
                    </h2>
                    <div className="mx-auto mt-4 h-[1px] w-12 bg-[#4F46E5]" />
                </div>
                <div className="grid gap-8 lg:grid-cols-[1.5fr_0.95fr]">
                    <div className="rounded-none border border-white/10 bg-white/5 p-6">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 rounded-none px-4 py-3 text-[10px] uppercase tracking-[0.2em] font-bold transition ${
                                            isActive ? "bg-[#4F46E5] text-white" : "bg-white/5 text-white/50 hover:bg-white/10"
                                        }`}
                                    >
                                        <tab.icon className="w-4 h-4" />
                                        {tab.name}
                                    </button>
                                );
                            })}
                        </div>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35 }}
                                className="text-white/70"
                            >
                                {activeContent[activeTab]}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <div className="grid gap-4">
                        {stats.map((stat) => (
                            <div key={stat.label} className="rounded-none border border-white/10 bg-white/5 p-5 flex items-start gap-4">
                                <div className="rounded-none border border-white/10 bg-indigo-500/10 p-3 text-indigo-300">
                                    <stat.icon className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-white/50 uppercase tracking-[0.3em] mb-1">{stat.label}</p>
                                    <p className="text-3xl font-black text-white">{stat.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
