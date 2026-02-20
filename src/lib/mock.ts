export interface ConfidenceTensor {
    global: number;
    sampleSize: number;
    updatedAt: string;
    dimensions: {
        factualAccuracy: number;
        outputFormatting: number;
        reasoningQuality: number;
        contextRetention: number;
        instructionFollowing: number;
        taskCompletionRate: number;
        toolUseReliability: number;
        uncertaintyCalibration: number;
    };
    llms: {
        name: string;
        score: number;
        status: "Optimal" | "Tested";
    }[];
}

export interface Agent {
    id: string;
    name: string;
    version: string;
    author: string;
    publisherType: "Official" | "Verified" | "Community";
    description: string;
    longDescription?: string;
    tags: string[];
    downloads: string; // e.g., "48.2k"
    confidence: ConfidenceTensor;
    colorTheme: "amber" | "teal" | "violet" | "rose" | "sky" | "emerald" | "orange";
}

export const MOCK_AGENTS: Agent[] = [
    {
        id: "research-agent",
        name: "research-agent",
        version: "2.4.1",
        author: "wardnet-official",
        publisherType: "Official",
        description: "Deep research, synthesis and citation across multiple sources.",
        longDescription: "Autonomous research agent that searches multiple sources, synthesizes findings, and produces cited, structured reports. It verifies information and structures outputs clearly.",
        tags: ["research", "web-search", "synthesis", "citation"],
        downloads: "48.2k pulls",
        colorTheme: "amber",
        confidence: {
            global: 0.91,
            sampleSize: 12847,
            updatedAt: "2026-01-28",
            dimensions: {
                factualAccuracy: 0.94,
                outputFormatting: 0.95,
                reasoningQuality: 0.93,
                contextRetention: 0.92,
                instructionFollowing: 0.91,
                taskCompletionRate: 0.89,
                toolUseReliability: 0.88,
                uncertaintyCalibration: 0.87,
            },
            llms: [
                { name: "Claude", score: 0.94, status: "Optimal" },
                { name: "GPT-4o", score: 0.91, status: "Tested" },
                { name: "Kimi", score: 0.87, status: "Tested" },
                { name: "Mistral", score: 0.83, status: "Tested" },
            ],
        },
    },
    {
        id: "code-review-agent",
        name: "code-review-agent",
        version: "1.8.0",
        author: "wardnet-official",
        publisherType: "Official",
        description: "Static analysis, style checking, PR comment writer.",
        tags: ["code-review", "analysis", "git"],
        downloads: "31.7k pulls",
        colorTheme: "violet",
        confidence: {
            global: 0.91,
            sampleSize: 8402,
            updatedAt: "2026-01-15",
            dimensions: {
                factualAccuracy: 0.95,
                outputFormatting: 0.91,
                reasoningQuality: 0.90,
                contextRetention: 0.88,
                instructionFollowing: 0.92,
                taskCompletionRate: 0.94,
                toolUseReliability: 0.86,
                uncertaintyCalibration: 0.89,
            },
            llms: [
                { name: "Claude", score: 0.93, status: "Optimal" },
                { name: "GPT-4o", score: 0.91, status: "Tested" },
            ],
        },
    },
    {
        id: "data-analyst-agent",
        name: "data-analyst-agent",
        version: "3.1.0",
        author: "wardnet-official",
        publisherType: "Official",
        description: "SQL, statistical analysis, chart generation, insights.",
        tags: ["data", "sql", "analysis"],
        downloads: "27.1k pulls",
        colorTheme: "teal",
        confidence: {
            global: 0.89,
            sampleSize: 6200,
            updatedAt: "2026-02-01",
            dimensions: {
                factualAccuracy: 0.92,
                outputFormatting: 0.88,
                reasoningQuality: 0.89,
                contextRetention: 0.85,
                instructionFollowing: 0.90,
                taskCompletionRate: 0.87,
                toolUseReliability: 0.94,
                uncertaintyCalibration: 0.88,
            },
            llms: [
                { name: "GPT-4o", score: 0.92, status: "Optimal" },
                { name: "Claude", score: 0.89, status: "Tested" },
            ],
        },
    },
    {
        id: "content-writer-agent",
        name: "content-writer-agent",
        version: "2.0.0",
        author: "community-dev",
        publisherType: "Community",
        description: "Drafts high-quality technical and marketing content.",
        tags: ["writing", "marketing", "content"],
        downloads: "12.4k pulls",
        colorTheme: "sky",
        confidence: {
            global: 0.85,
            sampleSize: 3400,
            updatedAt: "2026-01-10",
            dimensions: {
                factualAccuracy: 0.82,
                outputFormatting: 0.94,
                reasoningQuality: 0.85,
                contextRetention: 0.88,
                instructionFollowing: 0.87,
                taskCompletionRate: 0.91,
                toolUseReliability: 0.70,
                uncertaintyCalibration: 0.80,
            },
            llms: [
                { name: "Claude", score: 0.88, status: "Optimal" },
                { name: "GPT-4o", score: 0.85, status: "Tested" },
            ],
        },
    },
    {
        id: "devops-agent",
        name: "devops-agent",
        version: "2.3.0",
        author: "wardnet-official",
        publisherType: "Verified",
        description: "Infrastructure as code generation and deployment checking.",
        tags: ["devops", "iac", "terraform", "docker"],
        downloads: "19.8k pulls",
        colorTheme: "orange",
        confidence: {
            global: 0.88,
            sampleSize: 5120,
            updatedAt: "2026-02-12",
            dimensions: {
                factualAccuracy: 0.94,
                outputFormatting: 0.90,
                reasoningQuality: 0.88,
                contextRetention: 0.85,
                instructionFollowing: 0.92,
                taskCompletionRate: 0.86,
                toolUseReliability: 0.93,
                uncertaintyCalibration: 0.85,
            },
            llms: [
                { name: "Claude", score: 0.90, status: "Optimal" },
                { name: "GPT-4o", score: 0.89, status: "Tested" },
            ],
        },
    }
];
