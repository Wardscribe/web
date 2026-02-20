"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Agent } from "@/lib/mock";
import { cn } from "@/lib/utils";

const themeStyles = {
    amber: "border-t-amber-primary group-hover:shadow-[0_8px_32px_rgba(245,158,11,0.1)] group-hover:border-amber-primary",
    teal: "border-t-teal-primary group-hover:shadow-[0_8px_32px_rgba(20,184,166,0.1)] group-hover:border-teal-primary",
    violet: "border-t-violet-primary group-hover:shadow-[0_8px_32px_rgba(124,58,237,0.1)] group-hover:border-violet-primary",
    rose: "border-t-rose-primary group-hover:shadow-[0_8px_32px_rgba(244,63,94,0.08)] group-hover:border-rose-primary",
    sky: "border-t-sky-primary group-hover:shadow-[0_8px_32px_rgba(14,165,233,0.1)] group-hover:border-sky-primary",
    emerald: "border-t-emerald-primary group-hover:shadow-[0_8px_32px_rgba(16,185,129,0.1)] group-hover:border-emerald-primary",
    orange: "border-t-orange-primary group-hover:shadow-[0_8px_32px_rgba(234,88,12,0.08)] group-hover:border-orange-primary",
};

interface AgentCardProps {
    agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
    return (
        <Link href={`/agents/${agent.id}`}>
            <motion.div
                whileHover={{ y: -4 }}
                className={cn(
                    "group relative bg-surface border border-border-primary rounded-xl p-5 transition-all duration-300 overflow-hidden",
                    "border-t-2", // Base
                    themeStyles[agent.colorTheme]
                )}
            >
                {/* Hover Glow background */}
                <div
                    className={cn(
                        "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none rounded-xl",
                        `bg-${agent.colorTheme}-dim`
                    )}
                />

                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="text-sm font-bold text-white mb-1 group-hover:text-white/90 transition-colors">
                                {agent.name}
                                <span className="text-[10px] text-dim ml-2 font-mono bg-surface-2 px-1.5 py-0.5 rounded border border-border-primary">
                                    v{agent.version}
                                </span>
                            </h3>
                        </div>
                        <div className="text-right">
                            <div className="font-mono text-base font-bold text-emerald-primary leading-none">
                                {agent.confidence.global.toFixed(2)}
                            </div>
                            <div className="text-[8px] font-mono text-dim uppercase tracking-wider mt-1">
                                Confidence
                            </div>
                        </div>
                    </div>

                    <p className="font-mono text-[10.5px] text-mid leading-relaxed mb-4 line-clamp-2">
                        {agent.description}
                    </p>

                    <div className="flex justify-between items-end mt-auto pt-2 border-t border-border-secondary">
                        <div className="flex gap-1.5 flex-wrap">
                            {agent.tags.slice(0, 3).map((tag) => (
                                <span
                                    key={tag}
                                    className="font-mono text-[9px] px-2 py-[2px] rounded bg-surface-2 border border-border-primary text-dim"
                                >
                                    {tag}
                                </span>
                            ))}
                            {agent.tags.length > 3 && (
                                <span className="font-mono text-[9px] px-2 py-[2px] rounded bg-surface-2 border border-border-primary text-dim">
                                    +{agent.tags.length - 3}
                                </span>
                            )}
                        </div>

                        <div className="text-[9px] font-mono text-dim shrink-0">
                            {agent.downloads}
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
