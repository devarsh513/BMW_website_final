import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Battery, Cpu, Shield, Zap, Gauge, Eye } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import bmwInnovation from "@/assets/bmw-innovation.jpg";
import bmwElectric from "@/assets/bmw-electric.jpg";

const innovations = [
  {
    icon: Battery,
    title: "eDrive Technology",
    description: "Fifth-generation BMW eDrive combines a high-voltage battery, electric motor, and power electronics into a single housing — maximizing efficiency and delivering instant torque.",
  },
  {
    icon: Cpu,
    title: "iDrive 8.5",
    description: "The latest BMW Operating System features a curved display, natural voice interaction, and over-the-air updates that keep your BMW at the cutting edge.",
  },
  {
    icon: Shield,
    title: "Driving Assistant Professional",
    description: "Level 2+ autonomous driving with highway assistant, active lane keeping, and automatic emergency braking — because safety and technology go hand in hand.",
  },
  {
    icon: Zap,
    title: "800V Architecture",
    description: "Next-generation charging technology enables up to 350kW DC fast charging — adding 100 miles of range in under 10 minutes.",
  },
  {
    icon: Gauge,
    title: "M Performance",
    description: "Track-bred engineering for the road. Adaptive M suspension, M Sport differential, and engine tuning that delivers raw power with precision control.",
  },
  {
    icon: Eye,
    title: "Augmented Reality HUD",
    description: "A full-color head-up display projects navigation, speed, and safety alerts directly into your line of sight — keeping your eyes where they belong.",
  },
];

const Innovation = () => {
  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-end pb-20">
        <div className="absolute inset-0">
          <img src={bmwInnovation} alt="BMW Innovation" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-primary">
              Innovation & Technology
            </p>
            <h1 className="heading-display mb-6 max-w-3xl text-foreground">
              Engineering
              <br />
              <span className="text-gradient-blue">the Future.</span>
            </h1>
            <p className="body-large max-w-xl text-muted-foreground">
              From electric powertrains to autonomous driving, BMW is pioneering technologies that redefine what a car can be.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding border-b border-border">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
          <AnimatedCounter end={15} suffix="B+" prefix="€" label="R&D Investment" />
          <AnimatedCounter end={6000} suffix="+" label="Patents Filed" />
          <AnimatedCounter end={13} label="Electric Models" />
          <AnimatedCounter end={2030} label="50% Electric Target" />
        </div>
      </section>

      {/* Tech Grid */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">
              Core Technologies
            </p>
            <h2 className="heading-section text-foreground">
              Driving Progress
              <br />
              Forward
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {innovations.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group rounded-lg border border-border bg-card p-8 transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_40px_hsla(214,80%,47%,0.06)]"
              >
                <item.icon size={28} className="mb-5 text-primary transition-transform duration-500 group-hover:scale-110" />
                <h3 className="mb-3 text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Electric section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={bmwElectric} alt="BMW Electric" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-background/60" />
        </div>
        <div className="section-padding relative z-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">
                  BMW i
                </p>
                <h2 className="heading-section mb-6 text-foreground">
                  Born Electric.
                  <br />
                  Purely BMW.
                </h2>
                <p className="body-large mb-8 text-muted-foreground">
                  BMW i isn't just about electric mobility — it's about redefining luxury for a sustainable future. Every detail is designed with purpose, from the sustainably sourced materials to the exhilarating performance.
                </p>
                <Link
                  to="/models"
                  className="inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:opacity-90"
                >
                  Explore Electric Models <ArrowRight size={16} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
              >
                {[
                  { step: "01", title: "Charge at Home", desc: "Level 2 charging delivers a full charge overnight." },
                  { step: "02", title: "DC Fast Charging", desc: "350kW charging adds 100 miles in 10 minutes." },
                  { step: "03", title: "Intelligent Range", desc: "AI-optimized routes maximize efficiency and range." },
                ].map((item, i) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="glass flex gap-5 rounded-lg p-6"
                  >
                    <span className="text-2xl font-bold text-primary">{item.step}</span>
                    <div>
                      <h4 className="mb-1 font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-section mb-6 text-foreground">
              The Future Starts Now
            </h2>
            <p className="body-large mb-10 text-muted-foreground">
              Experience the next generation of BMW technology firsthand.
            </p>
            <Link
              to="/models"
              className="inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:opacity-90"
            >
              Explore All Models <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Innovation;
