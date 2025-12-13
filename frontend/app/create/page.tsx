"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCampaign, Milestone } from '../../context/CampaignContext';
import { Plus, Trash2, Calendar, Target, DollarSign, TrendingUp, Cpu } from 'lucide-react';

export default function CreateSalePage() {
    const router = useRouter();
    const { addCampaign } = useCampaign();

    const [activeSection, setActiveSection] = useState(0); // For multi-step feel if needed, but lets keep it single page scroll for now

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        ticker: '',
        target: '',
        softCap: '',
        minInvestment: '',
        deadline: '',
        phase: 'Idea' as 'Idea' | 'Prototype' | 'MVP' | 'Growth' | 'Scaling',
        metrics: {
            revenue: '',
            users: '',
            mrr: '',
            other: ''
        }
    });

    const [roadmap, setRoadmap] = useState<Partial<Milestone>[]>([
        {
            id: 'm1',
            title: 'Project Launch',
            description: 'Initial token generation event and platform release.',
            date: new Date(Date.now() + 7776000000).toISOString().split('T')[0],
            fundsToReleasePercent: 20
        }
    ]);

    const addMilestone = () => {
        const id = `m${roadmap.length + 1}-${Date.now()}`;
        setRoadmap([...roadmap, {
            id,
            title: '',
            description: '',
            date: '',
            fundsToReleasePercent: 0
        }]);
    };

    const removeMilestone = (index: number) => {
        setRoadmap(roadmap.filter((_, i) => i !== index));
    };

    const updateMilestone = (index: number, field: string, value: any) => {
        const newRoadmap = [...roadmap];
        newRoadmap[index] = { ...newRoadmap[index], [field]: value };
        setRoadmap(newRoadmap);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.target) {
            alert("Please fill in required fields");
            return;
        }

        // Validate Roadmap Funds
        const totalFunds = roadmap.reduce((acc, m) => acc + (m.fundsToReleasePercent || 0), 0);
        if (totalFunds > 100) {
            alert(`Total funds to release cannot exceed 100%. Current: ${totalFunds}%`);
            return;
        }

        // Construct final roadmap objects
        const finalRoadmap: Milestone[] = roadmap.map((m, i) => ({
            id: m.id || `m${i}`,
            title: m.title || 'Untitled Milestone',
            description: m.description || '',
            date: m.date ? new Date(m.date).toISOString() : new Date().toISOString(),
            status: 'Upcoming',
            proof: null,
            votes: [],
            fundsToReleasePercent: m.fundsToReleasePercent || 0,
            auditStatus: 'idle',
            trustScore: null,
            auditLog: []
        }));

        addCampaign({
            name: formData.name,
            description: formData.description,
            ticker: formData.ticker,
            target: formData.target,
            softCap: formData.softCap || '0',
            minAllocation: formData.minInvestment || '0',
            deadline: formData.deadline || new Date(Date.now() + 86400000).toISOString(),
            phase: formData.phase,
            metrics: formData.metrics,
            roadmap: finalRoadmap
        });

        router.push('/');
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Launch Your Vision
            </h1>
            <p className="text-xl text-slate-400 mb-12">
                Create a transparent, milestone-based fundraising campaign.
            </p>

            <form onSubmit={handleSubmit} className="space-y-12">

                {/* 1. Basic Info */}
                <section className="bg-slate-900/50 p-8 rounded-3xl border border-white/10 backdrop-blur-sm space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">
                            <Target className="w-5 h-5" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Project Essentials</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Project Name</label>
                            <input
                                type="text"
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="e.g. Nebula Protocol"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Ticker Symbol</label>
                            <input
                                type="text"
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors uppercase font-mono"
                                placeholder="NBL"
                                value={formData.ticker}
                                onChange={(e) => setFormData({ ...formData, ticker: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Description / Pitch</label>
                        <textarea
                            className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors h-32"
                            placeholder="Describe your project, mission, and value proposition..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                </section>

                {/* 2. Funding & Phase */}
                <section className="bg-slate-900/50 p-8 rounded-3xl border border-white/10 backdrop-blur-sm space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                            <DollarSign className="w-5 h-5" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Funding & Traction</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Target Raise (SUI)</label>
                            <input
                                type="number"
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors font-mono"
                                value={formData.target}
                                onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Soft Cap (SUI)</label>
                            <input
                                type="number"
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors font-mono"
                                value={formData.softCap}
                                onChange={(e) => setFormData({ ...formData, softCap: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Min Ticket (SUI)</label>
                            <input
                                type="number"
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors font-mono"
                                value={formData.minInvestment}
                                onChange={(e) => setFormData({ ...formData, minInvestment: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Campaign End Date</label>
                            <input
                                type="datetime-local"
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                value={formData.deadline}
                                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="border-t border-white/5 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Current Phase</label>
                            <select
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none cursor-pointer"
                                value={formData.phase}
                                onChange={(e) => setFormData({ ...formData, phase: e.target.value as any })}
                            >
                                <option value="Idea">Idea Stage</option>
                                <option value="Prototype">Prototype</option>
                                <option value="MVP">MVP Live</option>
                                <option value="Growth">Growth</option>
                                <option value="Scaling">Scaling</option>
                            </select>
                        </div>

                        {/* Metrics Section */}
                        <div className="space-y-4">
                            <label className="text-sm font-medium text-slate-300">Key Metrics (Optional)</label>
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Revenue (Arr)"
                                    className="bg-black/40 border border-white/10 rounded-xl p-3 text-white text-sm"
                                    value={formData.metrics.revenue}
                                    onChange={(e) => setFormData({ ...formData, metrics: { ...formData.metrics, revenue: e.target.value } })}
                                />
                                <input
                                    type="text"
                                    placeholder="# Users"
                                    className="bg-black/40 border border-white/10 rounded-xl p-3 text-white text-sm"
                                    value={formData.metrics.users}
                                    onChange={(e) => setFormData({ ...formData, metrics: { ...formData.metrics, users: e.target.value } })}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Roadmap Builder */}
                <section className="bg-slate-900/50 p-8 rounded-3xl border border-white/10 backdrop-blur-sm space-y-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-400">
                                <TrendingUp className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">Execution Roadmap</h2>
                                <p className="text-slate-400 text-sm">Define milestones to unlock investor funds.</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={addMilestone}
                            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-sm font-medium transition-colors"
                        >
                            <Plus className="w-4 h-4" /> Add Milestone
                        </button>
                    </div>

                    <div className="space-y-4">
                        {roadmap.map((milestone, index) => (
                            <div key={index} className="bg-black/20 p-6 rounded-2xl border border-white/5 relative group">
                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        type="button"
                                        onClick={() => removeMilestone(index)}
                                        className="text-slate-500 hover:text-red-400 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                    <div className="md:col-span-8 space-y-4">
                                        <input
                                            type="text"
                                            placeholder="Milestone Title"
                                            className="w-full bg-transparent border-b border-white/10 text-lg font-bold text-white focus:outline-none focus:border-green-500 placeholder-slate-600 pb-2"
                                            value={milestone.title}
                                            onChange={(e) => updateMilestone(index, 'title', e.target.value)}
                                        />
                                        <textarea
                                            placeholder="What will be delivered? What is the criteria for success?"
                                            className="w-full bg-transparent text-slate-400 text-sm focus:outline-none resize-none h-20 placeholder-slate-600"
                                            value={milestone.description}
                                            onChange={(e) => updateMilestone(index, 'description', e.target.value)}
                                        />
                                    </div>
                                    <div className="md:col-span-4 space-y-4 border-l border-white/5 pl-4">
                                        <div>
                                            <label className="text-xs text-slate-500 block mb-1">Completion Date</label>
                                            <input
                                                type="date"
                                                className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-white text-sm"
                                                value={milestone.date}
                                                onChange={(e) => updateMilestone(index, 'date', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-slate-500 block mb-1">Funds Release %</label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="number"
                                                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-white text-sm font-mono text-right"
                                                    placeholder="0"
                                                    value={milestone.fundsToReleasePercent}
                                                    onChange={(e) => updateMilestone(index, 'fundsToReleasePercent', parseFloat(e.target.value))}
                                                />
                                                <span className="text-slate-400 text-sm">%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="pt-8">
                    <button
                        type="submit"
                        className="w-full py-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-xl font-bold rounded-2xl transition-all shadow-[0_0_40px_rgba(147,51,234,0.3)] hover:shadow-[0_0_60px_rgba(147,51,234,0.5)] transform hover:-translate-y-1"
                    >
                        Publish Fundraising Campaign
                    </button>
                    <p className="text-center text-slate-500 text-sm mt-4">
                        By publishing, you agree to the Transylvania Launchpad terms of smart contract deployment.
                    </p>
                </div>

            </form>
        </div>
    );
}
