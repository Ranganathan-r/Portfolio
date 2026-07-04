/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import emailjs from "@emailjs/browser";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Clipboard, ClipboardCheck, Sparkles, AlertCircle } from "lucide-react";

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [copied, setCopied] = useState(false);
    const [formState, setFormState] = useState("idle");
    const [formError, setFormError] = useState("");

    const emailAddress = "ranganathan3020@gmail.com";

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(emailAddress);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setFormError("");

        if (!name.trim()) {
            setFormError("Name field cannot be left blank.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setFormError("Please enter a valid electronic email address.");
            return;
        }

        if (!message.trim() || message.length < 10) {
            setFormError("Message body must contain at least 10 characters.");
            return;
        }

        try {
            setFormState("validating");

            await new Promise((resolve) => setTimeout(resolve, 800));

            setFormState("encrypting");

            await new Promise((resolve) => setTimeout(resolve, 1000));

            setFormState("sending");

            await emailjs.send(
                "service_bz2n5bq",
                "template_reg7qmu",
                {
                    name,
                    email,
                    subject,
                    message,
                    time: new Date().toLocaleString(),
                },
                "8P3yJk9lD0rFDHRrz"
            );

            setFormState("success");

            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
        } catch (error) {
            console.error(error);
            setFormState("idle");
            setFormError("Failed to send message. Please try again.");
        }
    };

    const directInfo = [
        {
            label: "Email",
            value: emailAddress,
            icon: Mail,
            copyable: true,
            action: handleCopyEmail,
        },
        {
            label: "Phone",
            value: "+91 8122721140",
            icon: Phone,
            copyable: false,
        },
        {
            label: "Location",
            value: "coimbatore , India",
            icon: MapPin,
            copyable: false,
        },
    ];

    return (
        <section id="contact" className="py-24 px-6 relative bg-[#080808] border-t border-white/10 overflow-hidden">
            <div className="absolute bottom-16 right-10 w-[360px] h-[360px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#4F46E5] mb-2 inline-block">Inquire & Connect</span>
                    <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Get In Touch</h2>
                    <div className="mx-auto mt-4 h-[1px] w-12 bg-[#4F46E5]" />
                    <p className="mt-6 max-w-2xl mx-auto text-sm text-white/60 leading-relaxed">
                        Looking to collaborate on a dynamic React client interface or hire a focused Computer Science Engineer? Drop a message below.
                    </p>
                </div>
                <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                    <div className="rounded-none border border-white/10 bg-white/5 p-6">
                        <h3 className="text-base uppercase tracking-[0.3em] text-white/70 mb-6">Contact Information</h3>
                        <div className="space-y-4">
                            {directInfo.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div key={item.label} className="flex items-center gap-4 rounded-none border border-white/10 bg-[#0c0c0c] p-4">
                                        <div className="rounded-none border border-white/10 bg-indigo-500/10 p-3 text-indigo-300">
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">{item.label}</p>
                                            {item.copyable ? (
                                                <button
                                                    type="button"
                                                    onClick={item.action}
                                                    className="mt-1 flex items-center gap-2 text-sm text-white hover:text-white/80"
                                                >
                                                    <span>{item.value}</span>
                                                    {copied ? (
                                                        <ClipboardCheck className="h-4 w-4 text-emerald-400" />
                                                    ) : (
                                                        <Clipboard className="h-4 w-4 text-white/40" />
                                                    )}
                                                </button>
                                            ) : (
                                                <p className="mt-1 text-sm text-white/60">{item.value}</p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div className="rounded-none border border-white/10 bg-white/5 p-6">
                        {formState === "success" ? (
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-4 text-center"
                            >
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-300">
                                    <CheckCircle2 className="h-7 w-7" />
                                </div>
                                <h3 className="text-lg font-bold text-white uppercase tracking-[0.2em]">Message Dispatched!</h3>
                                <p className="text-sm text-white/60 leading-relaxed">
                                    Your message has been successfully submitted. I will respond as soon as possible.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setFormState("idle")}
                                    className="rounded-none border border-white/10 bg-[#111111] px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-bold text-white hover:bg-white/5"
                                >
                                    Send Another Message
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleFormSubmit} className="space-y-4">
                                <h3 className="text-base uppercase tracking-[0.3em] text-white/70">Send a Message</h3>
                                <AnimatePresence>
                                    {formError ? (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden rounded-none border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-300"
                                        >
                                            <div className="flex items-center gap-2">
                                                <AlertCircle className="h-4 w-4" />
                                                <span>{formError}</span>
                                            </div>
                                        </motion.div>
                                    ) : null}
                                </AnimatePresence>
                                <div className="grid gap-4 sm:grid-cols-2">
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
                                        Email
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="mt-2 w-full rounded-none border border-white/10 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none focus:border-[#4F46E5]"
                                            required
                                        />
                                    </label>
                                </div>
                                <label className="block text-[10px] uppercase tracking-[0.3em] text-white/40">
                                    Subject
                                    <input
                                        type="text"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="mt-2 w-full rounded-none border border-white/10 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none focus:border-[#4F46E5]"
                                    />
                                </label>
                                <label className="block text-[10px] uppercase tracking-[0.3em] text-white/40">
                                    Message
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        rows={5}
                                        className="mt-2 w-full rounded-none border border-white/10 bg-[#0c0c0c] px-4 py-3 text-sm text-white outline-none focus:border-[#4F46E5]"
                                        required
                                    />
                                </label>
                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-none border border-white/10 bg-[#4F46E5] px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-bold text-white hover:bg-[#6366f1]/90"
                                >
                                    <Send className="h-4 w-4" />
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
