"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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
}

interface CampaignContextType {
    campaigns: Campaign[];
    addCampaign: (campaign: Omit<Campaign, 'id' | 'raised' | 'status' | 'imageUrl'>) => void;
    getCampaign: (id: string) => Campaign | undefined;
    updateCampaignRaised: (id: string, amount: string) => void;
}

const CampaignContext = createContext<CampaignContextType | undefined>(undefined);

export function CampaignProvider({ children }: { children: ReactNode }) {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem('campaigns');
        if (stored) {
            try {
                let parsed: Campaign[] = JSON.parse(stored);
                // Check for expiration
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
                // Update storage with new statuses
                localStorage.setItem('campaigns', JSON.stringify(parsed));
            } catch (e) {
                console.error("Failed to parse campaigns", e);
            }
        }
    }, []);

    const addCampaign = (data: Omit<Campaign, 'id' | 'raised' | 'status' | 'imageUrl'>) => {
        const newCampaign: Campaign = {
            ...data,
            id: data.name.toLowerCase().replace(/\s+/g, '-'),
            raised: '0',
            status: 'Active',
            // fields now passed in data: minAllocation, softCap, deadline
            imageUrl: '/startup_tech.png', // Default mock image
        };

        const updated = [...campaigns, newCampaign];
        setCampaigns(updated);
        localStorage.setItem('campaigns', JSON.stringify(updated));
    };

    const getCampaign = (id: string) => {
        return campaigns.find(c => c.id === id);
    };

    const updateCampaignRaised = (id: string, amount: string) => {
        setCampaigns(prev => prev.map(c => {
            if (c.id === id) {
                // Use parseFloat to handle decimals like "0.2"
                // Also handle potential commas in existing string just in case
                const currentRaised = parseFloat(c.raised.replace(/,/g, '')) || 0;
                const addedAmount = parseFloat(amount) || 0;
                const newRaised = (currentRaised + addedAmount).toString();
                return { ...c, raised: newRaised };
            }
            return c;
        }));

        // Persist to localStorage to ensure "Total Raised" is saved
        // We need to access the NEW state, but since setCampaigns is async, 
        // we should manually construct the updated array for storage here to be safe, 
        // or use a separate useEffect for persistence (cleaner).
        // For now, let's replicate the map logic to save immediately.
        const updated = campaigns.map(c => {
            if (c.id === id) {
                const currentRaised = parseFloat(c.raised.replace(/,/g, '')) || 0;
                const addedAmount = parseFloat(amount) || 0;
                return { ...c, raised: (currentRaised + addedAmount).toString() };
            }
            return c;
        });
        localStorage.setItem('campaigns', JSON.stringify(updated));
    };

    return (
        <CampaignContext.Provider value={{ campaigns, addCampaign, getCampaign, updateCampaignRaised }}>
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
