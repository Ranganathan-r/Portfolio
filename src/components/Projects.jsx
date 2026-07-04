/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Github, ExternalLink, Play, Sparkles, CheckCircle2 } from "lucide-react";
import { image } from "framer-motion/m";

const projectsData = [
    {
        id: "portfolio",
        title: "Portfolio Showcase",
        subtitle: "React / Vite / Tailwind",
        image: "https://i.ibb.co/v6F4rqgR/kavin-jpg.png",
        description: "A premium portfolio interface with interactive sections, motion transitions, and modern layout polish.",
        category: "React",
        tags: ["React", "Tailwind", "Vite"],
    },
        {
        id: "Real-Time Collaboration Board",
        title: "Real-Time Collaboration Board",
        subtitle: "React / Vite / Tailwind",
        image: "https://img.magnific.com/premium-photo/aipowered-realtime-collaboration-platform-sleek-interface_1168612-354080.jpg?w=1060",
        description: "Built a real-time collaboration board featuring live task updates, drag-and-drop organization, and seamless team productivity.",
        category: "React",
        tags: ["React", "Tailwind", "Vite"],
    },
        {
        id: " Movie Discovery App",
        title: " Movie Discovery App",
        subtitle: "React / Vite / Tailwind",
        image: "https://tse2.mm.bing.net/th/id/OIP.th34brW1dJ5M3yx490RFMQHaFj?cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Discover trending movies, explore detailed information, and search your favorite titles through a fast and responsive interface.",
        category: "React",
        tags: ["React", "Tailwind", "Vite"],
    },
    {
        id: "bakery-sim",
        title: "Bakery Ordering Demo",
        subtitle: "Interactive UI Simulation",
        image: "https://nicadadigital.com/wp-content/uploads/Image-visualizing-the-online-ordering-aspect-of-a-bakery-website-featuring-a-user-friendly-interface-for-menu-browsing-1024x585.webp",
        description: "A playful order flow demo with cart state, product selection, and responsive UI patterns.",
        category: "JavaScript",
        tags: ["JavaScript", "Animation", "UX"],
    },
        {
        id: "Food Ordering Application",
        title: "Food Ordering Application",
        subtitle: "Interactive UI Simulation",
        image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840/49b22d173427819.64905ebcf2da4.jpg",
        description: "A modern food ordering platform that enables users to browse menus, place orders, and track deliveries through a seamless and responsive interface.",
        category: "JavaScript",
        tags: ["JavaScript", "Animation", "UX"],
    },    {
        id: "Learning Management System",
        title: "Learning Management System",
        subtitle: "Interactive UI Simulation",
        image: "https://thfvnext.bing.com/th/id/OIP.rsWAl2k42hSXm-rtBprZhAHaE8?o=7&cb=thfvnextfalcon4rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "A scalable Learning Management System designed to deliver interactive courses, track student performance, and provide a seamless learning experience across all devices.",
        category: "JavaScript",
        tags: ["JavaScript", "Animation", "UX"],
    },
    {
        id: "taskboard",
        title: "Taskboard Workflow",
        subtitle: "Productivity Interface",
        image: "https://tse4.mm.bing.net/th/id/OIP.eoUmSNX0HVl8yRY2ba8xkQHaEW?cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "A lightweight board with task categories, status updates, and smooth adaptive interactions.",
        category: "Full-stack",
        tags: ["UX", "State", "Responsive"],
    },
    {
        id: "Doctor_Appointment_App",
        title: "Doctor_Appointment_App",
        image: "https://tse3.mm.bing.net/th/id/OIP.yB6QaJbPD_vcVqcPvLzlogHaDt?cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3",
        subtitle: "Productivity Interface",
        description: "Book appointments effortlessly, connect with trusted healthcare professionals, and manage your medical visits through a modern, intuitive interface.",
        category: "Full-stack",
        tags: ["UX", "State", "Responsive"],
    },
        {
        id: "Project-Management-App",
        subtitle: "Productivity Interface",
        title:  "Project-Management-App",
        image: "https://www.projectmanager.com/wp-content/uploads/2019/03/project-management-apps-from-projectmanager.com_-1600x912.jpg",
        description: "Streamline healthcare with intuitive appointment scheduling, doctor discovery, and patient management.",
        category: "Full-stack",
        tags: ["UX", "State", "Responsive"],
    },

         {
        id: "VoiceAssistant-App",
        subtitle: "Productivity Interface",
        title:  "VoiceAssistant-App",
        image: "https://s3-alpha.figma.com/hub/file/4651698748/a221b968-7453-4629-82a8-94474d1657c8-cover.png",
        description: "A smart voice assistant that understands natural language, performs everyday tasks, and delivers fast, hands-free interactions.",

        category: "Full-stack",
        tags: ["UX", "State", "Responsive"],
    },
    
         {
        id: "Portfolio Websitet-App",
        subtitle: "Productivity Interface",
        title:  "Portfolio Website-App",
        image: "https://tse1.mm.bing.net/th/id/OIP.5sZYT_UOKE3CF7eX9BT0ogHaEm?cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "A modern portfolio showcasing my projects, technical skills, and creative approach through a clean, responsive, and interactive user experience.",


        category: "Full-stack",
        tags: ["UX", "State", "Responsive"],
    },


];


