import { useState } from "react";
import { motion } from "framer-motion";
import { MagnifyingGlass, ArrowUpRight, WhatsappLogo, Brain, Robot, ChartLineUp, Terminal } from "@phosphor-icons/react";

const WHATSAPP_NUMBER = "919535617543";

const aiTopics = [
  {
    title: "Generative AI",
    description: "Exploring generative models — GPT architectures, diffusion models, and practical enterprise applications.",
    link: "https://www.coursera.org/learn/generative-ai-with-llms",
    icon: Robot,
    tags: ["LLMs", "GPT", "Diffusion"],
  },
  {
    title: "Machine Learning Basics",
    description: "Foundation of supervised/unsupervised learning, model evaluation, and practical ML workflows.",
    link: "https://www.coursera.org/learn/machine-learning",
    icon: Brain,
    tags: ["Supervised", "Unsupervised"],
  },
  {
    title: "Prompt Engineering",
    description: "Crafting effective prompts — chain-of-thought, few-shot learning, and system prompt design.",
    link: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/",
    icon: Terminal,
    tags: ["Prompts", "CoT"],
  },
  {
    title: "Data Analytics with AI",
    description: "AI tools for analysis, Power BI integration, automated reporting, and predictive analytics.",
    link: "https://www.coursera.org/professional-certificates/google-data-analytics",
    icon: ChartLineUp,
    tags: ["Analytics", "Power BI"],
  },
  {
    title: "ETL Workflow Automation",
    description: "Created ETL workflows using Lovable AI for data lineage tracking and pipeline automation.",
    link: "https://active-policy-insight.lovable.app",
    icon: ChartLineUp,
    tags: ["ETL", "Automation"],
  },
  {
    title: "AI-Driven Test Cases",
    description: "Generated test cases using GitHub Copilot from Jira stories — implemented in client environment.",
    link: "https://github.com/features/copilot",
    icon: Robot,
    tags: ["Copilot", "Testing"],
  },
  {
    title: "Chatbot Development",
    description: "Built Pharma Inventory Chatbot using n8n with NLP for real-time inventory queries.",
    link: "https://sparsha.app.n8n.cloud/webhook/c036c103-66e4-4754-8ffb-068d030fd57a/chat",
    icon: Brain,
    tags: ["n8n", "NLP"],
  },
  {
    title: "Workflow Automation",
    description: "Automated email workflows with Make for intelligent send/response handling.",
    link: "https://eu1.make.com/public/shared-scenario/FRtBy8PsULS/integration-gmail",
    icon: Terminal,
    tags: ["Make", "Email"],
  },
];

export default function AILearningSection() {
  const [search, setSearch] = useState("");
  const filtered = aiTopics.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <section id="ai-learning" data-testid="ai-learning-section" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-2">05 /</p>
          <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">AI & Learning</h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg">
            Part of the AI Accelerator program from Be10x. Hands-on with prompt engineering, workflow automation, and chatbot development.
          </p>
        </motion.div>

        <div className="mt-8 relative max-w-sm">
          <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            data-testid="ai-search-input"
            type="text"
            placeholder="Search topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-surface border border-border text-foreground text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((topic, i) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={topic.title}
                data-testid="ai-topic-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group border border-border p-5 bg-surface hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-1.5 bg-primary/10 text-primary">
                    <Icon size={20} />
                  </div>
                  <button
                    onClick={() => window.open(topic.link, '_blank', 'noopener,noreferrer')}
                    className="p-1.5 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    <ArrowUpRight size={16} />
                  </button>
                </div>
                <h4 className="text-sm font-bold text-foreground mb-1.5">{topic.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">{topic.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {topic.tags.map((tag) => (
                    <span key={tag} className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 border border-border text-muted-foreground">{tag}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 text-center py-10 border border-dashed border-border">
            <p className="text-sm text-muted-foreground">No topics match your search.</p>
          </div>
        )}

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 border border-border p-8 text-center bg-surface"
        >
          <p className="text-lg font-bold text-foreground mb-2">Interested in learning more?</p>
          <p className="text-sm text-muted-foreground mb-5">Let's connect and discuss AI, data engineering, and more.</p>
          <button
            onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold hover:bg-[#20BD5A] transition-colors cursor-pointer"
          >
            <WhatsappLogo size={18} weight="fill" />
            Connect on WhatsApp
          </button>
        </motion.div>
      </div>
    </section>
  );
}
