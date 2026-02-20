import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Navigation() {
    return (
        <nav className="flex items-center justify-between py-6 border-b border-border-primary mb-12">
            <Link href="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 border border-amber-primary/50 bg-amber-dim rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.15)] group-hover:shadow-[0_0_25px_rgba(245,158,11,0.3)] transition-shadow">
                    <BookOpen className="w-5 h-5 text-amber-primary" />
                </div>
                <div>
                    <h1 className="text-xl font-black text-white tracking-tight">WardScribe</h1>
                    <div className="font-mono text-[9px] text-amber-primary tracking-widest uppercase mt-0.5">
                        Registry
                    </div>
                </div>
            </Link>

            <div className="hidden md:flex items-center gap-8 font-mono text-xs text-mid">
                <Link href="/agents" className="hover:text-white transition-colors">Agents</Link>
                <Link href="/skills" className="hover:text-white transition-colors">Skills</Link>
                <Link href="/pipelines" className="hover:text-white transition-colors">Pipelines</Link>
                <a href="https://wardnet.io" target="_blank" rel="noopener noreferrer" className="hover:text-amber-primary transition-colors border-l border-border-secondary pl-8 hidden lg:block">
                    WardNet Platform ↗
                </a>
            </div>

            <div className="flex items-center gap-4">
                <button className="hidden sm:block text-xs font-mono text-mid hover:text-white transition-colors">
                    Sign In
                </button>
                <button className="bg-amber-primary hover:bg-amber-primary/90 text-black font-bold text-xs px-4 py-2 rounded-md font-mono transition-colors shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                    Publish
                </button>
            </div>
        </nav>
    );
}