export default function Projects() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedProject, setSelectedProject] = useState(null);
    const [bakeryCart, setBakeryCart] = useState([]);

    const filteredProjects = projectsData.filter((project) => activeFilter === "All" || project.category === activeFilter);

    const addToBakeryCart = (item) => {
        setBakeryCart((prev) => {
            const existing = prev.find((entry) => entry.name === item.name);
            if (existing) {
                return prev.map((entry) => (entry.name === item.name ? { ...entry, qty: entry.qty + 1 } : entry));
            }
            return [...prev, { ...item, qty: 1 }];
        });
    };

    const removeFromBakeryCart = (name) => {
        setBakeryCart((prev) => prev.filter((item) => item.name !== name));
    };

    const total = bakeryCart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2);

    return (
        <section id="projects" className="py-24 px-6 relative bg-[#080808] border-t border-white/10 overflow-hidden">
            <div className="absolute top-1/4 left-10 w-[320px] h-[320px] rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#4F46E5] mb-2 inline-block">Demonstrated Craft</span>
                    <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Featured Projects</h2>
                    <div className="mx-auto mt-4 h-[1px] w-12 bg-[#4F46E5]" />
                    <p className="mt-6 max-w-2xl mx-auto text-sm text-white/60 leading-relaxed">
                        A selective exhibition of applications showing interactive frontend patterns, clean logic, and polished state workflows.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {["All", "React", "JavaScript", "Full-stack"].map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            className={`rounded-none px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] font-bold transition ${
                                activeFilter === filter ? "bg-[#4F46E5] text-white" : "bg-white/5 text-white/50 hover:bg-white/10"
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
                <div className="grid gap-6 lg:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="rounded-none border border-white/10 bg-white/5 p-6 flex flex-col justify-between"
                        >
                            <div>
                                <img src={project.image} alt={project.title} className="w-full h-48 object-cover rounded-none" />
                                <span className="text-[10px] uppercase tracking-[0.3em] text-[#4F46E5]">{project.subtitle}</span>
                                <h3 className="mt-4 text-xl font-bold text-white">{project.title}</h3>
                                <p className="mt-4 text-sm text-white/60 leading-relaxed">{project.description}</p>
                            </div>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="rounded-none border border-white/10 bg-[#0c0c0c] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/50">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-6 flex gap-3 flex-wrap">
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(project)}
                                    className="rounded-none border border-white/10 bg-[#4F46E5] px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-bold text-white hover:bg-[#6366f1]/90"
                                >
                                    <Sparkles className="h-4 w-4" />
                                    Learn More
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(project)}
                                    className="rounded-none border border-white/10 bg-white/5 px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-bold text-white hover:bg-white/10"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                    Demo
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
                
            </div>
        </section>
    );
}
