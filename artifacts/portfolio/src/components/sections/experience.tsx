import { motion } from "framer-motion";

type Role = {
  title: string;
  location?: string;
  achievements: string[];
};

type Job = {
  company: string;
  context?: string;
  period: string;
  roles: Role[];
};

const experienceData: Job[] = [
  {
    company: "Archer Daniels Midland (ADM)",
    period: "2022–Present",
    context: "Global leader in human and animal nutrition, agricultural processing, and production of ingredients for food, beverages, and industrial applications.",
    roles: [
      {
        title: "Director of Contract Manufacturing & Warehousing | Animal Nutrition",
        location: "Remote + Travel",
        achievements: [
          "Make the build-vs-buy calls on sourcing and capacity — real budget, real consequences — and can defend the reasoning behind each one.",
          "Replaced manual reporting with ERP-integrated dashboards that track utilization, supplier performance, inventory risk, and cost, so leadership can see where to place bets.",
          "Run safety, quality, service, and cost across 15 contract manufacturing sites and 10 third-party warehouses.",
          "Decide where to unify, separate, or reposition capacity across the network, based on real usage and demand.",
          "Turn sales and commercial needs into production priorities across the portfolio — the link between sales, technical services, and manufacturing.",
          "Own contracts, NDAs, and regulatory alignment with external partners.",
        ]
      },
      {
        title: "Territory Operations Manager | Animal Nutrition",
        location: "Remote + Travel",
        achievements: [
          "Ran operations and supply across 10 sites (U.S., Canada, Caribbean), managing ~$25M in manufacturing budgets.",
          "Raised OEE from 64% to 72% and on-time-in-full delivery by 11% through reliability and productivity work.",
          "Cut OSHA recordables 50% — zero lost-workday incidents and zero serious quality incidents across the network.",
          "Ran ideation sessions that surfaced $1M+ in cost-savings opportunities.",
          "Led a global retool of nutrition master data, building one disciplined process that sped up decisions across the org.",
          "Built a cross-functional best-practice Shark Tank–style program ('PE Celebration Day') from nothing; it ran 3 years.",
        ]
      }
    ]
  },
  {
    company: "Bayer Crop Science",
    period: "2018–2022",
    context: "Division of Bayer focused on innovative solutions for sustainable agriculture through crop protection, seeds, and digital farming technologies.",
    roles: [
      {
        title: "Multi-Crop Toller Manager | Supply Chain Management",
        location: "St. Louis, MO",
        achievements: [
          "Saved $1.3M by building a factory digital twin to model volume and SKU scenarios, then using it to cut 2 underperforming tollers and reallocate their SKUs — internalized or moved to the remaining network.",
          "Managed sourcing and contracts for 11 third-party manufacturers across 34 sites, supplying parent and commercial seed for the U.S., Argentina, and Uruguay.",
          "Built supplier onboarding, SOPs, and compliance from scratch.",
          "Ran supplier negotiations, fee schedules, invoice validation, and performance reviews with procurement and finance.",
        ]
      },
      {
        title: "Global Process Lead | Seed Production Innovation (SPI)",
        location: "St. Louis, MO",
        achievements: [
          "Set global operational strategy across 16 countries and 250+ employees as part of the extended leadership team.",
          "Ran global communications and stakeholder engagement for the organization.",
          "Built KPI dashboards and stage-gated operations review processes used in executive forums to launch new innovations.",
        ]
      }
    ]
  },
  {
    company: "Monsanto Company",
    period: "2012–2018",
    context: "Leading multinational ag biotech corporation focused on advancing modern agricultural practices and crop productivity.",
    roles: [
      {
        title: "Education Engagement Lead | Consumer Outreach",
        location: "St. Louis, MO",
        achievements: [
          "Built Monsanto's national science and agriculture engagement platform from nothing — a network of 50+ universities and partners that strengthened brand trust and Freedom-to-Operate.",
          "Created a GMO seed kit that reached 10,000+ people nationwide, turning complex science into something customers could use.",
          "Delivered keynotes, workshops, and national programs on innovation and sustainability.",
        ]
      }
    ]
  },
  {
    company: "Earlier Experience",
    period: "2010–2012",
    roles: [
      {
        title: "Quality Control Technician | Biomedical Systems",
        location: "Maryland Heights, MO (2011–2012)",
        achievements: []
      },
      {
        title: "Lab Technician | Electron Microscopy Core",
        location: "Columbia, MO (2010–2011)",
        achievements: []
      }
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-primary mb-4">Career Experience</h2>
          <div className="w-16 h-1 bg-secondary"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experienceData.map((job, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-16 relative border-l-2 border-primary/20 pl-8 md:pl-12 pb-4"
            >
              <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full bg-secondary border-4 border-background"></div>
              
              <div className="mb-6">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                  <h3 className="text-2xl font-serif font-bold text-primary">{job.company}</h3>
                  <span className="text-primary/60 font-medium tracking-wide text-sm bg-primary/5 px-3 py-1 rounded-sm w-fit">{job.period}</span>
                </div>
                {job.context && (
                  <p className="text-sm text-foreground/70 italic mt-2">{job.context}</p>
                )}
              </div>

              <div className="space-y-10">
                {job.roles.map((role, roleIndex) => (
                  <div key={roleIndex}>
                    <h4 className="text-lg font-bold text-foreground mb-1">{role.title}</h4>
                    {role.location && (
                      <p className="text-sm text-primary/70 mb-4 font-medium">{role.location}</p>
                    )}
                    
                    {role.achievements.length > 0 && (
                      <ul className="space-y-3 mt-4">
                        {role.achievements.map((achievement, i) => (
                          <li key={i} className="flex gap-3 text-foreground/80 leading-relaxed">
                            <span className="text-secondary mt-1.5 flex-shrink-0">
                              <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                            </span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
