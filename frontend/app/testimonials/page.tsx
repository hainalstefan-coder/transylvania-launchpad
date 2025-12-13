"use client";

import React from 'react';
import { Quote, User, Briefcase, Star } from 'lucide-react';

export default function TestimonialsPage() {
    const testimonials = [
        {
            name: "Alex V.",
            role: "CEO, BlockHex Solutions",
            image: "BG", // Using initials for placeholder
            quote: "Genesis provided the infrastructure we needed to issue equity compliantly on Sui. The Sentinel AI audit gave our investors massive confidence.",
            highlight: "Raised $350k in 48h"
        },
        {
            name: "Sarah Chen",
            role: "Founder, SuiDeFi Protocol",
            image: "SC",
            quote: "The 'Vampire Accelerator' model is real. We got direct mentorship from top builders and legal structuring that saved us months.",
            highlight: "Strategic Partnership Verified"
        },
        {
            name: "Davide M.",
            role: "CTO, Nexus Gaming",
            image: "DM",
            quote: "As a technical founder, I love the automated due diligence. It filters out the noise and lets builders focus on shipping.",
            highlight: "Sentinel Score: 98/100"
        },
        {
            name: "Elena R.",
            role: "Lead Tycoon, Transylvania Ventures",
            image: "ER",
            quote: "Finally, a launchpad that respects investor intelligence. The voting governance mechanism is a game changer for accountability.",
            highlight: "Top Investor 2025"
        },
        {
            name: "Marcus J.",
            role: "Core Dev, AptosMigrator",
            image: "MJ",
            quote: "Migrating to Sui was seamless with Genesis. The tooling for token generation and vesting schedules is top-tier.",
            highlight: "Migrated 50k Users"
        },
        {
            name: "Dr. A. Van Helsing",
            role: "Audit Lead, Hunter Security",
            image: "VH",
            quote: "The integration of AI into the due diligence process raises the bar for the entire industry. This is the future of trustless funding.",
            highlight: "Security Partner"
        }
    ];

    return (
        <main className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">

                {/* Hero */}
                <div className="text-center mb-24 animate-in slide-in-from-bottom-8 duration-700 fade-in">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-xs font-bold tracking-widest text-slate-300 uppercase">Trusted by the Best</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                        Voices of the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Ecosystem</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Hear from the founders, investors, and partners building the future of decentralized equity on Genesis.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="group relative p-8 rounded-3xl bg-slate-900/50 backdrop-blur-md border border-white/5 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(168,85,247,0.15)]"
                        >
                            {/* Quote Icon */}
                            <Quote className="absolute top-8 right-8 w-8 h-8 text-slate-800 group-hover:text-purple-500/20 transition-colors" />

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-lg font-bold text-slate-300 border border-white/10 group-hover:border-purple-500/50 transition-colors">
                                    {t.image}
                                </div>
                                <div>
                                    <div className="font-bold text-white">{t.name}</div>
                                    <div className="text-xs text-slate-400 flex items-center gap-1">
                                        <Briefcase className="w-3 h-3" />
                                        {t.role}
                                    </div>
                                </div>
                            </div>

                            <p className="text-slate-300 leading-relaxed mb-6 italic relative z-10">
                                "{t.quote}"
                            </p>

                            <div className="inline-block px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold">
                                {t.highlight}
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-32 text-center p-12 rounded-3xl bg-gradient-to-br from-slate-900 to-black border border-white/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent opacity-50" />
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-6">Ready to write your own success story?</h2>
                        <div className="flex justify-center gap-4">
                            <a href="/create" className="px-8 py-3 rounded-xl bg-white text-black font-bold hover:bg-slate-200 transition-colors">
                                Start Building
                            </a>
                            <a href="/partners" className="px-8 py-3 rounded-xl bg-white/5 text-white font-bold border border-white/10 hover:bg-white/10 transition-colors">
                                Meet Partners
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </main>
    );
}
