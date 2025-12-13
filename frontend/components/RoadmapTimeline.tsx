import { Milestone } from "../context/CampaignContext";
import { CheckCircle2, Circle, Clock, AlertCircle } from "lucide-react";

interface RoadmapTimelineProps {
    milestones: Milestone[];
    onSelectMilestone: (id: string) => void;
    activeMilestoneId: string | null;
}

export default function RoadmapTimeline({ milestones, onSelectMilestone, activeMilestoneId }: RoadmapTimelineProps) {
    return (
        <div className="space-y-6 relative ml-4 border-l-2 border-white/10 pl-6 py-2">
            {milestones.map((milestone, idx) => {
                const isActive = activeMilestoneId === milestone.id;
                let StatusIcon = Circle;
                let colorClass = "text-slate-500";
                let bgClass = "bg-slate-900";

                switch (milestone.status) {
                    case 'Completed':
                        StatusIcon = CheckCircle2;
                        colorClass = "text-green-400";
                        bgClass = "bg-green-500/10";
                        break;
                    case 'Failed':
                        StatusIcon = AlertCircle;
                        colorClass = "text-red-400";
                        bgClass = "bg-red-500/10";
                        break;
                    case 'Under Review':
                        StatusIcon = Clock;
                        colorClass = "text-yellow-400";
                        bgClass = "bg-yellow-500/10";
                        break;
                    case 'In Progress':
                        StatusIcon = Clock;
                        colorClass = "text-blue-400";
                        bgClass = "bg-blue-500/10";
                        break;
                    default:
                        StatusIcon = Circle;
                        colorClass = "text-slate-600";
                        bgClass = "bg-slate-800/50";
                }

                return (
                    <div
                        key={milestone.id}
                        className={`relative group cursor-pointer transition-all duration-300 ${isActive ? 'scale-105' : 'hover:scale-102'}`}
                        onClick={() => onSelectMilestone(milestone.id)}
                    >
                        <div className={`absolute -left-[33px] top-1 rounded-full p-1 bg-slate-900 border-4 border-slate-900 z-10 ${isActive ? 'ring-2 ring-purple-500' : ''}`}>
                            <StatusIcon className={`w-5 h-5 ${colorClass}`} />
                        </div>

                        <div className={`p-4 rounded-xl border transition-all ${isActive
                            ? 'bg-slate-800 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                            : 'bg-slate-900/50 border-white/5 hover:bg-slate-800/80 hover:border-white/10'
                            }`}>
                            <div className="flex justify-between items-start mb-1">
                                <h4 className={`font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                                    {milestone.title}
                                </h4>
                                <span className={`text-xs px-2 py-0.5 rounded-full border ${colorClass} ${bgClass} border-current opacity-80`}>
                                    {milestone.status}
                                </span>
                            </div>
                            <p className="text-sm text-slate-400 line-clamp-2">
                                {milestone.description}
                            </p>
                            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 font-mono">
                                <span>{new Date(milestone.date).toLocaleDateString()}</span>
                                <span>•</span>
                                <span>Unlock {milestone.fundsToReleasePercent}% Funds</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
