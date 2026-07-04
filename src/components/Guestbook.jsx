/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, BadgeAlert, Sparkles, User, Trash2, CheckCircle } from "lucide-react";

export default function Guestbook() {
    const [messages, setMessages] = useState([]);
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [badge, setBadge] = useState("Tech Enthusiast");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const saved = localStorage.getItem("ranganathan_guestbook");
        if (saved) {
            try {
                setMessages(JSON.parse(saved));
            } catch (error) {
                console.error(error);
            }
        }
    }, []);

    const saveMessages = (updated) => {
        setMessages(updated);
        localStorage.setItem("ranganathan_guestbook", JSON.stringify(updated));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !message.trim()) {
            return;
        }
        const newMessage = {
            id: Date.now().toString(),
            name: name.trim(),
            role: role.trim() || "Tech Enthusiast",
            badge,
            message: message.trim(),
            timestamp: new Date().toLocaleDateString(),
        };
        saveMessages([newMessage, ...messages]);
        setName("");
        setRole("");
        setBadge("Tech Enthusiast");
        setMessage("");
    };

    const deleteMessage = (id) => {
        saveMessages(messages.filter((item) => item.id !== id));
    };

    return (
        <section id="guestbook" className="py-24 px-6 relative bg-[#080808] border-t border-white/10 overflow-hidden">
            <div className="absolute top-1/3 right-10 w-[320px] h-[320px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#4F46E5] mb-2 inline-block">Visitor Registry</span>
                    <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Guestbook Signatures</h2>
                    <div className="mx-auto mt-4 h-[1px] w-12 bg-[#4F46E5]" />
                    <p className="mt-6 max-w-2xl mx-auto text-sm text-white/60 leading-relaxed">
                        Leave a permanent greeting with a brief note and a category badge to make the portfolio feel lively.
                    </p>
                </div>
                <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
                    <div className="rounded-none border border-white/10 bg-white/5 p-6">
                        <h3 className="text-base uppercase tracking-[0.3em] text-white/70 mb-6 flex items-center gap-2">
                            <Terminal className="h-5 w-5 text-indigo-400" />
                            Share Your Signature
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <label className="block text-[10px] uppercase tracking-[0.3em] text-white/40">
                                Name
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="mt-2 w-full rounded-none border border-white/10 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none focus:border-[#4F46E5]"
                                    required
                                />
                            </label>
                            <label className="block text-[10px] uppercase tracking-[0.3em] text-white/40">
                                Role / Company
                                <input
                                    type="text"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="mt-2 w-full rounded-none border border-white/10 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none focus:border-[#4F46E5]"
                                />
                            </label>
                            <div>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Badge</span>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {["Colleague", "Recruiter", "Friend", "Tech Enthusiast"].map((option) => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => setBadge(option)}
                                            className={`rounded-none border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition ${
                                                badge === option ? "border-[#4F46E5] bg-[#4F46E5] text-white" : "border-white/10 bg-[#0c0c0c] text-white/50 hover:border-[#4F46E5]"
                                            }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <label className="block text-[10px] uppercase tracking-[0.3em] text-white/40">
                                Message
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    rows={4}
                                    className="mt-2 w-full rounded-none border border-white/10 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none focus:border-[#4F46E5]"
                                    required
                                />
                            </label>
                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-none border border-white/10 bg-[#4F46E5] px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-bold text-white hover:bg-[#6366f1]/90"
                            >
                                <Send className="h-4 w-4" />
                                Add Signature
                            </button>
                        </form>
                    </div>
                    <div className="rounded-none border border-white/10 bg-white/5 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">Recent Signatures</p>
                                <h3 className="text-lg font-bold text-white">Community Messages</h3>
                            </div>
                            <Sparkles className="h-5 w-5 text-indigo-400" />
                        </div>
                        <div className="space-y-4">
                            {messages.length === 0 ? (
                                <div className="rounded-none border border-white/10 bg-[#0c0c0c] p-6 text-sm text-white/60">
                                    No signatures yet. Leave the first note and brighten the guestbook.
                                </div>
                            ) : (
                                <AnimatePresence mode="popLayout">
                                    {messages.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="rounded-none border border-white/10 bg-[#0c0c0c] p-5"
                                        >
                                            <div className="flex items-center justify-between gap-3 mb-3">
                                                <div>
                                                    <p className="text-sm font-bold text-white">{item.name}</p>
                                                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">{item.role}</p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => deleteMessage(item.id)}
                                                    className="text-white/40 hover:text-white"
                                                    aria-label="Delete message"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                            <p className="text-sm text-white/60 leading-relaxed">{item.message}</p>
                                            <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/40">
                                                <span>{item.badge}</span>
                                                <span>{item.timestamp}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
