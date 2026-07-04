/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Cpu, Sliders, ChevronRight, Sparkles } from "lucide-react";

const skillsData = [
    { name: "React", category: "Frontend", proficiency: 95, level: "Expert", description: "Building modular interfaces, component-driven patterns, and reusable UI logic.", icon: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=80&q=80", color: "bg-indigo-500/10" },
    { name: "JavaScript", category: "Frontend", proficiency: 88, level: "Advanced", description: "Crafting expressive client-side logic, asynchronous flows, and dynamic DOM experiences.", icon: "https://images.unsplash.com/photo-1581092335361-7f91f2a1ecf7?auto=format&fit=crop&w=80&q=80", color: "bg-sky-500/10" },
    { name: "Tailwind CSS", category: "Tools", proficiency: 92, level: "Advanced", description: "Designing responsive layouts, consistent visual systems, and utility-first style architecture.", icon: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=80&q=80", color: "bg-fuchsia-500/10" },
    { name: "Node.js", category: "Backend", proficiency: 75, level: "Intermediate", description: "Building REST APIs, server-side rendering support, and backend tooling workflows.", icon: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=80&q=80", color: "bg-emerald-500/10" },
    { name: "CSS", category: "Frontend", proficiency: 95, level: "Expert", description: "Building modular interfaces, component-driven patterns, and reusable UI logic.", icon: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=80&q=80", color: "bg-indigo-500/10" },  
    { name: "Backend: Node.js, Express.js", category: "Backend", proficiency: 88, level: "Advanced", description: "Crafting expressive client-side logic, asynchronous flows, and dynamic DOM experiences.", icon: "https://images.unsplash.com/photo-1581092335361-7f91f2a1ecf7?auto=format&fit=crop&w=80&q=80", color: "bg-sky-500/10" },

];

const categories = ["All", "Frontend", "Backend", "Tools"];

export default function Skills() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [minProficiency, setMinProficiency] = useState(0);
    const [selectedSkill, setSelectedSkill] = useState(skillsData[0]);

    const filteredSkills = skillsData.filter((skill) => {
        const matchesCategory = activeCategory === "All" || skill.category === activeCategory;
        const matchesProficiency = skill.proficiency >= minProficiency;
        return matchesCategory && matchesProficiency;
    });

    return (
        <section id="skills" className="py-24 px-6 relative bg-[#080808] border-t border-white/10 overflow-hidden">
            <div className="absolute top-1/4 left-1/3 w-[320px] h-[320px] rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#4F46E5] mb-2 inline-block">My Arsenal</span>
                    <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Technical Skills</h2>
                    <div className="mx-auto mt-4 h-[1px] w-12 bg-[#4F46E5]" />
                    <p className="mt-6 max-w-2xl mx-auto text-sm text-white/60 leading-relaxed">
                        I craft responsive, clean, and highly functional codebases using modern frameworks, design systems, and smart tooling.
                    </p>
                </div>
                <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-none border border-white/10 bg-white/5 p-6">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setActiveCategory(category)}
                                    className={`rounded-none px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-bold transition ${
                                        activeCategory === category ? "bg-[#4F46E5] text-white" : "bg-white/5 text-white/50 hover:bg-white/10"
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 mb-6">
                            <Sliders className="h-4 w-4 text-indigo-400" />
                            <p className="text-xs uppercase tracking-[0.2em] text-white/50">Min Proficiency</p>
                            <span className="text-xs font-bold text-white">{minProficiency}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            step="5"
                            value={minProficiency}
                            onChange={(e) => setMinProficiency(Number(e.target.value))}
                            className="w-full accent-[#4F46E5]"
                        />
                        <div className="mt-8 grid gap-4">
                            {filteredSkills.map((skill) => {
                                const isSelected = selectedSkill?.name === skill.name;
                                return (
                                    <button
                                        key={skill.name}
                                        type="button"
                                        onClick={() => setSelectedSkill(skill)}
                                        className={`w-full rounded-none border px-5 py-4 text-left transition ${
                                            isSelected ? "border-[#4F46E5] bg-[#ffffff]/5" : "border-white/10 bg-[#0c0c0c] hover:bg-white/5"
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <p className="text-sm font-bold text-white">{skill.name}</p>
                                                <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">{skill.category}</p>
                                            </div>
                                            <span className="text-[10px] uppercase tracking-[0.3em] text-[#4F46E5] font-bold">{skill.proficiency}%</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    <div className="rounded-none border border-white/10 bg-white/5 p-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedSkill?.name ?? "skill-detail"}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-5"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-none ${selectedSkill?.color} border border-white/10`}>
                                        <BookOpen className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.3em] text-[#4F46E5]">{selectedSkill?.level}</p>
                                        <h3 className="text-xl font-bold text-white">{selectedSkill?.name}</h3>
                                    </div>
                                </div>
                                <p className="text-sm text-white/60 leading-relaxed">{selectedSkill?.description}</p>
                                <div className="rounded-none border border-white/10 bg-[#0c0c0c] p-4">
                                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50">
                                        <Sparkles className="h-4 w-4 text-indigo-400" />
                                        <span>Expertise details</span>
                                    </div>
                                    <p className="mt-3 text-sm text-white/70 leading-relaxed">
                                        Work with modern UI systems, responsive design patterns, and polished interactive motion.
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
