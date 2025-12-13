"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Vote {
    address: string;
    approve: boolean;
    weight: string; // Amount of SUI invested
}

export interface Proof {
    description: string;
    url: string;
    submittedAt: string;
}

export interface Milestone {
    id: string;
    title: string;
    description: string;
    date: string;
    status: 'Upcoming' | 'In Progress' | 'Under Review' | 'Completed' | 'Failed';
    proof: Proof | null;
    votes: Vote[];
    fundsToReleasePercent: number; // e.g., 25 for 25% of funds
    // Sentinel Audit Fields
    auditStatus: 'idle' | 'running' | 'completed' | 'failed';
    trustScore: number | null;
    auditLog: string[];
}

export interface Campaign {
    id: string;
    name: string;
    description: string;
    ticker: string;
    target: string;
    raised: string; // Mock raised amount
    minAllocation: string; // Mock but now can be real
    softCap: string;
    deadline: string; // ISO String
    status: 'Active' | 'Upcoming' | 'Completed' | 'Failed';
    imageUrl: string; // Mock image
    roadmap: Milestone[];
    fundsUnlockedPercent: number;
    phase: 'Idea' | 'Prototype' | 'MVP' | 'Growth' | 'Scaling';
    metrics: {
        revenue?: string;
        users?: string;
        mrr?: string;
        other?: string;
    };
}

interface CampaignContextType {
    campaigns: Campaign[];
    addCampaign: (campaign: Omit<Campaign, 'id' | 'raised' | 'status' | 'imageUrl' | 'fundsUnlockedPercent'>) => void;
    getCampaign: (id: string) => Campaign | undefined;
    updateCampaignRaised: (id: string, amount: string) => void;
    submitProof: (campaignId: string, milestoneId: string, proof: Proof) => void;
    castVote: (campaignId: string, milestoneId: string, vote: Vote) => void;
    runSentinelAudit: (campaignId: string, milestoneId: string, proof: Proof) => Promise<void>;
}

const CampaignContext = createContext<CampaignContextType | undefined>(undefined);

