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
          "Serve as strategic bridge and operations contact between sales, technical services, and manufacturing to ensure successful toller campaigns with third party suppliers.",
          "Lead operational performance across 15 contract manufacturing sites and 10 third-party logistics (3PL) warehouses, managing safety, quality, service and cost outcomes.",
          "Oversaw contract negotiations, NDAs, and regulatory alignment across external manufacturing partners.",
          "Developed novel ERP-integrated analytics dashboards to monitor inventory risk, utilization, supplier performance, and cost replacing manual reporting and improving executive visibility.",
          "Lead make-vs-buy analyses to optimize sourcing strategies, capacity utilization, and risk mitigation.",
          "Serve as core leader on enterprise warehouse optimization and network strategy initiatives, supporting cost reduction and service improvement goals."
        ]
      },
      {
        title: "Territory Operations Manager | Animal Nutrition",
        location: "Remote + Travel",
        achievements: [
          "Led strategic operations and supply execution across 10 manufacturing sites in the U.S., Canada, and Caribbean.",
          "Oversaw operational planning, budgeting, asset utilization, and performance metrics (OEE, quality, safety).",
          "Drove asset reliability and productivity improvements resulting in improved OEE from 64% to 72% across 10 premix sites.",
          "Developed and mentored site leadership teams, driving accountability and continuous improvement.",
          "Invented, expanded, and executed cross-functional PE Celebration Day — highlighting Performance Excellence best practices, maintained for 3 years."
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
          "Managed enterprise sourcing and contracts for 11 third-party manufacturers across 34 sites, supporting delivery of parent and commercial seed for USA, Argentina, and Uruguay.",
          "Led supplier negotiations, service fee schedules, invoice validation, and performance management in partnership with procurement and finance.",
          "Collaborated with analytics teams to leverage ERP (SAP) data for sourcing decisions, generating $1.3M+ in cost savings through the Virtual Factory simulation.",
          "Designed SOPs, supplier onboarding, and compliance processes to improve quality and operational efficiency."
        ]
      },
      {
        title: "Global Process Lead | Seed Production Innovation (SPI)",
        location: "St. Louis, MO",
        achievements: [
          "Served on extended leadership team driving global operational strategy across 16 countries.",
          "Led global communications, branding, and stakeholder engagement for Bayer's Seed Production Innovation organization across 16 countries and 250+ employees.",
          "Built KPI dashboards and stage-gated operations review processes used in executive forums which launched new innovations for the field, plant, and lab."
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
          "Designed and led Monsanto's national science and agriculture engagement platform to strengthen brand trust, customer education, and Freedom-to-Operate (FTO) by building a network of 50+ universities and national partners, expanding influence across thousands of educators, students, and industry stakeholders.",
          "Developed educational campaigns, scientific messaging, training tools, and outreach materials that translated complex agricultural science into customer-relevant value — including creation of a novel GMO seed kit delivered to over 10,000 people nationwide.",
          "Delivered keynotes, workshops, and national programs that positioned Monsanto as a leader in agricultural innovation and sustainability."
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
              {/* Timeline dot */}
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
