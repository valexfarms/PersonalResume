import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Quote, Layers, ClipboardList } from "lucide-react";

export default function Spotlight() {
  return (
    <section id="spotlight" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-4 block">
            Deeper Dive
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">
            In Their Own Words & Work
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            A closer look at what Valerie has built and what those who have worked alongside her have to say.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Tabs defaultValue="work-sample" className="w-full">
            <TabsList
              className="w-full mb-10 h-auto p-1 bg-background border border-border rounded-none grid grid-cols-3"
              data-testid="tabs-spotlight"
            >
              <TabsTrigger
                value="work-sample"
                className="rounded-none py-3 text-sm font-semibold tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2 justify-center"
                data-testid="tab-work-sample"
              >
                <Layers className="w-4 h-4" />
                Work Sample
              </TabsTrigger>
              <TabsTrigger
                value="recommendation"
                className="rounded-none py-3 text-sm font-semibold tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2 justify-center"
                data-testid="tab-recommendation"
              >
                <Quote className="w-4 h-4" />
                Letter of Recommendation
              </TabsTrigger>
              <TabsTrigger
                value="diligence"
                className="rounded-none py-3 text-sm font-semibold tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2 justify-center"
                data-testid="tab-diligence"
              >
                <ClipboardList className="w-4 h-4" />
                Operations Diligence
              </TabsTrigger>
            </TabsList>

            <TabsContent value="work-sample" data-testid="content-work-sample">
              <div className="grid md:grid-cols-2 gap-10 items-start">
                <div>
                  <h3 className="text-2xl font-serif text-primary mb-3">
                    Performance Excellence Daily R&amp;R Board System
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Designed and implemented a standardized Daily Review &amp; Response (R&amp;R) board system across 10 premix manufacturing sites — a cornerstone of Valerie's Performance Excellence (PE) framework. The system gave every shift a structured, visual operating rhythm and created a clear line of sight from the floor to the executive level.
                  </p>
                  <div className="space-y-5">
                    <div className="border-l-2 border-secondary pl-5">
                      <p className="font-semibold text-foreground mb-1">Multi-Tier Cadence</p>
                      <p className="text-sm text-muted-foreground">
                        Structured reviews at five levels — Shift Hand-Off, Daily, Monthly, Quarterly, and Annual — each feeding lagging indicators up to leading indicators and ultimately to global BU Y Charts.
                      </p>
                    </div>
                    <div className="border-l-2 border-secondary pl-5">
                      <p className="font-semibold text-foreground mb-1">Live KPI Ownership</p>
                      <p className="text-sm text-muted-foreground">
                        Six KPI zones — Safety, Quality, Cost, Unplanned Downtime (UPL), OEE, and People — each owned and narrated by a designated team member. Red/Green status updated in real time, keeping meetings under 15 minutes.
                      </p>
                    </div>
                    <div className="border-l-2 border-secondary pl-5">
                      <p className="font-semibold text-foreground mb-1">Action Register Integration</p>
                      <p className="text-sm text-muted-foreground">
                        Short-term actions (under 48 hours) and long-term CAPEX project milestones surfaced directly on the board with clear owners, due dates, and escalation paths — eliminating ambiguity and driving accountability.
                      </p>
                    </div>
                    <div className="border-l-2 border-secondary pl-5">
                      <p className="font-semibold text-foreground mb-1">Top 3 to WIN Framework</p>
                      <p className="text-sm text-muted-foreground">
                        Each daily meeting closed with three explicit priorities to win the day, grounding teams in execution and enabling real-time trend adjustments before issues escalated to the monthly R&amp;R.
                      </p>
                    </div>
                    <div className="border-l-2 border-secondary pl-5">
                      <p className="font-semibold text-foreground mb-1">Measurable Outcome</p>
                      <p className="text-sm text-muted-foreground">
                        OEE improved from 64% to 72% across the 10-site network following full deployment of the PE board system and associated leadership operating rhythm.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-primary text-primary-foreground p-6">
                    <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-4">Board Structure — Daily R&amp;R</p>
                    <div className="grid grid-cols-3 gap-2 text-xs mb-4">
                      <div className="bg-white/10 p-3 text-center font-medium">Safety KPI</div>
                      <div className="bg-white/10 p-3 text-center font-medium">Quality KPI</div>
                      <div className="bg-white/10 p-3 text-center font-medium">Cost KPI</div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs mb-4">
                      <div className="bg-white/10 p-3 text-center font-medium">UPL KPI</div>
                      <div className="bg-white/10 p-3 text-center font-medium">OEE KPI</div>
                      <div className="bg-white/10 p-3 text-center font-medium">People KPI</div>
                    </div>
                    <div className="bg-secondary/20 border border-secondary/40 p-3 text-xs">
                      <p className="font-bold text-secondary mb-2">Top 3 to WIN</p>
                      <p className="text-white/70">1. _______________</p>
                      <p className="text-white/70">2. _______________</p>
                      <p className="text-white/70">3. _______________</p>
                    </div>
                  </div>
                  <div className="bg-muted border border-border p-5 text-sm text-muted-foreground">
                    <p className="font-semibold text-foreground mb-2">Agenda Flow</p>
                    <ol className="space-y-1 list-none">
                      {[
                        "Stretch as Team",
                        "Safety Toolbox",
                        "Quality Toolbox",
                        "Action Register (STA &lt;48hr / LTA projects)",
                        "Production Schedule — 5M Review",
                        "KPI Review by Owner",
                        "Recognitions &amp; Announcements",
                        "Top 3 to WIN",
                      ].map((item, i) => (
                        <li key={i} className="flex gap-2 items-start">
                          <span className="text-secondary font-bold shrink-0">{i + 1}.</span>
                          <span dangerouslySetInnerHTML={{ __html: item }} />
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="recommendation" data-testid="content-recommendation">
              <div className="max-w-3xl mx-auto">
                <div className="flex items-start gap-4 mb-8">
                  <Quote className="w-10 h-10 text-secondary shrink-0 mt-1" />
                  <p className="text-xl font-serif text-primary italic leading-relaxed">
                    "Valerie Bayes is a results-oriented leader with a sharp analytical mindset, a strong learning agility, and a deep commitment to operational excellence."
                  </p>
                </div>

                <div className="bg-background border border-border p-8 md:p-12 space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    It is my privilege to recommend Valerie Bayes, an accomplished and highly respected operations leader whom I had the opportunity to work alongside for several years. During that time, Valerie served as Regional Operations Director and later as Director of Contract Manufacturing and Warehousing, roles in which she consistently demonstrated exceptional leadership, strategic insight, and operational discipline.
                  </p>
                  <p>
                    As Regional Operations Director, Valerie oversaw a network of ten nutrition manufacturing locations, including operations in the Caribbean. Under her leadership, the organization achieved remarkable improvements in safety, reducing OSHA recordables by 50% while maintaining zero lost workday incidents. Equally impressive was her unwavering commitment to quality, with zero serious quality incidents across the facilities she supported. Valerie also played a critical role in improving operational performance, increasing on-time-in-full delivery by 11% while managing approximately $25 million in manufacturing budgets across the network. Valerie also led multifunctional ideation sessions that generated more than $1 million in cost savings opportunities.
                  </p>
                  <p>
                    Valerie is highly skilled at bringing structure and clarity to complex systems. She successfully led a global retooling of nutrition master data, developing a streamlined and disciplined process that significantly improved operational efficiency and decision-making across the organization. Her ability to simplify complexity and align teams around clear processes is one of her defining leadership strengths.
                  </p>
                  <p>
                    In her subsequent role leading contract manufacturing and warehousing strategy, Valerie expanded her impact through network optimization initiatives spanning ten third-party logistics providers and fifteen manufacturing facilities. Through thoughtful analysis and strong cross-functional leadership, she helped identify opportunities to optimize the network footprint, drive cost efficiency, and strengthen service levels across the supply chain.
                  </p>
                  <p>
                    Beyond the measurable results, Valerie's leadership style is what truly sets her apart. She has a rare ability to balance strategic thinking with genuine care for the people around her. Valerie consistently mentors and coaches not only her direct teams but also peers and senior leaders, creating an environment where collaboration, accountability, and continuous improvement thrive. She is a cultural catalyst — someone who elevates the teams and organizations she leads.
                  </p>
                  <p>
                    Valerie was also one of the first female directors within a highly male-dominated operational environment, and she navigated that landscape with confidence, professionalism, and grace. Her presence strengthened the leadership team and helped foster a more inclusive and forward-thinking culture.
                  </p>
                  <p>
                    Any organization seeking a thoughtful, strategic, and people-centered executive would be fortunate to have her on their leadership team.
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-border pt-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-lg shrink-0">
                    JR
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Junior Rogers</p>
                    <p className="text-sm text-muted-foreground">CEO &amp; Founder, ROPEX Business Solutions</p>
                    <p className="text-sm text-muted-foreground">Former Executive VP of Operations</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="diligence" data-testid="content-diligence">
              <div className="space-y-10">
                <div>
                  <h3 className="text-2xl font-serif text-primary mb-3">
                    Multi-Site Operations Assessment Framework
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-3xl">
                    A structured due diligence profile Valerie developed when evaluating a complex, multi-service agricultural operations network — demonstrating her instinct to immediately map service lines, scale, seasonality risk, and organizational gaps before forming any operational opinion.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-secondary">Service Line Overview</p>
                    {[
                      {
                        title: "Seed Box Management",
                        desc: "Wash, repair, storage, sales, and fleet management using automated cleaning equipment. Ensuring cleanliness of each vessel inside and out — removing placards, damaged pouches, and stickers prior to processing.",
                      },
                      {
                        title: "Formulation & Packaging",
                        desc: "Full-range formulation and packaging services for agricultural chemical products across nearly all container sizes — dual-chamber jugs, tip-and-pour bottles, co-packs, drums, and totes. Same-day production reporting with dedicated warehousing and inventory management.",
                      },
                      {
                        title: "Container Management",
                        desc: "End-to-end container recycling services: waste stream review, paperwork, logistics, warehousing, processing, and reporting.",
                      },
                      {
                        title: "Industrial Cleaning",
                        desc: "Mobile and location-based services for bulk chemical tanks and storage vessels. Self-contained units requiring only water access, with pre-project planning covering site health & safety, operational scope, waste stream management, and ACL sampling.",
                      },
                    ].map((item) => (
                      <div key={item.title} className="border-l-2 border-secondary pl-5">
                        <p className="font-semibold text-foreground mb-1">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-4">Network Footprint</p>
                      <div className="bg-primary text-primary-foreground p-5 space-y-3 text-sm">
                        <div className="flex justify-between border-b border-white/10 pb-3">
                          <span className="text-white/70">Total Locations</span>
                          <span className="font-semibold">6 sites</span>
                        </div>
                        <div className="flex justify-between border-b border-white/10 pb-3">
                          <span className="text-white/70">Geographies</span>
                          <span className="font-semibold">IA, MO, IL</span>
                        </div>
                        <div className="flex justify-between border-b border-white/10 pb-3">
                          <span className="text-white/70">Facility Model</span>
                          <span className="font-semibold">Owned, Leased & 3PL</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/70">Workforce</span>
                          <span className="font-semibold">~175 employees</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-4">Key Discovery Questions</p>
                      <div className="bg-muted border border-border p-5 space-y-3 text-sm text-muted-foreground">
                        {[
                          "What does the reporting structure look like? Where do procurement, planning, customer service, and maintenance/reliability ladder up?",
                          "What does Operational Excellence look like here — lean practitioners, structured management systems?",
                          "What systems are in use: ERP, MES, WMS?",
                          "How does seasonality (planting Apr–May, harvest Sept–Nov) drive capacity planning and workforce strategy?",
                          "With shifts in customer preferences around seed oils, how will changing row crop acreage impact volume?",
                          "What is the goal: scale, stabilize, or cut costs?",
                        ].map((q, i) => (
                          <div key={i} className="flex gap-3 items-start">
                            <span className="text-secondary font-bold shrink-0">{i + 1}.</span>
                            <span>{q}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary/10 border border-secondary/30 p-6">
                  <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-2">What This Demonstrates</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Before forming any operational opinion, Valerie maps the full service architecture, quantifies scale, identifies seasonal demand rhythms, and surfaces the organizational and systems questions that most leaders miss until they're already inside. This is what pattern recognition built across a decade of multi-site leadership looks like in practice.
  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
