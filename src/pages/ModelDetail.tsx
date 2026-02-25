import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Zap, Gauge, Timer, Car } from "lucide-react";
import { models } from "@/data/models";
import AnimatedCounter from "@/components/AnimatedCounter";
import Model3DViewer from "@/components/Model3DViewer";
import { getConfiguratorOptions } from "@/lib/configurator";
import { convertUsdToInr, formatInr, formatUsdRangeAsInr } from "@/lib/currency";

const ModelDetail = () => {
  const { id } = useParams();
  const model = models.find((m) => m.id === id);
  const view: "exterior" = "exterior";
  const [selectedMode, setSelectedMode] = useState<"comfort" | "sport" | "eco">("comfort");
  const [selectedExterior, setSelectedExterior] = useState(0);
  const [selectedRim, setSelectedRim] = useState(0);
  const [selectedInterior, setSelectedInterior] = useState(0);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  if (!model) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="heading-section mb-4 text-foreground">Model Not Found</h1>
          <Link to="/models" className="text-primary hover:underline">
            {"<-"} Back to Models
          </Link>
        </div>
      </div>
    );
  }

  const config = useMemo(() => getConfiguratorOptions(model), [model]);

  useEffect(() => {
    setSelectedExterior(0);
    setSelectedRim(0);
    setSelectedInterior(0);
    setSelectedAddOns([]);
  }, [model.id]);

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

  const estimatedFinance = useMemo(() => {
    const basePrice = convertUsdToInr(model.price_value);
    const downPayment = basePrice * 0.1;
    const financedAmount = basePrice - downPayment;
    const termMonths = 60;
    const annualRate = model.electric ? 0.029 : 0.034;
    const monthlyRate = annualRate / 12;
    const monthlyPayment =
      (financedAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths));

    return {
      downPayment: Math.round(downPayment),
      monthlyPayment: Math.round(monthlyPayment),
      termMonths,
      apr: (annualRate * 100).toFixed(1),
    };
  }, [model]);

  const selectedExteriorOption = config.exteriorColors[selectedExterior];
  const selectedRimOption = config.wheelRims[selectedRim];
  const selectedInteriorOption = config.interiorColors[selectedInterior];
  const selectedAddOnOptions = config.addOns.filter((option) => selectedAddOns.includes(option.name));

  const configuredTotalInr = useMemo(() => {
    const configuredUsd =
      model.price_value +
      selectedExteriorOption.priceUsd +
      selectedRimOption.priceUsd +
      selectedInteriorOption.priceUsd +
      selectedAddOnOptions.reduce((sum, option) => sum + option.priceUsd, 0);
    return convertUsdToInr(configuredUsd);
  }, [model, selectedExteriorOption, selectedRimOption, selectedInteriorOption, selectedAddOnOptions]);

  const toggleAddOn = (name: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  };

  return (
    <div className="page-enter">
      <section className="relative min-h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={model.image} alt={model.model_name} className="h-full w-full object-cover" />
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
              <p className="body-large mt-4 max-w-2xl text-muted-foreground">{model.description}</p>
              <p className="mt-6 text-2xl font-bold text-foreground">{formatUsdRangeAsInr(model.price_range)}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-start">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">
                3D Experience
              </p>
              <h2 className="heading-section mb-2 text-foreground">Explore the {model.model_name}</h2>
              <p className="body text-sm text-muted-foreground">
                Rotate, zoom and inspect the{" "}
                <span className="font-semibold text-foreground">exterior</span> of this BMW in an immersive 3D environment.
              </p>
            </motion.div>

            <div className="mt-8">
              <Model3DViewer model={model} view={view} />
            </div>
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-border bg-card/80 p-6 shadow-sm">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Quick Highlights
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">Dynamic lighting</span> to showcase key design lines.
              </li>
              <li>
                A clean cinematic camera setup focused on{" "}
                <span className="font-semibold text-foreground">exterior</span> design detail.
              </li>
              <li>Customizable paint, wheels, and interior for every model.</li>
            </ul>
          </div>
        </div>
      </section>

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
            <AnimatedCounter end={parseFloat(model.acceleration)} suffix="s" label="0-60 mph" />
            <AnimatedCounter end={parseInt(model.top_speed)} suffix=" mph" label="Top Speed" />
          </div>
        </div>
      </section>

      <section className="section-padding border-b border-border bg-muted/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-start">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">
                Driving Experience
              </p>
              <h2 className="heading-section mb-4 text-foreground">Tailored to how you drive</h2>
              <p className="body text-sm text-muted-foreground">
                Switch between drive modes to see how {model.model_name} balances comfort, efficiency, and performance for everyday commutes or spirited drives.
              </p>
            </motion.div>

            <div className="mt-6 inline-flex rounded-full border border-border bg-background/60 p-1 text-xs font-medium uppercase tracking-[0.15em]">
              <button
                type="button"
                onClick={() => setSelectedMode("comfort")}
                className={`rounded-full px-5 py-2 transition-all ${
                  selectedMode === "comfort"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Comfort
              </button>
              <button
                type="button"
                onClick={() => setSelectedMode("sport")}
                className={`rounded-full px-5 py-2 transition-all ${
                  selectedMode === "sport"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Sport
              </button>
              <button
                type="button"
                onClick={() => setSelectedMode("eco")}
                className={`rounded-full px-5 py-2 transition-all ${
                  selectedMode === "eco"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Eco
              </button>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className={`rounded-2xl border p-4 text-sm transition-all ${selectedMode === "comfort" ? "border-primary bg-background/80" : "border-border"}`}>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Comfort</p>
                <p className="font-semibold text-foreground">Balanced & refined</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Ideal for daily driving with a smooth suspension setup and relaxed steering feel.
                </p>
              </div>
              <div className={`rounded-2xl border p-4 text-sm transition-all ${selectedMode === "sport" ? "border-primary bg-background/80" : "border-border"}`}>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Sport</p>
                <p className="font-semibold text-foreground">Sharpened response</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Tighter steering, quicker throttle response and a more dynamic character.
                </p>
              </div>
              <div className={`rounded-2xl border p-4 text-sm transition-all ${selectedMode === "eco" ? "border-primary bg-background/80" : "border-border"}`}>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Eco</p>
                <p className="font-semibold text-foreground">Maximum efficiency</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Optimizes power delivery and climate control to help you go farther on every trip.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-border bg-card/90 p-6 shadow-sm">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Smart Finance Estimate
            </p>
            <p className="mb-4 text-sm text-muted-foreground">
              A simple estimate to understand what <span className="font-semibold text-foreground">{model.model_name}</span> could cost per month.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Estimated monthly</span>
                <span className="text-lg font-semibold text-foreground">{formatInr(estimatedFinance.monthlyPayment)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Down payment (10%)</span>
                <span>{formatInr(estimatedFinance.downPayment)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Term</span>
                <span>{estimatedFinance.termMonths} months</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Estimated APR</span>
                <span>{estimatedFinance.apr}%</span>
              </div>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
              This is a conceptual estimate for the experience only and does not represent an actual financing offer.
            </p>
          </div>
        </div>
      </section>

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

      <section id="configurator" className="section-padding border-b border-border bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">Configure Your BMW</p>
            <h2 className="heading-section mb-4 text-foreground">Personalize Every Detail</h2>
            <p className="body mb-10 max-w-2xl text-sm text-muted-foreground">
              Choose your exterior paint, wheel rims, interior finish, and optional packages. Pricing updates instantly in Indian Rupees.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6 rounded-2xl border border-border bg-card p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Exterior Color</label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {config.exteriorColors.map((option, index) => (
                    <button
                      key={option.name}
                      type="button"
                      onClick={() => setSelectedExterior(index)}
                      className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-all ${
                        selectedExterior === index ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="h-4 w-4 rounded-full border border-border" style={{ backgroundColor: option.hex }} />
                        <span className="text-sm text-foreground">{option.name}</span>
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {option.priceUsd === 0 ? "Included" : `+${formatInr(convertUsdToInr(option.priceUsd))}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="rims">
                  Wheel Rims
                </label>
                <select
                  id="rims"
                  value={selectedRim}
                  onChange={(event) => setSelectedRim(Number(event.target.value))}
                  className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                >
                  {config.wheelRims.map((rim, index) => (
                    <option key={rim.name} value={index}>
                      {rim.name} ({rim.size}) {rim.priceUsd > 0 ? `- +${formatInr(convertUsdToInr(rim.priceUsd))}` : "- Included"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground" htmlFor="interior">
                  Interior Color
                </label>
                <select
                  id="interior"
                  value={selectedInterior}
                  onChange={(event) => setSelectedInterior(Number(event.target.value))}
                  className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                >
                  {config.interiorColors.map((interior, index) => (
                    <option key={interior.name} value={index}>
                      {interior.name} ({interior.trim}) {interior.priceUsd > 0 ? `- +${formatInr(convertUsdToInr(interior.priceUsd))}` : "- Included"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-foreground">Optional Packages</p>
                <div className="space-y-2">
                  {config.addOns.map((addOn) => (
                    <label
                      key={addOn.name}
                      className="flex cursor-pointer items-center justify-between rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground"
                    >
                      <span>{addOn.name}</span>
                      <span className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground">+{formatInr(convertUsdToInr(addOn.priceUsd))}</span>
                        <input
                          type="checkbox"
                          checked={selectedAddOns.includes(addOn.name)}
                          onChange={() => toggleAddOn(addOn.name)}
                        />
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Pricing Summary</p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Base Price</span>
                  <span>{formatInr(convertUsdToInr(model.price_value))}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Exterior: {selectedExteriorOption.name}</span>
                  <span>{selectedExteriorOption.priceUsd === 0 ? "Included" : `+${formatInr(convertUsdToInr(selectedExteriorOption.priceUsd))}`}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Rims: {selectedRimOption.name}</span>
                  <span>{selectedRimOption.priceUsd === 0 ? "Included" : `+${formatInr(convertUsdToInr(selectedRimOption.priceUsd))}`}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Interior: {selectedInteriorOption.name}</span>
                  <span>{selectedInteriorOption.priceUsd === 0 ? "Included" : `+${formatInr(convertUsdToInr(selectedInteriorOption.priceUsd))}`}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Packages</span>
                  <span>
                    {selectedAddOnOptions.length === 0
                      ? "None"
                      : `+${formatInr(
                          convertUsdToInr(
                            selectedAddOnOptions.reduce((sum, option) => sum + option.priceUsd, 0),
                          ),
                        )}`}
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-border pt-5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Estimated On-Road Price</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{formatInr(configuredTotalInr)}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Indicative configured price only. Final dealer quote may vary by city and taxes.
                </p>
              </div>

              <Link
                to={`/test-drive?model=${model.id}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                Book This Configuration <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-section mb-6 text-foreground">Experience the {model.model_name}</h2>
            <p className="body-large mb-10 text-muted-foreground">
              Schedule a test drive and discover what makes this BMW extraordinary.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to={`/test-drive?model=${model.id}`}
                className="inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:opacity-90"
              >
                Book Test Drive <ArrowRight size={16} />
              </Link>
              <a
                href="#configurator"
                className="inline-flex items-center gap-3 border border-foreground/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
              >
                Configure & Price
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ModelDetail;

