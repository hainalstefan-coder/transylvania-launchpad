import { useState, useEffect } from 'react';
import { Milestone, Proof, Vote } from "../context/CampaignContext";
import { Copy, ExternalLink, Check, X, UploadCloud, Clock, ShieldCheck } from "lucide-react";
import SentinelTerminal from './SentinelTerminal';

interface MilestoneCardProps {
    milestone: Milestone;
    campaignId: string;
    isOwner: boolean;
    userInvestment: number;
    userAddress: string | undefined;
    onSubmitProof: (proof: Proof) => void;
    onVote: (vote: Vote) => void;
    onRunAudit: (proof: Proof) => void; // New prop
}

export default function MilestoneCard({
    milestone,
    isOwner,
    userInvestment,
    userAddress,
    onSubmitProof,
    onVote,
    onRunAudit
}: MilestoneCardProps) {

    // Form state for Proof Submission
    const [proofDesc, setProofDesc] = useState('');
    const [proofUrl, setProofUrl] = useState('');

    // Voting Calculations
    const totalVotes = milestone.votes.reduce((sum, v) => sum + parseFloat(v.weight), 0);
    const yesVotes = milestone.votes.filter(v => v.approve).reduce((sum, v) => sum + parseFloat(v.weight), 0);
    const noVotes = milestone.votes.filter(v => !v.approve).reduce((sum, v) => sum + parseFloat(v.weight), 0);

    const yesPercent = totalVotes > 0 ? (yesVotes / totalVotes) * 100 : 0;
    const noPercent = totalVotes > 0 ? (noVotes / totalVotes) * 100 : 0;

    const userVote = milestone.votes.find(v => v.address === userAddress);

    useEffect(() => {
        // Auto-run audit if there is proof but no audit run yet (and we are in a state to do so)
        // For now, let's trigger it manually via the submission handler, but if we reload page,
        // checks should be persistent.
        if (milestone.proof && milestone.auditStatus === 'idle') {
            onRunAudit(milestone.proof);
        }
    }, [milestone.proof, milestone.auditStatus]); // Check deps carefully

    const handleProofSubmit = () => {
        if (!proofDesc || !proofUrl) return alert("Please fill in all fields");
        const proof = {
            description: proofDesc,
            url: proofUrl,
            submittedAt: new Date().toISOString()
        };
        onSubmitProof(proof);
        // Trigger Audit immediately
        onRunAudit(proof);
    };

    return (
        <div className="bg-slate-900/80 backdrop-blur border border-white/10 rounded-2xl p-6 min-h-[400px]">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{milestone.title}</h2>
                    <p className="text-slate-400">{milestone.description}</p>
                </div>
                <div className="text-right">
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Status</div>
                    <div className={`text-sm font-bold px-3 py-1 rounded-full border inline-block
                        ${milestone.status === 'Completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                            milestone.status === 'Failed' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                milestone.status === 'Under Review' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                    'bg-slate-800 text-slate-400 border-slate-700'}`}>
                        {milestone.status}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Proof Section */}
                <div className="bg-black/30 rounded-xl p-6 border border-white/5 h-full">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <UploadCloud className="w-5 h-5 text-purple-400" />
                        Proof of Completion
                    </h3>

                    {milestone.proof ? (
                        <div className="space-y-4">
                            <div className="text-slate-300 bg-white/5 p-4 rounded-lg">
                                {milestone.proof.description}
                            </div>
                            <a
                                href={milestone.proof.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                            >
                                <ExternalLink className="w-4 h-4" />
                                View Evidence
                            </a>
                            <div className="text-xs text-slate-500 font-mono">
                                Submitted: {new Date(milestone.proof.submittedAt).toLocaleDateString()}
                            </div>
                        </div>
                    ) : (
                        isOwner ? (
                            <div className="space-y-4">
                                <textarea
                                    className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500"
                                    placeholder="Describe_work_(e.g. 'Released_v1.0_on_GitHub')"
                                    rows={3}
                                    value={proofDesc}
                                    onChange={(e) => setProofDesc(e.target.value)}
                                />
                                <input
                                    type="text"
                                    className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500"
                                    placeholder="Evidence_URL_(e.g. github.com/...)"
                                    value={proofUrl}
                                    onChange={(e) => setProofUrl(e.target.value)}
                                />
                                <button
                                    onClick={handleProofSubmit}
                                    className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold transition-all w-full"
                                >
                                    Submit Proof & Run Audit
                                </button>
                            </div>
                        ) : (
                            <div className="text-slate-500 italic flex items-center gap-2 h-32 justify-center">
                                <Clock className="w-4 h-4" />
                                Waiting for startup to submit proof...
                            </div>
                        )
                    )}
                </div>

                {/* Sentinel AI Section */}
                <div>
                    {milestone.proof ? (
                        <SentinelTerminal
                            status={milestone.auditStatus}
                            logs={milestone.auditLog}
                            score={milestone.trustScore}
                        />
                    ) : (
                        <div className="h-full border border-white/5 rounded-xl bg-black/20 flex flex-col items-center justify-center text-slate-600">
                            <ShieldCheck className="w-12 h-12 mb-4 opacity-20" />
                            <p className="font-mono text-sm">SENTINEL AI STANDBY</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Voting Section */}
            {milestone.status === 'Under Review' && (
                <div className="border-t border-white/10 pt-8 animate-in slide-in-from-bottom-4 duration-500">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-white">Investor Vote</h3>
                        {milestone.trustScore !== null && (
                            <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${milestone.trustScore > 80 ? 'bg-green-500/10 text-green-400 border-green-500/30' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30'}`}>
                                <ShieldCheck className="w-4 h-4" />
                                <span className="text-sm font-bold">Sentinel Score: {milestone.trustScore}/100</span>
                            </div>
                        )}
                    </div>

                    {/* Progress Bar */}
                    <div className="h-4 bg-slate-800 rounded-full overflow-hidden flex mb-2">
                        <div style={{ width: `${yesPercent}%` }} className="bg-green-500 transition-all duration-500" />
                        <div style={{ width: `${noPercent}%` }} className="bg-red-500 transition-all duration-500" />
                    </div>
                    <div className="flex justify-between text-xs font-mono text-slate-400 mb-6">
                        <span className="text-green-400">{yesPercent.toFixed(1)}% Approve</span>
                        <span className="text-red-400">{noPercent.toFixed(1)}% Reject</span>
                    </div>

                    {userInvestment > 0 ? (
                        <div className="flex gap-4">
                            <button
                                onClick={() => onVote({ address: userAddress!, approve: true, weight: userInvestment.toString() })}
                                disabled={!!userVote && userVote.approve}
                                className={`flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
                                   ${userVote?.approve
                                        ? 'bg-green-500/20 text-green-400 border border-green-500/50 cursor-default'
                                        : 'bg-slate-800 hover:bg-green-600/20 text-slate-300 hover:text-green-400 border border-white/10 hover:border-green-500/50'
                                    }`}
                            >
                                <Check className="w-5 h-5" />
                                {userVote?.approve ? 'Voted Yes' : 'Vote Approve'}
                            </button>
                            <button
                                onClick={() => onVote({ address: userAddress!, approve: false, weight: userInvestment.toString() })}
                                disabled={!!userVote && !userVote.approve}
                                className={`flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
                                   ${userVote && !userVote.approve
                                        ? 'bg-red-500/20 text-red-400 border border-red-500/50 cursor-default'
                                        : 'bg-slate-800 hover:bg-red-600/20 text-slate-300 hover:text-red-400 border border-white/10 hover:border-red-500/50'
                                    }`}
                            >
                                <X className="w-5 h-5" />
                                {userVote && !userVote.approve ? 'Voted No' : 'Vote Reject'}
                            </button>
                        </div>
                    ) : (
                        <div className="text-center p-4 bg-white/5 rounded-xl text-slate-400">
                            Only investors can vote on this milestone.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
