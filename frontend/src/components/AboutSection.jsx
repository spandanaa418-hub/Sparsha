import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" data-testid="about-section" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-2">01 /</p>
            <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">About Me</h2>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I'm a data engineering specialist who turns complex migration nightmares into smooth, validated pipelines.
              Over <strong className="text-foreground">14 years</strong>, I've led cross-functional teams at Wipro, Infosys, and Estuate,
              delivering zero-defect data migrations for some of the largest names in banking, healthcare, and FMCG.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              What sets me apart: I don't just test data — I bring <strong className="text-foreground">AI-driven automation</strong> to the process.
              From prompt-engineering test case generators to building chatbots and workflow automations, I bridge the gap between traditional data engineering and modern AI tooling.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Outside work, I'm an MSc in Yoga Therapy graduate, a chess competitor, and a lifelong learner exploring the edges of generative AI.
            </p>

            {/* Quick facts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
              {[
                { label: "Location", value: "Bangalore, IN" },
                { label: "Education", value: "B.E, ISE" },
                { label: "Languages", value: "EN, KN, HI" },
                { label: "Availability", value: "Immediate" },
              ].map(f => (
                <div key={f.label} className="border border-border p-3">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{f.label}</p>
                  <p className="text-sm font-semibold text-foreground mt-1">{f.value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
