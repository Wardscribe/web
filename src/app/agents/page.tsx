"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AgentCard } from "@/components/AgentCard";
import { MOCK_AGENTS } from "@/lib/mock";
import { Search, Filter } from "lucide-react";

export default function AgentsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", "Official", "Verified", "Community"];
    const llms = ["Claude", "GPT-4o", "Mistral", "Kimi", "Gemini"];

    const filteredAgents = MOCK_AGENTS.filter(agent => {
        const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            agent.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === "All" || agent.publisherType === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <Navigation />

            <main className="flex-1 w-full max-w-[1200px] mx-auto pb-12 animate-[rise_0.6s_ease_both]">
                <header className="mb-12">
                    <h1 className="text-3xl md:text-5xl font-black text-white mb-4">Registry Browser</h1>
                    <p className="font-mono text-sm text-mid">Explore pre-configured agents ready to pull into your projects.</p>
                </header>

                {/* SEARCH & FILTERS */}
                <div className="flex flex-col md:flex-row gap-6 mb-12">
                    {/* Main Content Area */}
                    <div className="flex-1 flex flex-col gap-6">

                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-dim group-focus-within:text-amber-primary transition-colors" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search agents, skills, or tags..."
                                className="w-full bg-surface border border-border-primary rounded-lg py-4 pl-12 pr-4 text-white font-mono text-sm placeholder:text-dim focus:outline-none focus:border-amber-primary focus:ring-1 focus:ring-amber-primary transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="flex gap-2 flex-wrap items-center">
                            <div className="font-mono text-[10px] text-dim uppercase tracking-widest mr-2">Category:</div>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`font-mono text-[10px] px-3 py-1.5 rounded border transition-colors ${activeCategory === cat
                                            ? "bg-amber-dim border-amber-primary text-amber-primary"
                                            : "bg-surface border-border-primary text-mid hover:text-white"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="flex gap-2 flex-wrap items-center">
                            <div className="font-mono text-[10px] text-dim uppercase tracking-widest mr-2">LLM Compat:</div>
                            {llms.map(llm => (
                                <button
                                    key={llm}
                                    className="font-mono text-[10px] bg-surface border border-border-primary text-mid hover:text-white px-3 py-1.5 rounded transition-colors"
                                >
                                    {llm}
                                </button>
                            ))}
                        </div>

                    </div>

                    {/* Sidebar / Facets placeholder */}
                    <div className="w-full md:w-64 shrink-0 bg-[#040608] border border-border-primary rounded-lg p-5">
                        <h3 className="font-mono text-[11px] text-white tracking-widest uppercase mb-4 flex items-center gap-2">
                            <Filter className="w-3.5 h-3.5" /> Filters
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <h4 className="font-mono text-[10px] text-dim uppercase mb-3">Minimum Confidence</h4>
                                <input type="range" min="0" max="100" defaultValue="80" className="w-full h-1 bg-border-primary rounded-lg appearance-none cursor-pointer" />
                                <div className="flex justify-between font-mono text-[9px] text-mid mt-2">
                                    <span>0.0</span>
                                    <span className="text-emerald-primary">&ge; 0.80</span>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-mono text-[10px] text-dim uppercase mb-3">Tags</h4>
                                <div className="flex flex-wrap gap-2">
                                    {["research", "code-review", "data", "marketing", "devops", "sql"].map(tag => (
                                        <span key={tag} className="font-mono text-[9px] px-2 py-1 rounded bg-surface-2 border border-border-primary text-mid hover:text-white hover:border-border-secondary cursor-pointer transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* AGENTS GRID */}
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-mono text-xs text-dim uppercase tracking-widest">
                            Showing {filteredAgents.length} Agents
                        </h2>
                    </div>

                    {filteredAgents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredAgents.map((agent, i) => (
                                <div key={agent.id} className={`animate-[rise_0.6s_${0.1 * (i + 1)}s_ease_both]`}>
                                    <AgentCard agent={agent} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center border border-dashed border-border-primary rounded-xl bg-surface">
                            <div className="font-mono text-dim mb-2">No agents found matching your criteria.</div>
                            <button
                                onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                                className="text-amber-primary font-mono text-xs hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>

            </main>

            <Footer />
        </>
    );
}
