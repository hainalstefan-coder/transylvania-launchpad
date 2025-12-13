"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Shield, Lock, RefreshCcw, CheckCircle, ArrowRight, Activity, Users } from 'lucide-react';
import { motion } from 'framer-motion';

import { useCampaign } from '../context/CampaignContext';

export default function Home() {
  const { campaigns } = useCampaign();
  const [selectedPhase, setSelectedPhase] = useState<string | 'All'>('All');

  const filteredCampaigns = selectedPhase === 'All'
    ? campaigns
    : campaigns.filter(c => c.phase === selectedPhase);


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

  return (
    <div className="flex flex-col gap-20 max-w-7xl mx-auto pb-20">

      {/* Hero Section */}
      <section className="relative w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br from-slate-900 via-[#0f0a1e] to-slate-950 isolate">

        {/* Abstract Background Elemets */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 -z-10" />

        <div className="flex flex-col lg:flex-row items-center p-8 md:p-16 gap-12">
          <div className="flex-1 text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6"
            >
              <Shield className="w-4 h-4" />
              <span>Audited & Secure Architecture</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-100 to-purple-400 bg-clip-text text-transparent drop-shadow-xl leading-tight"
            >
              Invest with Confidence.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed"
            >
              The first <span className="text-white font-semibold">Genesis Launchpad</span> on Sui.
              We protect your capital with on-chain Escrow Vaults and automatic Soft-Cap refunds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#invest"
                className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] text-center flex items-center justify-center gap-2 group">
                Explore Opportunities <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link href="/create"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl backdrop-blur-md transition-all border border-white/10 text-center hover:border-white/20 flex items-center justify-center">
                Raise Capital
              </Link>
            </motion.div>
          </div>

          <div className="flex-1 relative w-full max-w-md lg:max-w-full">
            <div className="relative z-10 bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl skew-y-1 transform transition-transform hover:skew-y-0 duration-500">
              <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-400">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Escrow Protection</h3>
                  <p className="text-slate-400 text-sm">Your funds are safe</p>
                </div>
                <div className="ml-auto text-green-400 font-mono text-sm"> Active</div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-black/40 p-3 rounded-lg border border-white/5">
                  <span className="text-slate-300 text-sm">Soft Cap Guarantee</span>
                  <span className="text-white text-sm font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3 text-green-400" /> Verified</span>
                </div>
                <div className="flex justify-between items-center bg-black/40 p-3 rounded-lg border border-white/5">
                  <span className="text-slate-300 text-sm">Refund Mechanism</span>
                  <span className="text-white text-sm font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3 text-green-400" /> Automated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 hover:bg-slate-900/60 transition-colors">
          <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 mb-6 border border-purple-500/20">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Trustless Escrow</h3>
          <p className="text-slate-400 leading-relaxed">
            Investments are held in a smart contract vault. Founders cannot access funds until the agreed Soft Cap is met.
          </p>
        </div>
        <div className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 hover:bg-slate-900/60 transition-colors">
          <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-6 border border-blue-500/20">
            <RefreshCcw className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Automated Refunds</h3>
          <p className="text-slate-400 leading-relaxed">
            If a project misses its target by the deadline, the smart contract automatically enables full refunds for all investors.
          </p>
        </div>
        <div className="bg-slate-900/40 p-8 rounded-3xl border border-white/5 hover:bg-slate-900/60 transition-colors">
          <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 mb-6 border border-green-500/20">
            <Activity className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Fair Allocation</h3>
          <p className="text-slate-400 leading-relaxed">
            Transparent on-chain allocation ensures everyone gets a fair shot. No backroom deals, just code.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 border-y border-white/5">
        <h2 className="text-3xl font-bold text-center mb-16">How Your Investment is Protected</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-900/50 to-transparent -translate-y-1/2 -z-10" />

          <div className="bg-slate-950 p-6 rounded-2xl border border-white/10 w-full md:w-80 text-center relative">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-4 border border-white/10 relative z-10">1</div>
            <h3 className="text-lg font-bold text-white mb-2">Commit</h3>
            <p className="text-slate-400 text-sm">You invest SUI. Funds move to a secure Escrow Vault, not the founder's wallet.</p>
          </div>

          <ArrowRight className="text-purple-500 w-8 h-8 md:rotate-0 rotate-90" />

          <div className="bg-slate-950 p-6 rounded-2xl border border-white/10 w-full md:w-80 text-center relative">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-4 border border-white/10 relative z-10">2</div>
            <h3 className="text-lg font-bold text-white mb-2">Verify</h3>
            <p className="text-slate-400 text-sm">Smart contract monitors the total raised against the Soft Cap deadline.</p>
          </div>

          <ArrowRight className="text-purple-500 w-8 h-8 md:rotate-0 rotate-90" />

          <div className="bg-slate-950 p-6 rounded-2xl border border-white/10 w-full md:w-80 text-center relative">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-4 border border-white/10 relative z-10">3</div>
            <h3 className="text-lg font-bold text-white mb-2">Execute</h3>
            <p className="text-slate-400 text-sm">Goal met? Equity distributes. Goal missed? Instant 100% refund available.</p>
          </div>
        </div>
      </section>

      {/* Featured Sales */}
      <section id="invest" className="space-y-8">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold border-l-4 border-purple-500 pl-4">Live Deals</h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
          <Link href="/create" className="text-sm text-purple-400 hover:text-purple-300 font-semibold">View All &rarr;</Link>
        </div>

        {/* Phase Filter */}
        <div className="flex flex-wrap gap-2">
          {['All', 'Idea', 'Prototype', 'MVP', 'Growth', 'Scaling'].map((phase) => (
            <button
              key={phase}
              onClick={() => setSelectedPhase(phase)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${selectedPhase === phase
                ? 'bg-purple-600 border-purple-500 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]'
                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
            >
              {phase}
            </button>
          ))}
        </div>

        <motion.div
          key={selectedPhase}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {/* Dynamic Campaigns */}
          {filteredCampaigns.map((campaign) => (
            <motion.div variants={item} key={campaign.id} className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 hover:border-purple-500/50 transition-all group hover:bg-slate-900/60 hover:-translate-y-1 duration-300 shadow-lg">
              <div className="h-56 w-full bg-slate-800 rounded-2xl mb-6 relative overflow-hidden group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-shadow">
                <Image
                  src={campaign.imageUrl || "/startup_tech.png"}
                  alt={campaign.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                  <div className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md border ${campaign.status === 'Active' ? 'bg-green-500/90 text-black border-transparent' : 'bg-black/50 text-white border-white/20'
                    }`}>
                    {campaign.status}
                  </div>
                  {campaign.phase && (
                    <div className="text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider backdrop-blur-md border bg-purple-500/80 text-white border-transparent">
                      {campaign.phase}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold group-hover:text-purple-400 transition-colors">{campaign.name}</h3>
                  <p className="text-sm text-purple-300">Equity Token: {campaign.ticker}</p>
                </div>
              </div>

              <p className="text-slate-400 mb-6 line-clamp-3 text-sm leading-relaxed">
                {campaign.description}
              </p>

              <div className="p-4 bg-slate-950/50 rounded-xl space-y-3 mb-6 border border-white/5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Min Allocation</span>
                  <span className="text-white font-mono">{campaign.minAllocation} SUI</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Target</span>
                  <span className="text-white font-mono">{campaign.target} SUI</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Progress</span>
                    <span>
                      {Math.round((parseFloat(campaign.raised.replace(/,/g, '')) / parseFloat(campaign.target.replace(/,/g, ''))) * 100) || 0}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-600 to-blue-500 transition-all duration-1000"
                      style={{ width: `${Math.min((parseFloat(campaign.raised.replace(/,/g, '')) / parseFloat(campaign.target.replace(/,/g, ''))) * 100, 100) || 0}%` }}
                    />
                  </div>
                </div>
              </div>

              <Link href={`/startup/${campaign.id}`} className="block w-full text-center py-4 bg-white/5 hover:bg-purple-600 hover:text-white rounded-xl transition-all border border-white/10 font-semibold group-hover:border-purple-500/50 flex items-center justify-center gap-2">
                View Opportunity <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}

        </motion.div>
      </section>
    </div>
  );
}
