import { useState } from "react";
import { motion } from "framer-motion";
import { WhatsappLogo, EnvelopeSimple, LinkedinLogo, GithubLogo, PaperPlaneTilt } from "@phosphor-icons/react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const WHATSAPP_NUMBER = "919535617543";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setStatus(null);
    try {
      const res = await axios.post(`${API}/contact`, form);
      setStatus({ type: "success", msg: res.data.message });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ type: "error", msg: "Failed to send message. Please try again." });
    }
    setLoading(false);
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-3">Connect</p>
            <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">Get in Touch</h2>
            <p className="text-base text-muted-foreground mt-4 leading-relaxed max-w-lg">
              Whether you want to discuss data engineering, AI, yoga therapy, or just say hello - I'd love to hear from you.
            </p>

            <div className="mt-10 space-y-6">
              <button
                onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer')}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="p-3 bg-[#25D366]/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                  <WhatsappLogo size={24} weight="fill" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-foreground">WhatsApp</p>
                  <p className="text-xs text-muted-foreground">+91 9535617543</p>
                </div>
              </button>

              <a href="mailto:keyyursachrao@gmail.com" className="flex items-center gap-4 group">
                <div className="p-3 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <EnvelopeSimple size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Email</p>
                  <p className="text-xs text-muted-foreground">keyyursachrao@gmail.com</p>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div data-testid="social-links" className="mt-10 flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <LinkedinLogo size={24} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <GithubLogo size={24} />
              </a>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form data-testid="contact-form" onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2 block">Name</label>
                <input
                  data-testid="contact-name-input"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 bg-surface border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2 block">Email</label>
                <input
                  data-testid="contact-email-input"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 bg-surface border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2 block">Message</label>
                <textarea
                  data-testid="contact-message-input"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Your message..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-surface border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              {status && (
                <div className={`p-3 text-sm font-mono ${status.type === "success" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                  {status.msg}
                </div>
              )}

              <button
                data-testid="submit-button"
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <PaperPlaneTilt size={18} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-mono text-muted-foreground">
            Sachin Rao K &middot; Spandana Dashboard
          </p>
          <p className="text-xs text-muted-foreground">
            Bangalore, India &middot; B.E in Information Science, KVGCE Sullia (VTU 2011)
          </p>
        </div>
      </div>
    </section>
  );
}
