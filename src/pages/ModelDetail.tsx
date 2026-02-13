import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Zap, Gauge, Timer, Car } from "lucide-react";
import { models } from "@/data/models";
import AnimatedCounter from "@/components/AnimatedCounter";

const ModelDetail = () => {
  const { id } = useParams();
  const model = models.find((m) => m.id === id);

  if (!model) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="heading-section mb-4 text-foreground">Model Not Found</h1>
          <Link to="/models" className="text-primary hover:underline">
            ← Back to Models
          </Link>
        </div>
      </div>
    );
  }

  const specs = [
    { icon: Gauge, label: "Power", value: model.power },
    { icon: Timer, label: "0-60 mph", value: model.acceleration.replace(" 0-60 mph", "") },
    { icon: Car, label: "Top Speed", value: model.top_speed },
    { icon: Zap, label: "Engine", value: model.engine },
  ];

  const detailSpecs = [
    { label: "Drivetrain", value: model.specs.drivetrain },
    { label: "Transmission", value: model.specs.transmission },
    { label: "Fuel Type", value: model.specs.fuelType },
    { label: "Seating", value: `${model.specs.seating} passengers` },
    { label: "Cargo Space", value: model.specs.cargo },
    { label: "Curb Weight", value: model.specs.weight },
  ];

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative min-h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={model.image}
            alt={model.model_name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>

        <div className="relative z-10 flex min-h-[70vh] flex-col justify-end pb-16 pt-28">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Link
                to="/models"
                className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft size={16} /> All Models
              </Link>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-primary">
                  {model.category}
                </span>
                {model.electric && (
                  <span className="flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">
                    <Zap size={12} /> Electric
                  </span>
                )}
              </div>

              <h1 className="heading-display mt-3 text-foreground">{model.model_name}</h1>
              <p className="body-large mt-4 max-w-2xl text-muted-foreground">
                {model.description}
              </p>
              <p className="mt-6 text-2xl font-bold text-foreground">{model.price_range}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {specs.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <spec.icon size={24} className="mx-auto mb-3 text-primary" />
                <p className="text-xl font-bold text-foreground md:text-2xl">{spec.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{spec.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Counters */}
      <section className="section-padding border-b border-border">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">Performance</p>
            <h2 className="heading-section mb-12 text-foreground">Built for Excellence</h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
            <AnimatedCounter end={model.power_value} suffix=" hp" label="Horsepower" />
            <AnimatedCounter
              end={parseFloat(model.acceleration)}
              suffix="s"
              label="0-60 mph"
            />
            <AnimatedCounter
              end={parseInt(model.top_speed)}
              suffix=" mph"
              label="Top Speed"
            />
          </div>
        </div>
      </section>

      {/* Detailed Specs */}
      <section className="section-padding border-b border-border">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">Specifications</p>
            <h2 className="heading-section mb-12 text-foreground">Technical Details</h2>
          </motion.div>

          <div className="grid gap-0 md:grid-cols-2">
            {detailSpecs.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex items-center justify-between border-b border-border px-2 py-5"
              >
                <span className="text-sm uppercase tracking-wider text-muted-foreground">{spec.label}</span>
                <span className="text-sm font-semibold text-foreground">{spec.value}</span>
              </motion.div>
            ))}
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
              Experience the {model.model_name}
            </h2>
            <p className="body-large mb-10 text-muted-foreground">
              Schedule a test drive and discover what makes this BMW extraordinary.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:opacity-90">
                Book Test Drive <ArrowRight size={16} />
              </button>
              <button className="inline-flex items-center gap-3 border border-foreground/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-all duration-300 hover:border-primary hover:text-primary">
                Configure & Price
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ModelDetail;
