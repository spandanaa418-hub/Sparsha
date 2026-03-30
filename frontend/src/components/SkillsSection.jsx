import { motion } from "framer-motion";
import { Database, Cloud, TestTube, ChartBar, Robot, Wrench } from "@phosphor-icons/react";

const skillCategories = [
  {
    title: "Data & ETL",
    icon: Database,
    skills: [
      { name: "SQL Server", level: 95 },
      { name: "Azure Data Factory", level: 90 },
      { name: "Databricks", level: 85 },
      { name: "MySQL", level: 88 },
    ],
  },
  {
    title: "Test & TDM",
    icon: TestTube,
    skills: [
      { name: "CA TDM", level: 92 },
      { name: "IBM Optim", level: 90 },
      { name: "HP ALM", level: 88 },
      { name: "ETL Testing", level: 95 },
    ],
  },
  {
    title: "Cloud & Platforms",
    icon: Cloud,
    skills: [
      { name: "Azure Databricks", level: 85 },
      { name: "Windows/Unix/Linux", level: 82 },
      { name: "Jira / ADO", level: 90 },
      { name: "AutoSys", level: 78 },
    ],
  },
  {
    title: "Reporting & BI",
    icon: ChartBar,
    skills: [
      { name: "Power BI", level: 82 },
      { name: "IBM Cognos", level: 85 },
      { name: "Data Visualization", level: 80 },
      { name: "Dashboard Design", level: 78 },
    ],
  },
  {
    title: "AI & Automation",
    icon: Robot,
    skills: [
      { name: "Prompt Engineering", level: 85 },
      { name: "AI Test Generation", level: 80 },
      { name: "n8n / Make", level: 75 },
      { name: "Workflow Automation", level: 82 },
    ],
  },
  {
    title: "Soft Skills",
    icon: Wrench,
    skills: [
      { name: "Team Leadership", level: 92 },
      { name: "Client Communication", level: 90 },
      { name: "Agile / Scrum", level: 88 },
      { name: "Stakeholder Mgmt", level: 85 },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" data-testid="skills-section" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-2">03 /</p>
          <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">Skills & Tools</h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg">
            Organized by domain. Every skill here is battle-tested across enterprise projects.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                data-testid="skill-category-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border border-border p-5 bg-surface hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-wider font-mono">{cat.title}</h3>
                </div>
                <div className="space-y-3">
                  {cat.skills.map(skill => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-foreground">{skill.name}</span>
                        <span className="text-[10px] font-mono text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
