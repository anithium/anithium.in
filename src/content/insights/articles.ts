export type Article = {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  paragraphs: string[];
  takeaways: string[];
};

export const articles: Article[] = [
  {
    slug: "production-ready-is-a-design-decision",
    category: "Engineering",
    readTime: "5 min read",
    title: "Production-ready is a design decision",
    excerpt: "A feature can work in a demo and still be unprepared for the conditions real users create.",
    publishedAt: "2026-12-28",
    paragraphs: [
      "A successful demo proves that a happy path can work. It does not prove that a product is ready for production. Real systems meet slow networks, unavailable dependencies, unexpected input and people who use a feature in ways a prototype never anticipated.",
      "Production readiness begins much earlier than deployment. It is shaped by architecture, data boundaries, error handling, observability and the decisions a team makes about what should happen when something fails.",
      "Start by making failure visible. Give external calls sensible timeouts, validate data at system boundaries and return errors that help a user recover. Record enough operational context to diagnose a problem without exposing secrets or personal data.",
      "Then test the conditions that matter. Exercise unavailable services, permission boundaries, duplicate requests and migrations. A release checklist is useful, but it cannot replace a system designed to behave predictably.",
      "The goal is not to eliminate every possible failure. It is to understand the risks, reduce avoidable surprises and make recovery part of the product experience."
    ],
    takeaways: ["Design the failure path alongside the happy path.", "Treat security and observability as product foundations.", "Test real operational conditions before release."]
  },
  {
    slug: "good-automation-starts-with-a-clear-workflow",
    category: "Systems",
    readTime: "4 min read",
    title: "Good automation starts with a clear workflow",
    excerpt: "Automating a confusing process usually makes the confusion happen faster.",
    publishedAt: "2026-12-21",
    paragraphs: [
      "Automation is often presented as a way to remove manual work. But before connecting tools or writing scripts, it is worth understanding the process being automated.",
      "A workflow has inputs, decisions, owners, outputs and exceptions. If those parts are unclear, automation can hide the uncertainty until something breaks. The first task is to make the current process visible.",
      "Map the handoffs. Identify where information is created, where it changes shape and who is responsible when an exception appears. This reveals whether a step should be automated, simplified or removed.",
      "Good automation also needs observability. A team should be able to tell what ran, what failed and what needs human attention. Retries should be deliberate, not an invitation to repeat a side effect.",
      "The best outcome is not simply fewer clicks. It is a workflow people can understand, trust and improve."
    ],
    takeaways: ["Map the workflow before choosing tools.", "Design explicit exception and recovery paths.", "Measure reliability, not just the number of automated steps."]
  },
  {
    slug: "choosing-ai-use-cases-with-intent",
    category: "Applied AI",
    readTime: "4 min read",
    title: "Choosing AI use cases with intent",
    excerpt: "Start with a meaningful user problem, not a model looking for somewhere to fit.",
    publishedAt: "2026-12-14",
    paragraphs: [
      "A new model capability can make almost any workflow look like an AI opportunity. That does not mean every workflow benefits from one.",
      "A useful starting point is a task with a clear source of friction: information is difficult to find, language-heavy work takes time or a user needs help navigating a complex set of options.",
      "Define the job precisely. Decide what information the system may use, what a good result looks like and when a person must review the output. If the task has no reliable way to evaluate success, it is not ready for an AI feature.",
      "Plan for uncertainty. Models can produce incomplete or incorrect responses, so important actions need validation, permissions and a way to recover. Sensitive data also deserves careful treatment throughout the flow.",
      "A small, measurable feature that genuinely helps is more valuable than an impressive demo with no clear place in the product."
    ],
    takeaways: ["Choose a real workflow before choosing a model.", "Define evaluation criteria and human oversight.", "Keep permissions, privacy and failure handling in scope."]
  }
];
