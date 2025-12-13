
"use client";

import React from 'react';
import Link from 'next/link';
import { Check, Zap, Sprout, ArrowRight, ShieldCheck, Users, Rocket } from 'lucide-react';

export default function PricingPage() {
    return (
        <main className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-950 to-slate-950 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6 py-24">

                {/* Hero Section */}
                <div className="text-center mb-20 animate-in slide-in-from-bottom-8 duration-700 fade-in">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-slate-400 bg-clip-text text-transparent">
                        Choose Your Path to Funding
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
                        Whether you need a quick permissionless listing or a dedicated strategic partner,
                        Transylvania Launchpad has the infrastructure to scale your vision on Sui.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">

                    {/* Tier 1: Permissionless Listing */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-slate-700 to-slate-800 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
                        <div className="relative h-full bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col hover:transform hover:-translate-y-2 transition-all duration-300">
                            <div className="mb-6">
                                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 border border-white/5">
                                    <Rocket className="w-6 h-6 text-blue-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">The Self-Launch</h3>
                                <p className="text-slate-400 text-sm">Perfect for teams that are ready to go and need robust infrastructure.</p>
                            </div>

                            <div className="mb-8">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-bold text-white">100 SUI</span>
                                    <span className="text-slate-500">/ one-time</span>
                                </div>
                                <p className="text-xs text-slate-500 mt-2">Flat listing fee. No hidden costs.</p>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                <ListItem text="Permissionless Listing" />
                                <ListItem text="Smart Contract Escrow Vault" />
                                <ListItem text="Basic KYB Verification" />
                                <ListItem text="Real-time Analytics Dashboard" />
                                <ListItem text="Community Governance Tools" />
                            </ul>

                            <Link href="/create" className="block w-full py-4 rounded-xl bg-slate-100 hover:bg-white text-slate-900 font-bold text-center transition-colors">
                                Start Listing
                            </Link>
                        </div>
                    </div>

                    {/* Tier 2: Accelerator */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-red-600 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse-slow"></div>
                        <div className="relative h-full bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col hover:transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">

                            {/* Badge */}
                            <div className="absolute top-0 right-0 bg-gradient-to-l from-red-600 to-transparent px-4 py-1 rounded-bl-xl border-b border-l border-red-500/30">
                                <span className="text-xs font-bold text-white tracking-widest uppercase">Most Popular</span>
                            </div>

                            <div className="mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-red-500/20 rounded-xl flex items-center justify-center mb-4 border border-purple-500/30">
                                    <Sprout className="w-6 h-6 text-purple-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Vampire Accelerator</h3>
                                <p className="text-slate-400 text-sm">For ambitious projects needing strategic guidance and network access.</p>
                            </div>

                            <div className="mb-8">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-bold text-white">2-5%</span>
                                    <span className="text-slate-500">Equity</span>
                                </div>
                                <p className="text-xs text-slate-500 mt-2">Success-based model. We grow with you.</p>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                <ListItem text="Full Access to 'Sentinel AI' Audits" highlight />
                                <ListItem text="Direct Mentorship from Industry Vets" />
                                <ListItem text="Access to VC Partner Network" />
                                <ListItem text="Legal Structuring & Tokenomics" />
                                <ListItem text="Marketing Amplification" />
                            </ul>

                            <button onClick={() => alert("Applications opening soon for Q1 2026 Cohort!")} className="block w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-500 hover:to-red-500 text-white font-bold text-center transition-all shadow-lg hover:shadow-red-500/25">
                                Apply for Incubation
                            </button>
                        </div>
                    </div>

                </div>

                {/* FAQ / Trust Section */}
                <div className="mt-24 text-center max-w-3xl mx-auto border-t border-white/5 pt-12">
                    <h2 className="text-2xl font-bold mb-8">Trusted by Builders</h2>
                    <div className="flex justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Mock Logos - represented as text for now */}
                        <span className="font-bold text-xl tracking-widest text-slate-300">BLOCKHEX</span>
                        <span className="font-bold text-xl tracking-widest text-slate-300">SUIAARTS</span>
                        <span className="font-bold text-xl tracking-widest text-slate-300">NEXUS</span>
                    </div>
                </div>

            </div>
        </main>
    );
}

function ListItem({ text, highlight = false }: { text: string, highlight?: boolean }) {
    return (
        <li className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${highlight ? 'bg-green-500/20 text-green-400' : 'bg-slate-800 text-slate-400'}`}>
                <Check className="w-3 h-3" />
            </div>
            <span className={`text-sm ${highlight ? 'text-white font-medium' : 'text-slate-300'}`}>{text}</span>
        </li>
    );
}
