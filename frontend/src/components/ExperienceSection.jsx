import { motion } from "framer-motion";
import { TrendUp } from "@phosphor-icons/react";

const experiences = [
  {
    company: "Wipro Limited",
    role: "Test Lead / Team Lead",
    period: "Jun 2018 - Present",
    location: "Bangalore, India",
    description: "Leading ETL test strategy and execution for data platforms serving healthcare, FMCG, and recruitment clients.",
    impacts: [
      { metric: "25%", text: "reduction in production defects through rigorous ETL validation with ADF, Databricks & SQL Server" },
      { metric: "40%", text: "less manual test design time by implementing AI-driven test generation from Jira user stories" },
      { metric: "35%", text: "boost in validation efficiency via prompt-engineered workflow automation across ETL, TDM & reporting" },
      { metric: "30%", text: "reduction in environment-related rework through CA TDM and IBM Optim test data solutions" },
    ],
  },
  {
    company: "Infosys Ltd",
    role: "Technical Analyst",
    period: "Jul 2016 - May 2018",
    location: "India / NAB Melbourne, Australia",
    description: "Led application retirement and data archival activities for the banking sector, including on-site engagement at NAB Australia.",
    impacts: [
      { metric: "100%", text: "data integrity preserved across application retirement, enabling access for 50+ users" },
      { metric: "40%", text: "faster query response times through optimized SQL and archive-based reporting UI" },
      { metric: "30%", text: "improvement in solution maintainability via comprehensive Design Specification Documents" },
    ],
  },
  {
    company: "Estuate Software Pvt Ltd",
    role: "Senior Software Engineer",
    period: "Mar 2012 - Jul 2016",
    location: "Bangalore, India",
    description: "Dual Cognos Developer & IBM Optim Developer role, delivering archival, reporting, and retirement solutions across enterprise systems.",
    impacts: [
      { metric: "10TB+", text: "of database and file data archived through IBM Optim strategies" },
      { metric: "25%", text: "reduction in legacy maintenance costs across enterprise systems" },
      { metric: "99.9%", text: "data integrity and system reliability sustained throughout Optim upgrade (9.1 to 11.3)" },
      { metric: "40%", text: "faster access to retired data through Cognos reports and archive-based UIs" },
    ],
  },
];

const awards = [
  { title: "Wall of Fame — Vice President", org: "Wipro", year: "2023", desc: "For uplifting the ETL project" },
  { title: "Unit Award for Exceptional Work", org: "P&G (Client)", year: "2026", desc: "ETL data migration excellence" },
  { title: "Most Valuable Player", org: "NAB Melbourne", year: "2016", desc: "Client recognition for outstanding delivery" },
  { title: "Multiple Client Appreciations", org: "IBM, NAB, P&G", year: "2015-2017", desc: "Exceptional performance across engagements" },
];

export default function ExperienceSection() {
  return (
    <section id="experience" data-testid="experience-section" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-2">02 /</p>
            <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">Experience</h2>
            <p className="text-sm text-muted-foreground mt-3">Every metric below is a real impact from real projects.</p>

            {/* Awards Card */}
            <div className="mt-8 border border-border p-5 bg-background">
              <h3 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wider font-mono">Awards</h3>
              <div className="space-y-4">
                {awards.map((a, i) => (
                  <div key={i} className="border-l-2 border-primary pl-3">
                    <p className="text-sm font-semibold text-foreground">{a.title}</p>
                    <p className="text-xs text-muted-foreground">{a.org} &middot; {a.year}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-border p-6 bg-background hover:border-primary/30 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                    <p className="text-sm text-primary font-mono">{exp.company}</p>
                  </div>
                  <div className="mt-1 sm:mt-0 sm:text-right">
                    <p className="text-xs font-mono text-muted-foreground">{exp.period}</p>
                    <p className="text-xs text-muted-foreground">{exp.location}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{exp.description}</p>

                <div className="space-y-2.5">
                  {exp.impacts.map((imp, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <div className="flex items-center gap-1 min-w-[60px]">
                        <TrendUp size={12} className="text-primary flex-shrink-0" />
                        <span className="text-sm font-black text-primary font-mono">{imp.metric}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{imp.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
