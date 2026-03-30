import { motion } from "framer-motion";
import { Progress } from "../components/ui/progress";
import { Briefcase, Buildings, Certificate } from "@phosphor-icons/react";

const experiences = [
  {
    company: "Wipro Limited",
    role: "Test Lead - ETL Testing",
    period: "2018 - Present",
    location: "Offshore",
    highlights: [
      "Leading team of 10+ professionals in ETL testing for Healthcare, Recruitment & FMCG",
      "Expert in Databricks, complex SQL queries, and AutoSys job validation",
      "Communicating with clients for requirements and knowledge sharing sessions",
      "Defect management using ADO with timely follow-ups",
    ],
  },
  {
    company: "Wipro Limited",
    role: "Developer - Test Data Management (CA TDM)",
    period: "2018 - Present",
    location: "Offshore",
    highlights: [
      "Implemented two fresh TDM applications from scratch",
      "Requirement gathering, technical design, and customer demos",
      "Subset creation, data pool management, and query customization",
      "Production deployment and ongoing support",
    ],
  },
  {
    company: "Infosys Ltd",
    role: "Technical Analyst - Data Growth & Retirement",
    period: "Jul 2016 - May 2018",
    location: "India / NAB Melbourne, Australia",
    highlights: [
      "Retired entire applications via IBM Optim archival process",
      "Designed data models and UI for archived data reporting",
      "Tuned SQL queries for customer performance requirements",
      "Worked on-site at NAB, Melbourne, Australia",
    ],
  },
  {
    company: "Estuate Software Pvt Ltd",
    role: "Senior Software Engineer",
    period: "Mar 2012 - Jul 2016",
    location: "India",
    highlights: [
      "Dual role as Cognos developer and IBM Optim developer",
      "Successfully upgraded Optim from 9.1.0 to 11.3.0.4",
      "Developed Cognos reports for retired data business requirements",
      "Archiving files through Visual Schema Generator and Federation Server",
    ],
  },
];

const skills = [
  { name: "SQL / Database", level: 95 },
  { name: "ETL Testing (ADF)", level: 90 },
  { name: "Databricks / Azure", level: 85 },
  { name: "IBM Optim / TDM", level: 92 },
  { name: "Power BI / Cognos", level: 80 },
  { name: "AI / Prompt Engineering", level: 78 },
  { name: "Jira / ADO / HP ALM", level: 88 },
  { name: "Data Analytics", level: 85 },
];

const companies = [
  { name: "Wipro Limited", color: "#6929C4" },
  { name: "Infosys Ltd", color: "#007CC3" },
  { name: "Estuate Software", color: "#FF6F20" },
];

const awards = [
  "BU Award for Outstanding Work",
  "Unit Award for Consistent Work",
  "Client Appreciation for Exceptional Performance (Multiple)",
  "Most Valuable Player Award - NAB Melbourne",
  "Internal Award for Project Excellence",
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.5 },
};

export default function ProfessionalSection() {
  return (
    <section id="professional" data-testid="professional-section" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div {...fadeUp}>
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-3">Career</p>
          <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">
            Professional Experience
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Experience Timeline - Spans 2 cols */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase size={20} className="text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Work Experience</h3>
            </div>
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-surface border border-border p-6 hover:shadow-md transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                  <div>
                    <h4 className="text-base font-bold text-foreground">{exp.role}</h4>
                    <p className="text-sm text-primary font-mono">{exp.company}</p>
                  </div>
                  <div className="mt-2 sm:mt-0 text-right">
                    <p className="text-xs font-mono text-muted-foreground">{exp.period}</p>
                    <p className="text-xs text-muted-foreground">{exp.location}</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Right Column - Skills + Companies + Awards */}
          <div className="space-y-6">
            {/* Skills */}
            <motion.div {...fadeUp} className="bg-surface border border-border p-6">
              <div className="flex items-center gap-2 mb-6">
                <Certificate size={20} className="text-primary" />
                <h3 data-testid="skills-progress" className="text-lg font-semibold text-foreground">Skills</h3>
              </div>
              <div className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      <span className="text-xs font-mono text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-1.5 bg-muted" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Companies */}
            <motion.div {...fadeUp} className="bg-surface border border-border p-6">
              <div className="flex items-center gap-2 mb-6">
                <Buildings size={20} className="text-primary" />
                <h3 data-testid="companies-grid" className="text-lg font-semibold text-foreground">Companies</h3>
              </div>
              <div className="space-y-3">
                {companies.map((c) => (
                  <div key={c.name} className="flex items-center gap-3 p-3 border border-border hover:border-primary transition-colors">
                    <div className="w-10 h-10 rounded-none flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: c.color }}>
                      {c.name[0]}
                    </div>
                    <span className="text-sm font-medium text-foreground">{c.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Awards */}
            <motion.div {...fadeUp} className="bg-surface border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Awards</h3>
              <div className="space-y-2">
                {awards.map((a, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-primary text-sm mt-0.5">*</span>
                    <p className="text-sm text-muted-foreground">{a}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
