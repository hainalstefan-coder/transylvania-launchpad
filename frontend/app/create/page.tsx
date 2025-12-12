"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCampaign } from '../../context/CampaignContext';

export default function CreateSalePage() {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        ticker: '',
        target: '',
        softCap: '',
        minInvestment: '',
        deadline: '',
    });

    const router = useRouter();
    const { addCampaign } = useCampaign();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validation (basic)
        if (!formData.name || !formData.target) {
            alert("Please fill in required fields");
            return;
        }

        // Save campaign via context
        addCampaign({
            name: formData.name,
            description: formData.description,
            ticker: formData.ticker,
            target: formData.target,
            softCap: formData.softCap || '0',
            minAllocation: formData.minInvestment || '0',
            deadline: formData.deadline || new Date(Date.now() + 86400000).toISOString(),
        });

        // Redirect to home
        router.push('/');
    }

    return (
        <div className="max-w-2xl mx-auto py-12">
            <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Issue New Equity
            </h1>

            <form onSubmit={handleSubmit} className="bg-slate-900/50 p-8 rounded-3xl border border-white/10 space-y-6 backdrop-blur-sm">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Startup Name</label>
                    <input
                        type="text"
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors"
                        placeholder="e.g. Transylvania Tech"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Ticker Symbol</label>
                    <input
                        type="text"
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors uppercase font-mono"
                        placeholder="e.g. TRSY"
                        value={formData.ticker}
                        onChange={(e) => setFormData({ ...formData, ticker: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Target Raise (SUI)</label>
                    <input
                        type="number"
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors font-mono"
                        placeholder="10000"
                        value={formData.target}
                        onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Soft Cap (SUI) - Minimum to Raise</label>
                    <input
                        type="number"
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors font-mono"
                        placeholder="5000"
                        value={formData.softCap}
                        onChange={(e) => setFormData({ ...formData, softCap: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Minimum Investments (SUI)</label>
                    <input
                        type="number"
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors font-mono"
                        placeholder="10"
                        value={formData.minInvestment}
                        onChange={(e) => setFormData({ ...formData, minInvestment: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Deadline / Expiration Date</label>
                    <input
                        type="datetime-local"
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors font-mono"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                    <textarea
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 transition-colors h-32"
                        placeholder="Describe your startup..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-purple-500/20"
                >
                    Create Launchpad Pool
                </button>
            </form>
        </div>
    );
}
