import { motion } from "framer-motion";
import { ArrowDown, Eye, EnvelopeSimple } from "@phosphor-icons/react";

const PROFILE_IMAGE = "https://customer-assets.emergentagent.com/job_spandana-portfolio-1/artifacts/y508hbym_Sachin%20Photo.png";

export default function HeroSection() {
  return (
    <section id="home" data-testid="hero-section" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="max-w-6xl mx-auto px-6 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-primary/30 bg-primary/5 mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-mono tracking-wider text-primary uppercase">Open to opportunities</span>
              </div>

              <h1 data-testid="hero-title" className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-black text-foreground leading-[1.05]">
                Senior ETL & TDM<br />
                <span className="text-primary">Test Lead</span> &<br />
                AI Enthusiast
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              I help enterprises deliver <strong className="text-foreground">error-free data migrations</strong> and build{" "}
              <strong className="text-foreground">AI-driven test automation</strong> that cuts manual effort by 40%.
              14+ years across banking, FMCG, and healthcare.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <button
                data-testid="view-projects-btn"
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                <Eye size={17} />
                View Projects
              </button>
              <button
                data-testid="contact-me-btn"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground text-sm font-semibold hover:bg-primary hover:text-white hover:border-primary transition-colors"
              >
                <EnvelopeSimple size={17} />
                Contact Me
              </button>
            </motion.div>

            {/* Impact metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex gap-10 pt-6 border-t border-border/50 mt-2"
            >
              {[
                { num: "14+", label: "Years" },
                { num: "40%", label: "Efficiency Gain" },
                { num: "25%", label: "Defect Reduction" },
                { num: "7+", label: "Awards" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-black text-foreground">{s.num}</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Photo */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative max-w-xs mx-auto lg:max-w-sm">
              <div className="aspect-square overflow-hidden border-2 border-border">
                <img src={PROFILE_IMAGE} alt="Sachin Rao K" className="w-full h-full object-cover object-top" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-surface border border-border px-4 py-3 shadow-lg">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Currently at</p>
                <p className="text-sm font-bold text-foreground">Wipro Limited</p>
                <p className="text-xs text-primary font-mono">Team Lead</p>
              </div>
              {/* Award badge */}
              <div className="absolute -top-3 -left-3 bg-primary text-white px-3 py-1.5 shadow-lg">
                <p className="text-[10px] font-mono uppercase tracking-wider font-bold">Wall of Fame VP</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={20} className="text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  );
}
