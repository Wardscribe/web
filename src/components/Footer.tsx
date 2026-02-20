import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
    return (
        <footer className="mt-24 border-t border-border-primary pt-12 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 border border-amber-primary/30 bg-amber-dim rounded-md flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-amber-primary" />
                </div>
                <div>
                    <div className="text-sm font-bold text-white">WardScribe.io</div>
                    <div className="font-mono text-[9px] text-dim tracking-widest uppercase">
                        System Design v2.0
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap gap-6 font-mono text-[10px] text-mid">
                <Link href="#" className="hover:text-amber-primary transition-colors">Documentation</Link>
                <Link href="#" className="hover:text-amber-primary transition-colors">Registry API</Link>
                <Link href="#" className="hover:text-amber-primary transition-colors">WardPack Spec</Link>
                <Link href="#" className="hover:text-amber-primary transition-colors">Trust Tiers</Link>
            </div>

            <div className="font-mono text-[10px] text-dim">
                Companion to <a href="https://wardnet.io" className="text-sky-primary hover:text-sky-primary/80 transition-colors">wardnet.io</a>
            </div>
        </footer>
    );
}
