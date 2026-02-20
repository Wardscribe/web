import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { TerminalBlock } from "@/components/TerminalBlock";
import { AgentCard } from "@/components/AgentCard";
import { MOCK_AGENTS } from "@/lib/mock";
import { BookOpen } from "lucide-react";

export default function Home() {
  const featuredAgents = MOCK_AGENTS.slice(0, 3);

  return (
    <>
      <Navigation />

      <main className="flex-1 flex flex-col gap-24 md:gap-32 w-full max-w-[1200px] mx-auto pb-12">
        {/* HERO SECTION */}
        <section className="flex flex-col items-center justify-center text-center mt-12 md:mt-24 animate-[rise_0.7s_ease_both]">
          <div className="font-mono text-[10px] md:text-xs text-amber-primary tracking-[0.2em] uppercase border border-amber-primary/30 py-1.5 px-4 rounded mb-8 bg-amber-dim inline-block">
            Open Registry · WardPack Format v1
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white tracking-[-0.02em] leading-[1.1] mb-6 max-w-4xl mx-auto">
            The Universal Registry for <br className="hidden md:block" />
            <span className="text-amber-primary">Intelligent Agents</span>
          </h2>

          <p className="font-mono text-sm md:text-base text-mid max-w-2xl mx-auto mb-10 leading-relaxed">
            Write once. Deploy everywhere. Never lose what you've learned.
            Pull pre-configured agents, skills, and pipelines. Deploy them across any LLM provider.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 w-full max-w-3xl">
            <button className="bg-amber-primary hover:bg-amber-primary/90 text-black font-bold px-8 py-3.5 rounded-lg font-mono transition-colors shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] w-full md:w-auto">
              Browse Agents
            </button>
            <div className="w-full md:w-auto flex-1 max-w-sm">
              <TerminalBlock command="ward pull research-agent@latest" />
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 flex-wrap mt-4">
            {["Claude", "GPT-4o", "Kimi", "Gemini", "Mistral"].map(llm => (
              <span key={llm} className="font-mono text-[10px] text-mid border border-border-primary bg-surface py-1.5 px-3 rounded-md">
                {llm}
              </span>
            ))}
          </div>
        </section>

        {/* FEATURED AGENTS */}
        <section className="animate-[rise_0.7s_0.2s_ease_both]">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-[10px] font-mono tracking-[0.2em] uppercase text-dim">
              ◆ Official Agents · wardscribe.io/agents
            </h3>
            <div className="h-px bg-gradient-to-r from-border-secondary to-transparent flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredAgents.map(agent => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </section>

        {/* LIFECYCLE / MODES section */}
        <section className="animate-[rise_0.7s_0.4s_ease_both]">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-[10px] font-mono tracking-[0.2em] uppercase text-dim">
              Section 04 — Usage Modes
            </h3>
            <div className="h-px bg-gradient-to-r from-border-secondary to-transparent flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">

            {/* Mode 1 */}
            <div className="relative bg-surface border border-border-primary rounded-xl overflow-hidden group hover:-translate-y-1 transition-transform">
              <div className="absolute top-4 right-5 font-mono text-5xl font-bold opacity-5 text-white leading-none">1</div>
              <div className="border-t-2 border-amber-primary" />
              <div className="p-6 relative z-10">
                <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-amber-primary mb-2">Mode 01</div>
                <h4 className="text-lg font-extrabold text-white mb-1.5">Pull & Deploy</h4>
                <div className="font-mono text-[9px] text-dim mb-4">Analogous to: docker run</div>
                <p className="font-mono text-[10.5px] text-mid leading-relaxed mb-6">
                  Find in registry → select LLM + project → live in &lt;10s. Runtime verifies signature, resolves dependencies, compiles LLM profile, loads confidence baseline.
                </p>
                <div className="bg-[#040608] border border-border-primary rounded-md p-3 font-mono text-[10px] text-emerald-primary whitespace-pre-wrap leading-relaxed">
                  <span className="text-dim">$</span> ward deploy research-agent@2.4.1 \{"\n"}
                  {"  "}--project=my-project \{"\n"}
                  {"  "}--llm=claude
                </div>
              </div>
            </div>

            {/* Mode 2 */}
            <div className="relative bg-surface border border-border-primary rounded-xl overflow-hidden group hover:-translate-y-1 transition-transform">
              <div className="absolute top-4 right-5 font-mono text-5xl font-bold opacity-5 text-white leading-none">2</div>
              <div className="border-t-2 border-teal-primary" />
              <div className="p-6 relative z-10">
                <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-teal-primary mb-2">Mode 02</div>
                <h4 className="text-lg font-extrabold text-white mb-1.5">Fork & Customize</h4>
                <div className="font-mono text-[9px] text-dim mb-4">Analogous to: FROM base-image</div>
                <p className="font-mono text-[10.5px] text-mid leading-relaxed mb-6">
                  Pull any agent as a template. Modify persona, swap skills, tune LLM profiles. Save as your own agent. Lineage recorded. Inherits parent confidence tensor as baseline.
                </p>
                <div className="bg-[#040608] border border-border-primary rounded-md p-3 font-mono text-[10px] text-emerald-primary whitespace-pre-wrap leading-relaxed">
                  <span className="text-dim">$</span> ward fork research-agent@2.4.1 \{"\n"}
                  {"  "}--name=my-researcher{"\n"}
                  <span className="text-dim"># edit persona.yaml, add skills</span>{"\n"}
                  <span className="text-dim">$</span> ward publish ./my-researcher
                </div>
              </div>
            </div>

            {/* Mode 3 */}
            <div className="relative bg-surface border border-border-primary rounded-xl overflow-hidden group hover:-translate-y-1 transition-transform">
              <div className="absolute top-4 right-5 font-mono text-5xl font-bold opacity-5 text-white leading-none">3</div>
              <div className="border-t-2 border-violet-primary" />
              <div className="p-6 relative z-10">
                <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-violet-primary mb-2">Mode 03</div>
                <h4 className="text-lg font-extrabold text-white mb-1.5">Compose Pipelines</h4>
                <div className="font-mono text-[9px] text-dim mb-4">Analogous to: docker compose</div>
                <p className="font-mono text-[10.5px] text-mid leading-relaxed mb-6">
                  Select multiple agents, define collaboration: sequential, parallel, branching, human checkpoints. The pipeline is itself a publishable registry object.
                </p>
                <div className="bg-[#040608] border border-border-primary rounded-md p-3 font-mono text-[10px] text-emerald-primary whitespace-pre-wrap leading-relaxed">
                  <span className="text-dim">$</span> ward compose ./pipeline.yaml \{"\n"}
                  {"  "}--project=my-project{"\n"}
                  <span className="text-dim">$</span> ward pipeline run \{"\n"}
                  {"  "}content-production
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
