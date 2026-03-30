import { useState } from "react";
import { motion } from "framer-motion";
import { MagnifyingGlass, ArrowUpRight, WhatsappLogo, Brain, Robot, ChartLineUp, Terminal } from "@phosphor-icons/react";

const WHATSAPP_NUMBER = "919535617543";

const aiTopics = [
  {
    title: "Generative AI",
    description: "Exploring the world of generative models that can create text, images, code, and more. From GPT architectures to diffusion models.",
    link: "https://www.coursera.org/learn/generative-ai-with-llms",
    icon: Robot,
    tags: ["LLMs", "GPT", "Diffusion"],
  },
  {
    title: "Machine Learning Basics",
    description: "Foundation of supervised and unsupervised learning, model evaluation, feature engineering, and practical ML workflows.",
    link: "https://www.coursera.org/learn/machine-learning",
    icon: Brain,
    tags: ["Supervised", "Unsupervised", "Models"],
  },
  {
    title: "Prompt Engineering",
    description: "Mastering the art of crafting effective prompts for AI models. Techniques like chain-of-thought, few-shot learning, and system prompts.",
    link: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/",
    icon: Terminal,
    tags: ["Prompts", "CoT", "Few-shot"],
  },
  {
    title: "Data Analytics with AI",
    description: "Leveraging AI tools for data analysis, visualization, and insights. Power BI integration, automated reporting, and predictive analytics.",
    link: "https://www.coursera.org/professional-certificates/google-data-analytics",
    icon: ChartLineUp,
    tags: ["Analytics", "Power BI", "Insights"],
  },
  {
    title: "ETL Workflow Automation",
    description: "Created ETL workflows using AI-powered tools including Lovable AI. Automated data pipeline testing and validation.",
    link: "https://active-policy-insight.lovable.app",
    icon: ChartLineUp,
    tags: ["ETL", "Azure ADF", "Automation"],
  },
  {
    title: "AI-Driven Test Cases",
    description: "Generated AI-driven test cases using GitHub Copilot from Jira user stories. Automated test data creation and validation.",
    link: "https://github.com/features/copilot",
    icon: Robot,
    tags: ["Copilot", "Testing", "Jira"],
  },
  {
    title: "Chatbot Development",
    description: "Built Pharma Inventory Chatbot using n8n workflow automation. Integrated natural language processing for inventory queries.",
    link: "https://sparsha.app.n8n.cloud/webhook/c036c103-66e4-4754-8ffb-068d030fd57a/chat",
    icon: Brain,
    tags: ["n8n", "NLP", "Chatbot"],
  },
  {
    title: "Workflow Automation",
    description: "Automated email workflows with Make (formerly Integromat) for sending and responding to emails using AI capabilities.",
    link: "https://www.make.com/",
    icon: Terminal,
    tags: ["Make", "Email", "Automation"],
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
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-3">Knowledge</p>
          <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">AI Topics I Learned</h2>
          <p className="text-base text-muted-foreground mt-3 max-w-xl">
            Part of the AI Accelerator program from Be10x. Expert in Prompt Engineering with hands-on project experience.
          </p>
        </motion.div>

        {/* Search */}
        <div className="mt-10 relative max-w-md">
          <MagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            data-testid="ai-search-input"
            type="text"
            placeholder="Search AI topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface border border-border text-foreground text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Topic Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((topic, i) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={topic.title}
                data-testid="ai-topic-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group bg-surface border border-border p-6 hover:border-primary transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-primary/10 text-primary">
                    <Icon size={24} />
                  </div>
                  <a
                    href={topic.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
                <h4 className="text-base font-bold text-foreground mb-2">{topic.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{topic.description}</p>
                <div className="flex flex-wrap gap-2">
                  {topic.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 border border-border text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 text-center py-12 border border-dashed border-border">
            <p className="text-muted-foreground text-sm">No topics match your search.</p>
          </div>
        )}

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-surface border border-border p-8 md:p-12 text-center"
        >
          <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
            Interested in learning more?
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            Let's connect and discuss AI, data engineering, and more.
          </p>
          <button
            onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white text-sm font-semibold hover:bg-[#20BD5A] transition-colors cursor-pointer"
          >
            <WhatsappLogo size={20} weight="fill" />
            Connect with me on WhatsApp
          </button>
        </motion.div>
      </div>
    </section>
  );
}
