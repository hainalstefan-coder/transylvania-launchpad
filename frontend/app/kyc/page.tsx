"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCurrentAccount } from '@mysten/dapp-kit';
import { useUser } from '../../context/UserContext';
import Link from 'next/link';

export default function KycPage() {
    const account = useCurrentAccount();
    const router = useRouter();
    const { updateKyc, loading } = useUser();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateKyc(formData);
        router.push('/dashboard');
    };

    if (loading) return null;

    if (!account) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <h1 className="text-2xl font-bold">Please Connect Wallet</h1>
                <p className="text-slate-400">You need to connect your Sui wallet to complete KYC.</p>
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto py-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Identity Verification (KYC)
            </h1>
            <p className="text-slate-400 mb-8">
                To comply with regulations and ensure a safe trading environment, we require all investors to verify their identity.
            </p>

            <form onSubmit={handleSubmit} className="bg-slate-900/50 p-8 rounded-3xl border border-white/10 space-y-6 backdrop-blur-sm">

                <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl mb-6">
                    <p className="text-yellow-200 text-sm">
                        <strong>Note:</strong> This is a mock KYC process for the demo. No real documents are processed.
                    </p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Full Legal Name</label>
                    <input
                        type="text"
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                    <input
                        type="email"
                        className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                </div>

                <div className="border-t border-white/10 pt-6">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Government ID Upload</label>
                    <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-white/30 transition-colors cursor-pointer bg-black/20">
                        <span className="text-2xl mb-2 block">📄</span>
                        <span className="text-sm text-slate-500">Click to upload Passport or Driver's License</span>
                    </div>
                </div>

                <div className="flex gap-4">
                    <Link href="/" className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl transition-all text-center">
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        className="flex-[2] py-4 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20"
                    >
                        Verify Identity
                    </button>
                </div>
            </form>
        </div>
    );
}
