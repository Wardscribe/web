import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
    return (
        <>
            <Navigation />

            <main className="flex-1 w-full max-w-[1200px] mx-auto flex flex-col items-center justify-center text-center animate-[rise_0.6s_ease_both] pb-32">
                <div className="w-20 h-20 mb-8 rounded-2xl bg-rose-dim border border-rose-primary/50 flex items-center justify-center shadow-[0_0_30px_rgba(244,63,94,0.15)]">
                    <AlertCircle className="w-10 h-10 text-rose-primary" />
                </div>

                <h1 className="text-8xl md:text-9xl font-black text-white mb-6 tracking-tighter">
                    404
                </h1>

                <div className="font-mono text-xs md:text-sm text-rose-primary tracking-[0.3em] uppercase mb-6">
                    System Core Fault · Registry Entry Not Found
                </div>

                <p className="font-mono text-mid max-w-md mx-auto mb-12 leading-relaxed text-sm">
                    The agent, skill, or pipeline you are attempting to pull does not exist in the current registry state. Verify the exact identifier and version.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/agents" className="bg-amber-primary hover:bg-amber-primary/90 text-black font-bold px-8 py-3.5 rounded-lg font-mono transition-colors shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                        Return to Registry
                    </Link>
                    <Link href="/" className="bg-surface border border-border-primary hover:bg-surface-2 text-white font-bold px-8 py-3.5 rounded-lg font-mono transition-colors">
                        Home Interface
                    </Link>
                </div>
            </main>

            <Footer />
        </>
    );
}
