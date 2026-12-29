export type Product = {
  slug: string;
  name: string;
  category: string;
  status: "In development";
  summary: string;
  description: string;
  focus: string[];
  principles: string[];
  nextStep: string;
};

export const products: Product[] = [
  {
    slug: "anithium-social",
    name: "Anithium Social",
    category: "Social workflow platform",
    status: "In development",
    summary: "A connected workspace for planning, scheduling and understanding social content.",
    description: "Anithium Social is being developed to bring the everyday parts of social publishing into one considered workflow. The product direction centres on a clear content calendar, connected account workflows and useful performance context — without making publishing feel like another full-time job.",
    focus: ["Content planning and calendar", "Connected social account workflows", "Publishing and scheduling", "Performance insights"],
    principles: ["Make the publishing workflow visible from idea to post.", "Keep account connections and permissions explicit.", "Present performance data in a way that supports better decisions.", "Build dependable scheduling and clear publishing feedback."],
    nextStep: "The product is under active development. Public availability and supported platform details will be shared when they are ready."
  },
  {
    slug: "anithium-motion-studio",
    name: "Anithium Motion Studio",
    category: "Motion content workspace",
    status: "In development",
    summary: "A creative workspace for turning ideas and scripts into expressive, motion-led visual stories.",
    description: "Anithium Motion Studio explores a more intentional way to produce short-form motion content. Its direction focuses on kinetic typography, visual transitions, audio-aware timelines and repeatable creative workflows — with movement and storytelling at the centre rather than static slide layouts.",
    focus: ["Kinetic typography and motion systems", "Visual transitions and composition", "Audio and visual asset workflows", "Repeatable content production"],
    principles: ["Keep motion purposeful and connected to the story.", "Treat typography as an active visual element.", "Respect audio timing and readable pacing.", "Make creative workflows repeatable without making every output look the same."],
    nextStep: "The product is under active development. Feature availability and public access will be announced as the experience matures."
  }
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
