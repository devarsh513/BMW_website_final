import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { models } from "@/data/models";
import ModelCard from "@/components/ModelCard";
import AnimatedCounter from "@/components/AnimatedCounter";
import heroBmw from "@/assets/hero-bmw.jpg";
import bmwElectric from "@/assets/bmw-electric.jpg";

const Index = () => {
  const featured = models.filter((m) => m.featured);

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative flex min-h-screen items-end pb-20">
        <div className="absolute inset-0">
          <img src={heroBmw} alt="BMW Hero" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              The Ultimate Driving Machine
            </p>
            <h1 className="heading-display mb-6 max-w-3xl text-foreground">
              Designed for
              <br />
              <span className="text-gradient-blue">those who drive.</span>
            </h1>
            <p className="body-large mb-10 max-w-xl text-muted-foreground">
              Experience precision engineering, breathtaking performance, and luxury that moves you - in every sense.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/models"
                className="inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:opacity-90"
              >
                Explore Models <ArrowRight size={16} />
              </Link>
              <Link
                to="/test-drive"
                className="inline-flex items-center gap-3 border border-foreground/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
              >
                Book Test Drive
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-16 flex justify-center"
          >
            <ChevronDown size={24} className="animate-bounce text-muted-foreground" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding border-b border-border">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
          <AnimatedCounter end={107} suffix="+" label="Years of Innovation" />
          <AnimatedCounter end={2} suffix="M+" label="Cars Sold Yearly" />
          <AnimatedCounter end={31} label="Production Plants" />
          <AnimatedCounter end={140} suffix="+" label="Countries" />
        </div>
      </section>

      {/* Featured Models */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">
                Featured Collection
              </p>
              <h2 className="heading-section text-foreground">
                Explore Our
                <br />
                Finest Models
              </h2>
            </div>
            <Link
              to="/models"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              View All Models <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 3).map((model, i) => (
              <ModelCard key={model.id} model={model} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Electric Future */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={bmwElectric} alt="BMW Electric" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-background/70" />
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
                  The Future Is Electric
                </p>
                <h2 className="heading-section mb-6 text-foreground">
                  Zero Emissions.
                  <br />
                  Pure Driving Pleasure.
                </h2>
                <p className="body-large mb-8 text-muted-foreground">
                  BMW's electric lineup delivers instantaneous torque, whisper-quiet luxury, and over 300 miles of range - without compromising the driving dynamics you love.
                </p>
                <Link
                  to="/innovation"
                  className="inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:opacity-90"
                >
                  Discover Innovation <ArrowRight size={16} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-2 gap-6"
              >
                {[
                  { value: "300+", label: "Miles Range" },
                  { value: "4.4s", label: "0-60 mph" },
                  { value: "516", label: "Horsepower" },
                  { value: "100%", label: "Electric" },
                ].map((stat) => (
                  <div key={stat.label} className="glass rounded-lg p-6 text-center">
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{stat.label}</p>
                  </div>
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
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-section mb-6 text-foreground">
              Ready to Experience
              <br />
              the Extraordinary?
            </h2>
            <p className="body-large mb-10 text-muted-foreground">
              Schedule a personal consultation or test drive at your nearest BMW dealer.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/models"
                className="inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:opacity-90"
              >
                Configure Your BMW <ArrowRight size={16} />
              </Link>
              <Link
                to="/dealers"
                className="inline-flex items-center gap-3 border border-foreground/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
              >
                Find a Dealer
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
