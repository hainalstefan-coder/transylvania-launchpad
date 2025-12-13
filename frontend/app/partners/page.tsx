"use client";
import { motion } from 'framer-motion';
import { Server, Briefcase, Scale, ExternalLink, ShieldCheck, Zap, Handshake } from 'lucide-react';

export default function PartnersPage() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const partners = [
        {
            category: "Hosting Services",
            icon: <Server className="w-6 h-6 text-blue-400" />,
            description: "Scalable infrastructure for Web3 innovators.",
            items: [
                { name: "Nebula Cloud", role: "Decentralized Storage", link: "#" },
                { name: "StellarHost", role: "High-Performance Nodes", link: "#" },
                { name: "Orbit VPS", role: "Dedicated GPU Servers", link: "#" }
            ]
        },
        {
            category: "Consultants",
            icon: <Briefcase className="w-6 h-6 text-purple-400" />,
            description: "Expert guidance on tokenomics and growth.",
            items: [
                { name: "Alpha Growth", role: "Go-to-Market Strategy", link: "#" },
                { name: "VentureScale", role: "Tokenomics Design", link: "#" },
                { name: "Impact Labs", role: "Community Building", link: "#" }
            ]
        },
        {
            category: "Legal & Compliance",
            icon: <Scale className="w-6 h-6 text-green-400" />,
            description: "Navigating the regulatory landscape securely.",
            items: [
                { name: "LexChain", role: "Crypto Licensing", link: "#" },
                { name: "CryptoLegal", role: "Smart Contract Audits", link: "#" },
                { name: "SafeHarbor", role: "Regulatory Compliance", link: "#" }
            ]
        }
    ];

    return (
        <div className="min-h-screen pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                        <Handshake className="w-4 h-4" />
                        <span>Trusted Ecosystem</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent mb-6 drop-shadow-xl">
                        Our Strategic Partners
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        We collaborate with industry leaders to provide credible startups with the best infrastructure, advice, and legal protection.
                    </p>
                </motion.div>

                {/* Partners Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {partners.map((section, idx) => (
                        <motion.div
                            key={idx}
                            variants={item}
                            className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-colors group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-white/10 transition-colors" />

                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center border border-white/5 shadow-lg">
                                    {section.icon}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">{section.category}</h2>
                                    <p className="text-sm text-slate-400">{section.description}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {section.items.map((partner, pIdx) => (
                                    <div key={pIdx} className="flex items-center justify-between p-4 rounded-xl bg-black/20 hover:bg-black/40 border border-white/5 transition-colors group/item">
                                        <div>
                                            <h3 className="font-semibold text-white group-hover/item:text-blue-300 transition-colors">{partner.name}</h3>
                                            <p className="text-xs text-slate-500">{partner.role}</p>
                                        </div>
                                        <ExternalLink className="w-4 h-4 text-slate-600 group-hover/item:text-white transition-colors" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-20 p-12 rounded-3xl bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-white/10 text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-20" />
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold text-white mb-4">Become a Partner</h2>
                        <p className="text-slate-300 mb-8 max-w-xl mx-auto">
                            Join our ecosystem and help build the future of decentralized fundraising on Sui.
                        </p>
                        <button className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-slate-200 transition-colors shadow-lg">
                            Apply Now
                        </button>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
