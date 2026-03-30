import { motion } from "framer-motion";
import { WhatsappLogo, EnvelopeSimple } from "@phosphor-icons/react";

const WHATSAPP_NUMBER = "919535617543";
const PROFILE_IMAGE = "https://images.pexels.com/photos/4797690/pexels-photo-4797690.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

export default function HeroSection() {
  return (
    <section id="home" data-testid="hero-section" className="min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-4">
                Senior ETL & TDM Specialist
              </p>
              <h1 data-testid="hero-title" className="text-5xl md:text-6xl lg:text-7xl tracking-tighter font-black text-foreground leading-[0.95]">
                Welcome to<br />
                <span className="text-primary">Spandana</span><br />
                Dashboard
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              A Journey of My Professional, Personal & Learning Life. 13+ years of expertise in data migrations, ETL testing, and AI-driven solutions for financial and healthcare clients.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <button
                data-testid="whatsapp-cta"
                onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white text-sm font-semibold rounded-none hover:bg-[#20BD5A] transition-colors cursor-pointer"
              >
                <WhatsappLogo size={20} weight="fill" />
                Connect on WhatsApp
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm font-semibold rounded-none hover:bg-primary hover:text-white hover:border-primary transition-colors"
              >
                <EnvelopeSimple size={20} />
                Get in Touch
              </a>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-8 pt-4"
            >
              {[
                { num: "13+", label: "Years Experience" },
                { num: "3", label: "Companies" },
                { num: "6+", label: "Client Awards" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black text-foreground">{stat.num}</p>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              <img
                src={PROFILE_IMAGE}
                alt="Sachin Rao K"
                className="w-full h-full object-cover rounded-none"
              />
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-surface border border-border p-4 shadow-lg">
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Sachin Rao K</p>
                <p className="text-sm font-semibold text-foreground mt-1">B.E in Information Science</p>
                <p className="text-xs text-primary mt-1">Wipro Limited</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
