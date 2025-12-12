"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useCurrentAccount } from '@mysten/dapp-kit';

export interface Investment {
    campaignId: string;
    amount: string;
    date: string;
}

export interface UserProfile {
    walletAddress: string;
    kycStatus: 'none' | 'pending' | 'verified';
    name?: string;
    email?: string;
    investments: Investment[];
}

interface UserContextType {
    profile: UserProfile | null;
    kycStatus: 'none' | 'pending' | 'verified';
    loading: boolean;
    updateKyc: (data: { name: string; email: string }) => void;
    addInvestment: (campaignId: string, amount: string) => void;
    checkKycRequired: () => boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const account = useCurrentAccount();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    // Load profile when account changes
    useEffect(() => {
        if (!account) {
            setProfile(null);
            setLoading(false);
            return;
        }

        const stored = localStorage.getItem(`user_${account.address}`);
        if (stored) {
            try {
                setProfile(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse user profile", e);
                // Initialize new profile if parse fails
                const newProfile: UserProfile = {
                    walletAddress: account.address,
                    kycStatus: 'none',
                    investments: []
                };
                setProfile(newProfile);
            }
        } else {
            // New user
            const newProfile: UserProfile = {
                walletAddress: account.address,
                kycStatus: 'none',
                investments: []
            };
            setProfile(newProfile);
        }
        setLoading(false);
    }, [account]);

    const saveProfile = (p: UserProfile) => {
        setProfile(p);
        localStorage.setItem(`user_${p.walletAddress}`, JSON.stringify(p));
    };

    const updateKyc = (data: { name: string; email: string }) => {
        if (!profile) return;
        const updated: UserProfile = {
            ...profile,
            ...data,
            kycStatus: 'verified' // Auto-verify for mock
        };
        saveProfile(updated);
    };

    const addInvestment = (campaignId: string, amount: string) => {
        if (!profile) return;
        const newInvestment: Investment = {
            campaignId,
            amount,
            date: new Date().toISOString()
        };
        const updated: UserProfile = {
            ...profile,
            investments: [...profile.investments, newInvestment]
        };
        saveProfile(updated);
    };

    const checkKycRequired = () => {
        if (!profile) return true; // Require login first
        return profile.kycStatus !== 'verified';
    };

    return (
        <UserContext.Provider value={{
            profile,
            kycStatus: profile?.kycStatus || 'none',
            loading,
            updateKyc,
            addInvestment,
            checkKycRequired
        }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
