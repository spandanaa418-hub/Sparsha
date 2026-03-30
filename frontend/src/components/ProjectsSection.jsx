import { motion } from "framer-motion";
import { ArrowUpRight, GithubLogo, Globe } from "@phosphor-icons/react";

const projects = [
  {
    title: "ETL Testing — Healthcare / FMCG",
    description: "Led end-to-end ETL test strategy using ADF, Databricks, and SQL Server. Generated AI-driven test cases from Jira stories, validated across production, staging, and landing environments.",
    tech: ["Azure Data Factory", "Databricks", "SQL Server", "ADO", "AutoSys"],
    impact: "25% defect reduction, 40% less manual test design",
    period: "Apr 2020 - Present",
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    title: "ETL Workflow — Data Lineage Tool",
    description: "Built an AI-powered ETL workflow application using Lovable AI for comprehensive data lineage tracking and visualization across pipelines.",
    tech: ["Lovable AI", "React", "Data Lineage", "Workflow"],
    impact: "Automated data lineage tracking across complex pipelines",
    period: "2026",
    liveUrl: "https://active-policy-insight.lovable.app",
    githubUrl: null,
    featured: true,
  },
  {
    title: "Pharma Inventory Chatbot",
    description: "Created an intelligent chatbot for pharmaceutical inventory management using n8n workflow automation with natural language processing capabilities.",
    tech: ["n8n", "NLP", "Chatbot", "API Integration"],
    impact: "Real-time inventory queries via conversational interface",
    period: "2026",
    liveUrl: "https://sparsha.app.n8n.cloud/webhook/c036c103-66e4-4754-8ffb-068d030fd57a/chat",
    githubUrl: null,
    featured: true,
  },
  {
    title: "Test Data Management (CA TDM)",
    description: "Implemented two fresh TDM applications from scratch — project setup, subset creation, data pool configuration, and production deployment with ongoing support.",
    tech: ["CA TDM", "SQL", "Data Masking", "Test Data"],
    impact: "30% reduction in environment-related defects & rework",
    period: "Jul 2018 - Apr 2020",
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
  {
    title: "Data Growth & Retirement — NAB",
    description: "Architected IBM Optim-based data archival and application retirement for NAB Australia. Preserved 100% data integrity with archive-based reporting UI.",
    tech: ["IBM Optim", "SQL", "Cognos", "Data Archival"],
    impact: "100% data integrity, 40% faster query responses",
    period: "Jul 2016 - May 2018",
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" data-testid="projects-section" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-2">04 /</p>
          <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">Featured Projects</h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg">
            Key projects with real business impact and measurable outcomes.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              data-testid="project-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`border border-border p-6 bg-background hover:border-primary/40 transition-all duration-300 group flex flex-col ${
                proj.featured ? "md:col-span-1" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{proj.period}</span>
                <div className="flex gap-1.5">
                  {proj.liveUrl && (
                    <button
                      onClick={() => window.open(proj.liveUrl, '_blank', 'noopener,noreferrer')}
                      className="p-1.5 border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer"
                      title="Live Demo"
                    >
                      <Globe size={14} />
                    </button>
                  )}
                  {proj.githubUrl && (
                    <button
                      onClick={() => window.open(proj.githubUrl, '_blank', 'noopener,noreferrer')}
                      className="p-1.5 border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer"
                      title="GitHub"
                    >
                      <GithubLogo size={14} />
                    </button>
                  )}
                </div>
              </div>

              <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{proj.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{proj.description}</p>

              {/* Impact */}
              <div className="flex items-center gap-1.5 mb-4 px-2.5 py-1.5 bg-primary/5 border border-primary/10">
                <ArrowUpRight size={12} className="text-primary flex-shrink-0" />
                <span className="text-xs font-mono text-primary">{proj.impact}</span>
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5">
                {proj.tech.map(t => (
                  <span key={t} className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 border border-border text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
