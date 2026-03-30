import { useState } from "react";
import { motion } from "framer-motion";
import { WhatsappLogo, EnvelopeSimple, LinkedinLogo, GithubLogo, PaperPlaneTilt, MapPin, Phone } from "@phosphor-icons/react";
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
    <section id="contact" data-testid="contact-section" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-2">06 /</p>
          <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">Let's Work Together</h2>
          <p className="text-base text-muted-foreground mt-3 max-w-md mx-auto">
            Have a data challenge or looking for a test lead? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-5"
          >
            <button
              onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer')}
              className="w-full flex items-center gap-4 p-4 border border-border hover:border-[#25D366] transition-colors group cursor-pointer bg-background text-left"
            >
              <div className="p-2.5 bg-[#25D366]/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                <WhatsappLogo size={20} weight="fill" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">WhatsApp</p>
                <p className="text-xs text-muted-foreground">+91 9535617543</p>
              </div>
            </button>

            <a href="mailto:keyyursachrao@gmail.com" className="flex items-center gap-4 p-4 border border-border hover:border-primary transition-colors group bg-background">
              <div className="p-2.5 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <EnvelopeSimple size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Email</p>
                <p className="text-xs text-muted-foreground">keyyursachrao@gmail.com</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 border border-border bg-background">
              <div className="p-2.5 bg-primary/10 text-primary">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Phone</p>
                <p className="text-xs text-muted-foreground">+91 9535617543</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border border-border bg-background">
              <div className="p-2.5 bg-primary/10 text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Location</p>
                <p className="text-xs text-muted-foreground">Bangalore, India</p>
              </div>
            </div>

            <div data-testid="social-links" className="flex gap-3 pt-2">
              <button
                onClick={() => window.open("https://linkedin.com", '_blank', 'noopener,noreferrer')}
                className="p-3 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                <LinkedinLogo size={20} />
              </button>
              <button
                onClick={() => window.open("https://github.com", '_blank', 'noopener,noreferrer')}
                className="p-3 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                <GithubLogo size={20} />
              </button>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form data-testid="contact-form" onSubmit={handleSubmit} className="space-y-5 bg-background border border-border p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5 block">Name</label>
                  <input
                    data-testid="contact-name-input"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    required
                    className="w-full px-3.5 py-2.5 bg-surface border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5 block">Email</label>
                  <input
                    data-testid="contact-email-input"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                    className="w-full px-3.5 py-2.5 bg-surface border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5 block">Message</label>
                <textarea
                  data-testid="contact-message-input"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or challenge..."
                  rows={5}
                  required
                  className="w-full px-3.5 py-2.5 bg-surface border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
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
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <PaperPlaneTilt size={16} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs font-mono text-muted-foreground">
            Sachin Rao K &middot; Senior ETL & TDM Specialist
          </p>
          <p className="text-xs text-muted-foreground">
            B.E in Information Science &middot; KVGCE Sullia (VTU 2011)
          </p>
        </div>
      </div>
    </section>
  );
}
