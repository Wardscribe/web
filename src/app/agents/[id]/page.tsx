import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { TerminalBlock } from "@/components/TerminalBlock";
import { MOCK_AGENTS } from "@/lib/mock";
import { Copy, Terminal as TerminalIcon, ShieldCheck, Download, Code, Layers } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function AgentDetailPage({ params }: { params: { id: string } }) {
    const agent = MOCK_AGENTS.find(a => a.id === params.id);

    if (!agent) {
        notFound();
    }

    return (
        <>
            <Navigation />

            <main className="flex-1 w-full max-w-[1200px] mx-auto pb-24 animate-[rise_0.6s_ease_both]">
                {/* HEADER */}
                <header className="mb-12 md:mb-20">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className={`w-8 h-8 rounded-md bg-${agent.colorTheme}-dim border border-${agent.colorTheme}-primary flex items-center justify-center font-bold text-white`}>
                                    {agent.name.charAt(0).toUpperCase()}
                                </span>
                                <span className="font-mono text-[10px] text-dim uppercase tracking-widest">
                                    {agent.publisherType === "Official" ? "◆ Official" : agent.publisherType} Publisher
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
                                {agent.name}
                            </h1>
                            <div className="font-mono text-sm text-dim mb-6 flex flex-wrap gap-x-6 gap-y-2">
                                <span>v{agent.version}</span>
                                <span>Author: {agent.author}</span>
                                <span className="text-emerald-primary">{agent.downloads} downloads</span>
                            </div>
                            <p className="text-mid font-mono text-sm max-w-2xl leading-relaxed">
                                {agent.longDescription || agent.description}
                            </p>
                        </div>

                        <div className="flex flex-col gap-4 w-full md:w-auto shrink-0">
                            <button className="bg-amber-primary hover:bg-amber-primary/90 text-black font-bold px-6 py-3 rounded-lg font-mono transition-colors shadow-[0_0_20px_rgba(245,158,11,0.2)] w-full w-[240px]">
                                Deploy to WardNet
                            </button>
                            <button className="bg-surface border border-border-primary hover:bg-surface-2 text-white font-bold px-6 py-3 rounded-lg font-mono transition-colors w-full w-[240px]">
                                Fork & Customize
                            </button>
                        </div>
                    </div>
                </header>

                {/* INSTALL COMMAND */}
                <div className="mb-16">
                    <h3 className="font-mono text-[10px] text-dim uppercase tracking-widest mb-3">Install via CLI</h3>
                    <TerminalBlock command={`ward pull ${agent.id}@${agent.version}`} />
                </div>

                {/* CONTENT TABS */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">

                    <div className="space-y-16">
                        {/* OVERVIEW SECTION */}
                        <section>
                            <div className="flex items-center gap-3 mb-6 border-b border-border-primary pb-4">
                                <ShieldCheck className="w-5 h-5 text-emerald-primary" />
                                <h2 className="text-xl font-bold text-white">Confidence Tensor</h2>
                                <span className="ml-auto font-mono text-xs text-dim bg-surface px-2 py-1 rounded">
                                    n={agent.confidence.sampleSize.toLocaleString()}
                                </span>
                            </div>

                            <div className="bg-surface border border-border-primary p-6 md:p-8 rounded-xl">
                                <div className="flex items-baseline justify-between mb-8">
                                    <div className="font-mono text-[10px] text-dim tracking-widest uppercase">Global Score</div>
                                    <div className="font-mono text-4xl font-black text-emerald-primary">
                                        {agent.confidence.global.toFixed(2)}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {Object.entries(agent.confidence.dimensions).map(([key, value]) => {
                                        const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                                        const percentage = value * 100;
                                        const isHigh = value >= 0.9;
                                        const isMed = value >= 0.8 && value < 0.9;

                                        let bgString = "bg-gradient-to-r from-emerald-primary to-emerald-400";
                                        if (isMed) bgString = "bg-gradient-to-r from-sky-primary to-sky-400";
                                        if (!isHigh && !isMed) bgString = "bg-gradient-to-r from-amber-primary to-amber-400";

                                        return (
                                            <div key={key} className="flex items-center gap-4">
                                                <div className="font-mono text-[10px] text-mid w-40 shrink-0 capitalize truncate">
                                                    {label}
                                                </div>
                                                <div className="flex-1 h-1.5 bg-border-primary rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${bgString}`}
                                                        style={{ width: `${percentage}%` }}
                                                    />
                                                </div>
                                                <div className="font-mono text-[10px] text-white w-8 text-right font-bold">
                                                    {value.toFixed(2)}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>

                        {/* COMPOSABILITY / SKILLS */}
                        <section>
                            <div className="flex items-center gap-3 mb-6 border-b border-border-primary pb-4">
                                <Layers className="w-5 h-5 text-amber-primary" />
                                <h2 className="text-xl font-bold text-white">Required Skills</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {["web-search@^2.0", "summarizer@^1.3", "citation-formatter@^1.0"].map(skill => (
                                    <div key={skill} className="bg-[#040608] border border-border-primary p-4 rounded-lg flex items-center gap-4">
                                        <Code className="w-4 h-4 text-teal-primary" />
                                        <code className="font-mono text-xs text-mid">{skill}</code>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT SIDEBAR */}
                    <aside className="space-y-8">
                        <div className="bg-surface border border-border-primary rounded-xl p-6">
                            <h3 className="font-mono text-[10px] text-dim uppercase tracking-widest mb-4">LLM Compatibility</h3>
                            <div className="space-y-3">
                                {agent.confidence.llms.map(llm => (
                                    <div key={llm.name} className="flex items-center justify-between p-3 bg-surface-2 border border-border-primary rounded-lg">
                                        <div>
                                            <div className="font-mono text-[11px] font-bold text-white">{llm.name}</div>
                                            <div className="font-mono text-[9px] text-dim mt-0.5">
                                                {llm.status === "Optimal" && <span className="text-emerald-primary">✓ Optimal</span>}
                                                {llm.status === "Tested" && <span>✓ Tested</span>}
                                            </div>
                                        </div>
                                        <div className="font-mono text-sm font-bold text-emerald-primary">
                                            {llm.score.toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-surface border border-border-primary rounded-xl p-6">
                            <h3 className="font-mono text-[10px] text-dim uppercase tracking-widest mb-4">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {agent.tags.map(tag => (
                                    <Link href={`/agents?tag=${tag}`} key={tag} className="font-mono text-[10px] px-2.5 py-1 rounded bg-[#040608] border border-border-primary text-mid hover:text-white transition-colors">
                                        {tag}
                                    </Link>
                                ))}
                            </div>
                        </div>

                    </aside>

                </div>
            </main>

            <Footer />
        </>
    );
}
