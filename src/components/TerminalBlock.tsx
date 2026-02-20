"use client";

import { useState } from "react";
import { Copy, Terminal as TerminalIcon, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface TerminalBlockProps {
    command: string;
}

export function TerminalBlock({ command }: TerminalBlockProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(command);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-[#040608] border border-border-primary rounded-md p-3 flex items-start gap-3 w-full max-w-lg overflow-hidden group">
            <TerminalIcon className="w-4 h-4 text-dim mt-0.5 shrink-0" />
            <div className="flex-1 font-mono text-[11px] md:text-xs text-emerald-primary whitespace-pre-wrap leading-relaxed">
                <span className="text-dim">$</span> {command}
            </div>
            <button
                onClick={handleCopy}
                className={cn(
                    "shrink-0 p-1.5 rounded transition-colors",
                    copied
                        ? "bg-emerald-dim text-emerald-primary"
                        : "hover:bg-surface-2 text-dim hover:text-text-primary"
                )}
                aria-label="Copy command"
            >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
        </div>
    );
}
