import { useEffect, useState, useRef } from 'react';
import { ShieldCheck, ShieldAlert, Terminal } from 'lucide-react';

interface SentinelTerminalProps {
    logs: string[];
    status: 'idle' | 'running' | 'completed' | 'failed';
    score: number | null;
}

export default function SentinelTerminal({ logs, status, score }: SentinelTerminalProps) {
    const [displayedLogs, setDisplayedLogs] = useState<string[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Effect to "stream" logs one by one if they are loaded all at once
    useEffect(() => {
        if (status === 'completed' && logs.length > 0) {
            setDisplayedLogs([]);
            let i = 0;
            const interval = setInterval(() => {
                setDisplayedLogs(prev => [...prev, logs[i]]);
                i++;
                if (i >= logs.length) clearInterval(interval);
            }, 300); // 300ms per line typing effect
            return () => clearInterval(interval);
        } else if (status === 'running') {
            setDisplayedLogs(['INITIALIZING UPLINK...', 'AWAITING RESPONSE...']);
        }
    }, [status, logs]);

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [displayedLogs]);

    return (
        <div className="rounded-xl overflow-hidden border border-green-500/30 bg-black font-mono text-sm relative shadow-[0_0_20px_rgba(34,197,94,0.1)]">
            {/* Header */}
            <div className="bg-slate-900/80 border-b border-green-500/20 p-2 flex justify-between items-center px-4">
                <div className="flex items-center gap-2 text-green-400">
                    <Terminal className="w-4 h-4" />
                    <span className="text-xs font-bold tracking-widest">SENTINEL_AI_CORE</span>
                </div>
                <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
            </div>

            {/* Terminal Body */}
            <div
                ref={scrollRef}
                className="p-4 h-64 overflow-y-auto space-y-2 text-green-500/80 custom-scrollbar"
                style={{ fontFamily: '"Courier New", Courier, monospace' }}
            >
                {status === 'idle' && (
                    <div className="h-full flex flex-col items-center justify-center opacity-50">
                        <ShieldCheck className="w-12 h-12 mb-2" />
                        <p>SYSTEM READY // WAITING FOR INPUT</p>
                    </div>
                )}

                {displayedLogs.map((log, i) => (
                    <div key={i} className="animate-fade-in">
                        <span className="opacity-50 mr-2">{`>`}</span>
                        {log}
                    </div>
                ))}

                {status === 'running' && (
                    <div className="animate-pulse">_</div>
                )}
            </div>

            {/* Score Overlay */}
            {status === 'completed' && score !== null && displayedLogs.length === logs.length && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center animate-in fade-in zoom-in duration-500">
                    <div className="text-center">
                        <div className="text-xs text-green-400 tracking-widest mb-2">TRUST SCORE CALCULATED</div>
                        <div className={`text-6xl font-bold mb-2 ${score > 80 ? 'text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]' : 'text-yellow-400'}`}>
                            {score}/100
                        </div>
                        <div className="text-slate-400 text-xs">Based on {logs.length} verification checks</div>
                    </div>
                </div>
            )}
        </div>
    );
}
