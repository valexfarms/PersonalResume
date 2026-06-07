import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const tools = [
  {
    number: "01",
    title: "Patent Expiration Marketplace",
    description:
      "Built a two-sided marketplace that surfaces expiring patents and connects interested parties to the opportunity. Idea to working product, solo. Built on real IP experience — Freedom-to-Operate, trait patents in ag/biotech.",
    tags: ["Marketplace", "IP / Legal Tech", "Ag & Biotech", "0→1"],
  },
  {
    number: "02",
    title: "This Portfolio",
    description:
      "Designed, built, and launched this portfolio site — blank page to live, no developer. Built with AI-assisted prototyping from resume to deployed product.",
    tags: ["Web Development", "Personal Brand", "AI-Built"],
  },
  {
    number: "03",
    title: "Business Sites — Manufacturing & Plant Leasing",
    description:
      "Built and launched full websites for two companies — a manufacturing consulting firm and a plant-leasing business — blank page to live, no developer. Concept to live site, solo.",
    tags: ["Web Development", "B2B", "0→1"],
  },
  {
    number: "04",
    title: "Speedway E-Commerce Store",
    description:
      "Built a live Shopify storefront for a dirt-track speedway and set up print-on-demand fulfillment end to end — storefront, catalog, and supply chain in one go.",
    tags: ["Shopify", "E-Commerce", "Print-on-Demand", "Supply Chain"],
  },
];

export default function AiTools() {
  return (
    <section id="ai-tools" className="py-24 md:py-32 bg-muted/40">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-4 block">
            Self-Taught Builder
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary mb-4">
            AI-Built Tools & Prototypes
          </h2>
          <div className="w-16 h-1 bg-secondary mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Idea to live product with AI — no engineering team. Uses Claude + Replit to prototype, validate, and ship. The same bias toward action that built $1M+ in operational savings, applied to product.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background border border-border p-8 flex flex-col gap-5 group hover:border-primary/40 transition-colors"
            >
              <div className="flex items-start justify-between">
                <span className="text-4xl font-serif text-primary/20 font-bold leading-none">
                  {tool.number}
                </span>
                <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-secondary transition-colors mt-1" />
              </div>

              <div>
                <h3 className="text-xl font-serif font-bold text-primary mb-3">
                  {tool.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {tool.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {tool.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-semibold tracking-wide bg-primary/5 text-primary/70 border border-primary/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 p-6 border border-secondary/30 bg-secondary/5"
        >
          <p className="text-sm text-foreground/80 leading-relaxed">
            <span className="font-bold text-foreground">Test before you build.</span>{" "}
            Using AI to get from idea to working prototype in days means proving a concept before spending engineering time. The same discipline that drives make-vs-buy decisions in operations applies here — don't spend until you know it works.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
