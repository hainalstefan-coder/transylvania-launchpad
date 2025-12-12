"use client";

import { useCurrentAccount } from '@mysten/dapp-kit';
import { useUser, Investment } from '../../context/UserContext';
import { useCampaign } from '../../context/CampaignContext';
import Link from 'next/link';

export default function DashboardPage() {
    const account = useCurrentAccount();
    const { profile, loading, checkKycRequired } = useUser();
    const { getCampaign } = useCampaign();

    if (loading) return null;

    if (!account) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <h1 className="text-2xl font-bold">Please Connect Wallet</h1>
            </div>
        );
    }

    if (checkKycRequired()) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6">
                <h1 className="text-3xl font-bold">Account Verification Required</h1>
                <p className="text-slate-400 max-w-md text-center">
                    You need to complete the KYC process before accessing your dashboard and investments.
                </p>
                <Link href="/kyc" className="px-8 py-4 bg-yellow-500 text-black font-bold rounded-full hover:bg-yellow-400 transition-colors">
                    Complete KYC
                </Link>
            </div>
        );
    }

    // Sort investments by date desc
    const investments = [...(profile?.investments || [])].reverse();

    return (
        <div className="max-w-6xl mx-auto py-8">
            {/* Header / Profile Summary */}
            <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-white/10 rounded-3xl p-8 mb-12 backdrop-blur-md">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-3xl font-bold">
                            {profile?.name ? profile.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-white">{profile?.name || 'Investor'}</h1>
                            <p className="text-slate-300 font-mono text-sm opacity-80">{account.address}</p>
                        </div>
                    </div>
                    <div className="flex gap-8 text-center bg-black/30 p-4 rounded-2xl border border-white/5">
                        <div>
                            <div className="text-sm text-slate-400 uppercase tracking-wider mb-1">Total Deployed</div>
                            <div className="text-2xl font-bold text-white font-mono">
                                {investments.reduce((acc, curr) => acc + parseFloat(curr.amount), 0).toLocaleString()} SUI
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-slate-400 uppercase tracking-wider mb-1">Status</div>
                            <div className="text-green-400 font-bold flex items-center justify-center gap-1">
                                <span>✓</span> Verified
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                My Portfolio
                <span className="text-sm bg-white/10 text-slate-300 px-3 py-1 rounded-full">{investments.length} Assets</span>
            </h2>

            {investments.length === 0 ? (
                <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-white/5 border-dashed">
                    <p className="text-slate-500 mb-6 text-xl">No investments found.</p>
                    <Link href="/#invest" className="px-8 py-3 bg-purple-600/20 border border-purple-500/50 text-purple-300 rounded-full hover:bg-purple-600 hover:text-white transition-all">
                        Explore Live Deals
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6">
                    {investments.map((inv, idx) => {
                        const campaign = getCampaign(inv.campaignId);
                        // Fallback for mock/deleted campaigns
                        const name = campaign?.name || (inv.campaignId === 'blockhex' ? 'BlockHex Solutions' : 'Unknown Asset');
                        const ticker = campaign?.ticker || (inv.campaignId === 'blockhex' ? 'BHEX' : '???');

                        return (
                            <div key={idx} className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 flex items-center justify-between hover:border-purple-500/30 transition-all">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-xl font-bold text-slate-500">
                                        {ticker.substring(0, 2)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">{name}</h3>
                                        <div className="text-sm text-slate-500 font-mono">
                                            {new Date(inv.date).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xl font-bold font-mono">{parseFloat(inv.amount).toLocaleString()} SUI</div>
                                    <div className="text-xs text-green-400">Successfully Allocated</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
