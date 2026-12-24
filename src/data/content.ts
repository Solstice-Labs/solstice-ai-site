import extracted from "./extracted.json";
import type {
  BenchRow,
  CatalogModel,
  Checkpoint,
  FamilyRow,
  LeaderboardModel,
  LogEntry,
  Tier,
  TraceRow,
} from "./types";

export const HF = "https://huggingface.co/Solstice-AI";
export const HF_ALT = "https://huggingface.co/SolsticeAI";
export const HFD = "https://huggingface.co/datasets/Solstice-AI";
export const GITHUB = "https://github.com/Solstice-Labs";
export const SITE = "https://solsticeai.ml";
export const X_URL = "https://x.com/TheSolsticeAI";
export const DISCORD = "https://discord.gg/rhE9zdKyE4";

/** Drop in the verified museum photograph path when it arrives. Leave empty until then. */
export const HELIOS_VEIL_SRC = "";

export const TIERS = extracted.TIERS as Tier[];
export const MODELS = extracted.MODELS as CatalogModel[];
export const BENCH = extracted.BENCH as BenchRow[];
export const FAMS = extracted.FAMS as FamilyRow[];
export const CKPT = extracted.CKPT as Checkpoint[];
export const LOGS = extracted.LOGS as LogEntry[];
export const TRACES = extracted.TRACES as TraceRow[];
export const SEEDED_LEADERBOARD = extracted.SEEDED_LEADERBOARD as LeaderboardModel[];

export const FLAGSHIPS = [
  {
    href: HF + "/Qwen3.8-27B-TURBO-Fable-Cold-Fusion-735-882-Heretic-Uncensored-NM-DAU-NVFP4",
    needle: "Qwen3.8-27B-TURBO-Fable-Cold-Fusion-735-882-Heretic-Uncensored-NM-DAU-NVFP4",
    kicker: "Most downloaded",
    family: "Qwen, 26.9B, Blackwell native",
    title: "Qwen3.8-27B-TURBO Cold Fusion 735–882",
    body: "Native Blackwell NVFP4 with restored multi-token-prediction heads, NEO-DAU calibration and YaRN-stretched context. Server-grade throughput on vLLM and SGLang.",
    format: "NVFP4",
    downloads: 115301,
    likes: 9,
  },
  {
    href: HF + "/DeepSeek-V4.1-Flash-UNCENSORED-Protium-GGUF",
    needle: "DeepSeek-V4.1-Flash-UNCENSORED-Protium-GGUF",
    kicker: "Largest open release",
    family: "DeepSeek, 552B MoE, 384 experts",
    title: "DeepSeek-V4.1-Flash Uncensored Protium",
    body: "A 552B MoE with vision and a 1M context horizon, abliterated at the weight level by DealignAI and packaged with Protium-1.0 objective-gating. Sharded GGUF for high-VRAM workstations and multi-GPU clusters.",
    format: "Sharded GGUF",
    downloads: 49279,
    likes: 12,
  },
  {
    href: HF + "/Qwen3.8-27B-TURBO-Fable-Cold-Fusion-735-882-Heretic-Uncensored-NM-DAU-mlx-oQ8e-1M",
    needle: "Qwen3.8-27B-TURBO-Fable-Cold-Fusion-735-882-Heretic-Uncensored-NM-DAU-mlx-oQ8e-1M",
    kicker: "Most liked",
    family: "Qwen, 27.8B, Apple Silicon",
    title: "Qwen3.8-27B-TURBO Cold Fusion oQ8e 1M",
    body: "Eight-bit effective mixed precision on Metal with a native million-token context window. Near-reference fidelity on Mac unified memory.",
    format: "MLX oQ8e",
    downloads: 21057,
    likes: 29,
  },
] as const;

export const ROADMAP = [
  {
    when: "August 2026",
    state: "Released",
    title: "Solace 1.0 Omni corpus",
    body: "12,586,893 unique conversations, 60 audited sources, exact-deduplicated and published on the Hub.",
  },
  {
    when: "Q4 2026",
    state: "In progress",
    title: "Solace-Sub8B checkpoints",
    body: "Calibrated 3.8B and 7B reasoning students in FP8 and AWQ, with vLLM, llama.cpp and MLX support.",
  },
  {
    when: "Q1 2027",
    state: "Planned",
    title: "Equinox distillation harness",
    body: "Streaming multi-teacher consensus traces into online fine-tuning with continuous assertion feedback.",
  },
  {
    when: "Q2 2027",
    state: "Planned",
    title: "Formal verification sandbox",
    body: "Lean 4 and Isabelle proof checkers for step-by-step mathematical validation of synthetic traces.",
  },
] as const;

export const NAV = [
  { to: "/models", label: "Models" },
  { to: "/protium", label: "Protium" },
  { to: "/data", label: "Data" },
  { to: "/anvil", label: "Anvil" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/research", label: "Research" },
  { to: "/systems", label: "Systems" },
  { to: "/foundry", label: "Foundry" },
  { to: "/log", label: "Log" },
] as const;
