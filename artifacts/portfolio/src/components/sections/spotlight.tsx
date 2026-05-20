import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Quote, Layers, BarChart2 } from "lucide-react";
import shelfLifeImg from "@assets/image_1779250459446.png";
import slowMovingImg from "@assets/image_1779250496031.png";
import poTrackerImg from "@assets/image_1779250584534.png";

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
                value="analytics"
                className="rounded-none py-3 text-sm font-semibold tracking-wide data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2 justify-center"
                data-testid="tab-analytics"
              >
                <BarChart2 className="w-4 h-4" />
                Analytics & Tools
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
            <TabsContent value="analytics" data-testid="content-analytics">
              <div className="space-y-16">

                {/* Work Sample 1: Inventory Health Dashboard */}
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-2 block">Work Sample 01</span>
                    <h3 className="text-2xl font-serif text-primary mb-3">
                      ERP-Integrated Inventory Health Dashboard
                    </h3>
                    <p className="text-muted-foreground leading-relaxed max-w-3xl">
                      Partnered with a global enterprise technology team to design and deploy a supply chain analytics dashboard connected directly to the organization's ERP data lake — refreshed nightly to provide real-time inventory health visibility across the network. The tool surfaced shelf life risk, slow-moving stock, and expiration exposure before they became write-offs.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="border border-border overflow-hidden">
                      <img
                        src={shelfLifeImg}
                        alt="Supply Chain KPIs — Shelf Life dashboard view"
                        className="w-full object-cover"
                        data-testid="img-shelf-life-dashboard"
                      />
                      <div className="bg-muted px-4 py-2 text-xs text-muted-foreground font-medium">
                        Shelf Life & Expiration Risk View
                      </div>
                    </div>
                    <div className="border border-border overflow-hidden">
                      <img
                        src={slowMovingImg}
                        alt="Supply Chain KPIs — Slow Moving Inventory dashboard view"
                        className="w-full object-cover"
                        data-testid="img-slow-moving-dashboard"
                      />
                      <div className="bg-muted px-4 py-2 text-xs text-muted-foreground font-medium">
                        Slow Moving Inventory View
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      {
                        label: "Time Saved",
                        value: "2 Days",
                        desc: "Reduced monthly physical inventory count cycle by two full days through automated nightly data refresh.",
                      },
                      {
                        label: "Financial Impact",
                        value: "Six Figures",
                        desc: "Prevented hundreds of thousands in expired material write-offs by surfacing shelf life risk weeks in advance.",
                      },
                      {
                        label: "Visibility Gained",
                        value: "Enterprise-Wide",
                        desc: "Replaced manual reporting with live dashboards sliceable by facility, product hierarchy, item type, and expiration window.",
                      },
                    ].map((item) => (
                      <div key={item.label} className="bg-background border border-border p-5">
                        <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-1">{item.label}</p>
                        <p className="text-2xl font-serif text-primary mb-2">{item.value}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border" />

                {/* Work Sample 2: Cross-Border PO Tracker */}
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-2 block">Work Sample 02</span>
                    <h3 className="text-2xl font-serif text-primary mb-3">
                      Cross-Border Purchase Order Tracker
                    </h3>
                    <p className="text-muted-foreground leading-relaxed max-w-3xl">
                      Built a custom tracking tool to bridge visibility gaps across two separate ERP systems managing international purchase orders. The tool gave the operations team a single source of truth for every order's journey — from country of origin through production, ocean freight, and final delivery to a domestic 3PL — eliminating the manual status chasing that previously cost the team hours each week.
                    </p>
                  </div>

                  <div className="border border-border overflow-hidden">
                    <img
                      src={poTrackerImg}
                      alt="Cross-border purchase order tracker showing order status pipeline"
                      className="w-full object-cover"
                      data-testid="img-po-tracker"
                    />
                    <div className="bg-muted px-4 py-2 text-xs text-muted-foreground font-medium">
                      Active Orders View — Status pipeline from PO confirmation through 3PL receipt
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <p className="text-xs font-bold tracking-[0.2em] uppercase text-secondary">Order Status Pipeline</p>
                      {[
                        "PO Confirmed",
                        "Released for Shipment",
                        "In Production at Toller",
                        "Vessel Sailed",
                        "On Rail / Container Loaded",
                        "Landed — Domestic 3PL Receipt",
                      ].map((stage, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold shrink-0">
                            {i + 1}
                          </div>
                          <span className="text-sm text-foreground">{stage}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-4">
                      <p className="text-xs font-bold tracking-[0.2em] uppercase text-secondary">What It Solved</p>
                      {[
                        {
                          title: "Dual-ERP Blind Spot",
                          desc: "Orders existed in two separate systems with no shared status field — this tool unified them into one view.",
                        },
                        {
                          title: "Manual Status Chasing",
                          desc: "Replaced weekly email chains and spreadsheet updates with a live, team-maintained tracker anyone could reference.",
                        },
                        {
                          title: "Cargo & Transit Clarity",
                          desc: "For the first time, teams could see exactly when a vessel sailed and when to expect landing — enabling proactive 3PL coordination.",
                        },
                      ].map((item) => (
                        <div key={item.title} className="border-l-2 border-secondary pl-4">
                          <p className="font-semibold text-foreground text-sm mb-1">{item.title}</p>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
