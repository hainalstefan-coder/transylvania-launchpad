"use client";
import Link from "next/link";
import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { useUser } from "../context/UserContext";

export function Navbar() {
    const account = useCurrentAccount();
    const { checkKycRequired } = useUser();
    const isKycRequired = checkKycRequired();

    return (
        <nav className="flex justify-between items-center p-4 border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <Link href="/" className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Transylvania Launchpad
                </Link>
            </div>
            <div className="flex items-center gap-4">
                <Link href="/create" className="text-sm font-medium hover:text-purple-300 transition-colors">
                    Issue Equity
                </Link>
                <Link href="/partners" className="text-sm font-medium hover:text-purple-300 transition-colors">
                    Partners
                </Link>

                {account && isKycRequired && (
                    <Link href="/kyc" className="px-4 py-2 bg-yellow-500/10 text-yellow-400 border border-yellow-500/50 rounded-lg text-sm font-bold hover:bg-yellow-500/20 transition-all flex items-center gap-2">
                        <span>⚠️</span> Complete Setup
                    </Link>
                )}

                {account && !isKycRequired && (
                    <Link href="/dashboard" className="text-sm font-medium hover:text-purple-300 transition-colors">
                        My Dashboard
                    </Link>
                )}

                <ConnectButton />
            </div>
        </nav>
    );
}
