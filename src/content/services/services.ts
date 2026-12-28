import type { LucideIcon } from "lucide-react";
import { Bot, Braces, Fingerprint, Workflow } from "lucide-react";

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  capabilities: string[];
  outcomes: string[];
  process: string[];
};

export const services: Service[] = [
  {
    slug: "software-engineering",
    number: "01",
    title: "Software engineering",
    shortTitle: "Software",
    summary: "Purpose-built web applications, platforms and backend systems designed around the people who use them.",
    description: "We turn product requirements into maintainable software. From interface architecture to APIs and data models, the focus stays on clarity, reliability and a useful experience.",
    icon: Braces,
    capabilities: ["Web application development", "Full-stack product engineering", "Backend and API development", "Database and system architecture", "Modernisation and integration"],
    outcomes: ["A clear technical foundation", "Interfaces built around real workflows", "Maintainable code and documented decisions", "A path for measured iteration"],
    process: ["Understand the users, constraints and desired outcome.", "Map the product structure, data and system boundaries.", "Build in focused increments and validate the important flows.", "Prepare the application for deployment and ongoing improvement."]
  },
  {
    slug: "applied-ai",
    number: "02",
    title: "Applied AI",
    shortTitle: "Applied AI",
    summary: "Practical AI experiences that connect models, data and workflows to solve clearly defined problems.",
    description: "AI is most useful when it has a clear job. We explore where language models, retrieval and automation can make a workflow more capable without adding complexity for its own sake.",
    icon: Bot,
    capabilities: ["AI-powered product features", "LLM and API integrations", "Retrieval-augmented experiences", "Workflow copilots and agents", "Evaluation and guardrail design"],
    outcomes: ["A well-scoped AI use case", "A considered model and data flow", "Human review where it matters", "Evaluation criteria for quality and safety"],
    process: ["Identify a real workflow and define what success means.", "Assess data, model choices, privacy and failure modes.", "Prototype the smallest useful experience.", "Evaluate outputs and refine safeguards before wider use."]
  },
  {
    slug: "security-engineering",
    number: "03",
    title: "Security engineering",
    shortTitle: "Security",
    summary: "Security-minded application design, thoughtful access boundaries and safer software delivery.",
    description: "Security belongs in everyday engineering decisions. We consider identity, permissions, data handling and operational risks as part of the product foundation.",
    icon: Fingerprint,
    capabilities: ["Authentication and authorization design", "Secure API patterns", "Input validation and data protection", "Application security reviews", "Security-aware delivery practices"],
    outcomes: ["Clear trust and access boundaries", "Safer handling of sensitive data", "Documented risks and mitigations", "Security considerations built into delivery"],
    process: ["Map assets, users, trust boundaries and likely threats.", "Review application flows and security assumptions.", "Prioritise mitigations by risk and impact.", "Verify the changes and document remaining considerations."]
  },
  {
    slug: "automation-systems",
    number: "04",
    title: "Automation & systems",
    shortTitle: "Automation",
    summary: "Connected services and reliable automations that reduce repetitive work and keep systems moving.",
    description: "We connect tools and services into understandable workflows. The goal is not automation everywhere; it is fewer fragile handoffs and more dependable operations.",
    icon: Workflow,
    capabilities: ["Workflow automation", "Third-party service integrations", "Event-driven system design", "Operational dashboards and tooling", "Cloud and deployment foundations"],
    outcomes: ["Clear workflow ownership", "Fewer manual handoffs", "Observable system behaviour", "Documented recovery paths"],
    process: ["Trace the current workflow and identify friction.", "Define triggers, data contracts and exception paths.", "Implement integrations with validation and observability.", "Test failure cases and document operational ownership."]
  }
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