export function CampaignProvider({ children }: { children: ReactNode }) {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem('campaigns');
        if (stored) {
            try {
                let parsed: Campaign[] = JSON.parse(stored);
                // Check for expiration logic (existing code)
                const now = new Date();
                parsed = parsed.map(c => {
                    if (c.status === 'Active') {
                        const deadlineDate = new Date(c.deadline);
                        if (now > deadlineDate) {
                            const raisedVal = parseFloat(c.raised.replace(/,/g, '')) || 0;
                            const softCapVal = parseFloat(c.softCap.replace(/,/g, '')) || 0;
                            return {
                                ...c,
                                status: raisedVal >= softCapVal ? 'Completed' : 'Failed'
                            };
                        }
                    }
                    return c;
                });
                setCampaigns(parsed);
                localStorage.setItem('campaigns', JSON.stringify(parsed));
            } catch (e) {
                console.error("Failed to parse campaigns", e);
            }
        } else {
            // Seed Mock Data
            const seeds: Campaign[] = [
                {
                    id: 'nova-scout',
                    name: 'Nova Scout',
                    description: 'AI-driven asteroid mining prospector drones. We use machine learning to identify high-value mineral deposits on near-earth asteroids.',
                    ticker: 'NOVA',
                    target: '500,000',
                    raised: '15,000',
                    minAllocation: '500',
                    softCap: '100,000',
                    deadline: new Date(Date.now() + 7776000000).toISOString(),
                    status: 'Active',
                    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000',
                    fundsUnlockedPercent: 0,
                    phase: 'Idea',
                    metrics: { other: 'Patent Pending' },
                    roadmap: [
                        { id: 'm1', title: 'Prototype Design', description: 'Complete blueprints.', date: new Date(Date.now() + 2592000000).toISOString(), status: 'Upcoming', proof: null, votes: [], fundsToReleasePercent: 10, auditStatus: 'idle', trustScore: null, auditLog: [] }
                    ]
                },
                {
                    id: 'hydro-gen',
                    name: 'HydroGen X',
                    description: 'Portable hydrogen fuel cells for remote power generation. Clean energy for off-grid living and disaster relief.',
                    ticker: 'HYD',
                    target: '150,000',
                    raised: '45,000',
                    minAllocation: '100',
                    softCap: '50,000',
                    deadline: new Date(Date.now() + 5000000000).toISOString(),
                    status: 'Active',
                    imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=1000',
                    fundsUnlockedPercent: 20,
                    phase: 'Prototype',
                    metrics: { other: 'Proto v1 Built' },
                    roadmap: []
                },
                {
                    id: 'defi-dash',
                    name: 'DeFi Dash',
                    description: 'The ultimate aggregated dashboard for all your Sui DeFi positions. Track, swap, and yield farm from one interface.',
                    ticker: 'DASH',
                    target: '50,000',
                    raised: '32,500',
                    minAllocation: '50',
                    softCap: '20,000',
                    deadline: new Date(Date.now() + 2000000000).toISOString(),
                    status: 'Active',
                    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
                    fundsUnlockedPercent: 40,
                    phase: 'MVP',
                    metrics: { users: '1,200', revenue: '$500/mo' },
                    roadmap: []
                },
                {
                    id: 'green-chain',
                    name: 'GreenChain Logistics',
                    description: 'End-to-end supply chain tracking on Sui with carbon offset integration. Enterprise grade solution for logistics.',
                    ticker: 'GCL',
                    target: '1,000,000',
                    raised: '850,000',
                    minAllocation: '1000',
                    softCap: '300,000',
                    deadline: new Date(Date.now() + 9000000000).toISOString(),
                    status: 'Active',
                    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
                    fundsUnlockedPercent: 60,
                    phase: 'Growth',
                    metrics: { users: '15 B2B Clients', mrr: '$45,000' },
                    roadmap: []
                },
                {
                    id: 'gaming-guild',
                    name: 'SuiGaming Guild',
                    description: 'The largest decentralized gaming guild on Sui. Rent assets, join tournaments, and earn yield.',
                    ticker: 'GG',
                    target: '2,500,000',
                    raised: '2,500,000',
                    minAllocation: '200',
                    softCap: '1,000,000',
                    deadline: new Date(Date.now() - 100000).toISOString(),
                    status: 'Completed',
                    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000',
                    fundsUnlockedPercent: 80,
                    phase: 'Scaling',
                    metrics: { users: '150,000', revenue: '$1.2M ARR' },
                    roadmap: []
                }
            ];
            setCampaigns(seeds);
            localStorage.setItem('campaigns', JSON.stringify(seeds));
        }
    }, []);

    const addCampaign = (data: Omit<Campaign, 'id' | 'raised' | 'status' | 'imageUrl' | 'fundsUnlockedPercent'>) => {
        const newCampaign: Campaign = {
            ...data,
            id: data.name.toLowerCase().replace(/\s+/g, '-'),
            raised: '0',
            status: 'Active',
            imageUrl: '/startup_tech.png', // Default mock image
            fundsUnlockedPercent: 0,

        };

        const updated = [...campaigns, newCampaign];
        setCampaigns(updated);
        localStorage.setItem('campaigns', JSON.stringify(updated));
    };

    const getCampaign = (id: string) => {
        return campaigns.find(c => c.id === id);
    };

    const updateCampaignRaised = (id: string, amount: string) => {
        const updateFn = (prev: Campaign[]) => prev.map(c => {
            if (c.id === id) {
                const currentRaised = parseFloat(c.raised.replace(/,/g, '')) || 0;
                const addedAmount = parseFloat(amount) || 0;
                return { ...c, raised: (currentRaised + addedAmount).toString() };
            }
            return c;
        });

        setCampaigns(prev => {
            const updated = updateFn(prev);
            localStorage.setItem('campaigns', JSON.stringify(updated));
            return updated;
        });
    };

    const submitProof = (campaignId: string, milestoneId: string, proof: Proof) => {
        const updateFn = (prev: Campaign[]) => prev.map(c => {
            if (c.id === campaignId) {
                const updatedRoadmap = c.roadmap.map(m => {
                    if (m.id === milestoneId) {
                        return { ...m, proof, status: 'Under Review' as const };
                    }
                    return m;
                });
                return { ...c, roadmap: updatedRoadmap };
            }
            return c;
        });

        setCampaigns(prev => {
            const updated = updateFn(prev);
            localStorage.setItem('campaigns', JSON.stringify(updated));
            return updated;
        });
    };

    const runSentinelAudit = async (campaignId: string, milestoneId: string, proof: Proof) => {
        // Set running state
        setCampaigns(prev => {
            const updated = prev.map(c => {
                if (c.id === campaignId) {
                    return {
                        ...c,
                        roadmap: c.roadmap.map(m => m.id === milestoneId ? { ...m, auditStatus: 'running' as const, auditLog: [] } : m)
                    };
                }
                return c;
            })
            // no save yet
            return updated;
        });

        try {
            const res = await fetch('/api/sentinel', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ proofUrl: proof.url, description: proof.description })
            });
            const data = await res.json();

            // Simulate "streaming" update of logs? 
            // For now, we just update all at once or could implement a timer here to reveal them.
            // Let's just update final state.

            setCampaigns(prev => {
                const updated = prev.map(c => {
                    if (c.id === campaignId) {
                        return {
                            ...c,
                            roadmap: c.roadmap.map(m => m.id === milestoneId ? {
                                ...m,
                                auditStatus: 'completed' as const,
                                trustScore: data.score,
                                auditLog: data.logs
                            } : m)
                        };
                    }
                    return c;
                })
                localStorage.setItem('campaigns', JSON.stringify(updated));
                return updated;
            });

        } catch (e) {
            console.error("Sentinel Failed", e);
            setCampaigns(prev => {
                const updated = prev.map(c => {
                    if (c.id === campaignId) {
                        return {
                            ...c,
                            roadmap: c.roadmap.map(m => m.id === milestoneId ? {
                                ...m,
                                auditStatus: 'failed' as const,
                                auditLog: ['CONNECTION ERROR: SENTINEL OFFLINE']
                            } : m)
                        };
                    }
                    return c;
                })
                return updated;
            });
        }
    };

    const castVote = (campaignId: string, milestoneId: string, vote: Vote) => {
        const updateFn = (prev: Campaign[]) => prev.map(c => {
            if (c.id === campaignId) {
                let updatedRoadmap = c.roadmap.map(m => {
                    if (m.id === milestoneId) {
                        // Remove existing vote by this address if any
                        const otherVotes = m.votes.filter(v => v.address !== vote.address);
                        const newVotes = [...otherVotes, vote];

                        // Check consensus
                        // Calculate total weight voted
                        const totalVotedWeight = newVotes.reduce((sum, v) => sum + parseFloat(v.weight), 0);
                        const yesWeight = newVotes.filter(v => v.approve).reduce((sum, v) => sum + parseFloat(v.weight), 0);
                        const noWeight = totalVotedWeight - yesWeight;

                        // Simple majority of cast votes
                        // In real world, might wait for time window or quorum.
                        // Here we just update the vote state. The status change logic could be triggered manually or by time.
                        // For this demo, let's say if > 50% of *current raised* funds have voted, we finalize? 
                        // Or just let the vote sit there until a "Finalize" action?
                        // Let's implement immediate finalization if we reach a threshold, OR just keep it 'Under Review' 
                        // and show the status.
                        // Actually, user wants "Investors vote... If >50% agree... continue".
                        // Let's keep it in 'Under Review' until a separate check or maybe just update stats.
                        // We will allow users to flip their vote until the deadline? Not specified.
                        // Let's just store the vote for now.

                        return { ...m, votes: newVotes };
                    }
                    return m;
                });

                // Determine if we should finalize the milestone (Simulated Trigger)
                // For demo purposes, we'll finalize if > 50% of the TOTAL RAISED has voted.
                const milestone = updatedRoadmap.find(m => m.id === milestoneId);
                if (milestone && milestone.status === 'Under Review') {
                    const totalRaised = parseFloat(c.raised.replace(/,/g, '')) || 1; // Avoid div by 0
                    const totalVotedWeight = milestone.votes.reduce((sum, v) => sum + parseFloat(v.weight), 0);

                    // Mock: Finalize immediately if this specific vote tips the scale? 
                    // Or honestly just let it be dynamic.
                    // Let's check if the YES votes > 50% of total raised (Super strict) or YES > NO (Simple majority)? 
                    // "If over 50% of the investors agree" -> implies 50% of investors (by count or stake?). User said "weighted vote".
                    // Let's assume > 50% of Stake AGREES -> Pass.
                    // If > 50% of Stake DISAGREES -> Fail.

                    const yesWeight = milestone.votes.filter(v => v.approve).reduce((sum, v) => sum + parseFloat(v.weight), 0);
                    const noWeight = milestone.votes.filter(v => !v.approve).reduce((sum, v) => sum + parseFloat(v.weight), 0);

                    if (yesWeight > totalRaised * 0.5) {
                        // PASS
                        updatedRoadmap = updatedRoadmap.map(m =>
                            m.id === milestoneId ? { ...m, status: 'Completed' as const } : m
                        );
                        // Unlock funds
                        c.fundsUnlockedPercent += milestone.fundsToReleasePercent;
                    } else if (noWeight > totalRaised * 0.5) {
                        // FAIL
                        updatedRoadmap = updatedRoadmap.map(m =>
                            m.id === milestoneId ? { ...m, status: 'Failed' as const } : m
                        );
                        // Trigger Campaign Failure?
                        c.status = 'Failed';
                    }
                }

                return { ...c, roadmap: updatedRoadmap };
            }
            return c;
        });

        setCampaigns(prev => {
            const updated = updateFn(prev);
            localStorage.setItem('campaigns', JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <CampaignContext.Provider value={{ campaigns, addCampaign, getCampaign, updateCampaignRaised, submitProof, castVote, runSentinelAudit }}>
            {children}
        </CampaignContext.Provider>
    );
}

export function useCampaign() {
    const context = useContext(CampaignContext);
    if (context === undefined) {
        throw new Error('useCampaign must be used within a CampaignProvider');
    }
    return context;
}
