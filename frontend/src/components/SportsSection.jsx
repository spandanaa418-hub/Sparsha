import { motion } from "framer-motion";
import { Barbell, Horse } from "@phosphor-icons/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const CHESS_IMAGE = "https://images.pexels.com/photos/11235990/pexels-photo-11235990.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const YOGA_IMAGE = "https://images.pexels.com/photos/3458199/pexels-photo-3458199.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const yogaCurriculum = [
  {
    semester: "Semester 1",
    subjects: [
      "Research Methodology",
      "Anatomy and Physiology",
      "Sanskrit Bhasha Vijnanam",
      "Yoga Philosophy",
      "Hatha Yoga Pradipika",
      "Yoga for Emotion Culturing",
      "Personality Development Practices",
      "Classical Yoga Practices",
    ],
  },
  {
    semester: "Semester 2",
    subjects: [
      "Pathophysiology",
      "Evidence-Based Yoga Therapy 1 & 2",
      "Patanjali Yoga Sutras",
      "Yoga Therapy Techniques",
      "Scientific Writing",
      "Advanced Yoga Techniques",
      "Health Promotion Techniques",
    ],
  },
  {
    semester: "Semester 3",
    subjects: [
      "Integrative Medicine Model",
      "Yogic Counselling",
      "Advanced Techniques",
      "Field Training in Yoga Therapy",
      "Panchakarma",
      "Hydrotherapy",
    ],
  },
  {
    semester: "Semester 4",
    subjects: [
      "Nutrition and Dietetics",
      "Biomechanics of Yogasanas",
      "Biostatistics",
      "Acupressure & Reflexology",
      "Physiotherapy",
      "Meditation, Pranayama, Japa",
      "Dissertation Project",
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function SportsSection() {
  return (
    <section id="sports" data-testid="sports-section" className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div {...fadeUp}>
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-3">Athletics</p>
          <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">Sports & Fitness</h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chess */}
          <motion.div
            data-testid="chess-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden border border-border group"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={CHESS_IMAGE}
                alt="Chess"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Horse size={24} className="text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Chess</h3>
              </div>
              <div className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono uppercase tracking-wider mb-3">
                VTU Level Competition
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Participated in VTU Level Chess Competition during engineering at KVGCE, Sullia. Chess has been a lifelong passion that sharpens strategic thinking and problem-solving abilities.
              </p>
            </div>
          </motion.div>

          {/* Yoga */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-border"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={YOGA_IMAGE}
                alt="Yoga & Fitness"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Barbell size={24} className="text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Yoga & Fitness Journey</h3>
              </div>
              <div className="inline-block px-3 py-1 border border-primary text-primary text-xs font-mono uppercase tracking-wider mb-3">
                MSc in Yoga Therapy
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                For those looking to accomplish MSc in Yoga Therapy, here are the detailed semester-wise curriculum from{" "}
                <button
                  onClick={() => window.open("https://www.svyasa.edu.in/master-of-science-in-yoga-therapy.php", "_blank", "noopener,noreferrer")}
                  className="text-primary hover:underline cursor-pointer"
                >
                  S-VYASA (Swami Vivekananda Yoga Anusandhana Samsthana)
                </button>.
              </p>

              {/* Curriculum Accordion */}
              <Accordion data-testid="yoga-accordion" type="single" collapsible className="w-full">
                {yogaCurriculum.map((sem, i) => (
                  <AccordionItem key={i} value={`sem-${i}`} className="border-border">
                    <AccordionTrigger className="text-sm font-semibold text-foreground hover:text-primary py-3">
                      {sem.semester}
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 py-2">
                        {sem.subjects.map((s, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
