import { motion } from "framer-motion";

const competencies = [
  "AI-Assisted Prototyping & Vibe Coding",
  "Simulation & Digital-Twin Modeling",
  "Two-Sided Marketplace Design",
  "Rapid Prototyping — Idea to Live Product",
  "E-Commerce (Shopify) & Print-on-Demand",
  "Product Direction & Portfolio Strategy",
  "Build vs. Buy / Make vs. Buy",
  "Data-Driven Decisions",
  "ERP & Analytics (SAP, Oracle, Sage 300, M3)",
  "0→1 / Early-Stage Builds",
  "Multi-Product Portfolio",
  "Prioritization & Trade-offs",
  "Cross-Functional Leadership",
  "Executive & Stakeholder Partnership",
  "End-User Advocacy",
  "Requirements Definition",
  "Process / SOP Design",
  "Cost & Budget Ownership",
  "Vendor & Contract Negotiation",
];

const gallupStrengths = [
  "Significance",
  "Ideation",
  "Restorative",
  "Activator",
  "Learner"
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#152D1F] text-primary-foreground border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Core Competencies</h2>
          <div className="w-16 h-1 bg-secondary" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-2">
              {competencies.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-white/5 border border-white/10 text-white/80 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif mb-8 text-white">Gallup® StrengthsFinder</h2>
            <div className="flex flex-wrap gap-4">
              {gallupStrengths.map((strength, index) => (
                <div 
                  key={index}
                  className="px-6 py-3 border border-secondary/30 bg-secondary/5 text-secondary text-lg font-medium rounded-none"
                >
                  {strength}
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-8 border border-white/10 bg-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 blur-2xl rounded-full" />
              <p className="text-xl font-serif italic text-white/90 leading-relaxed relative z-10">
                "Someone who thinks in systems and data, but has built human organizations and told compelling stories at global scale."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
