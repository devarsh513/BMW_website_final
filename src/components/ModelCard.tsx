import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import type { BMWModel } from "@/data/models";
import { convertUsdToInr, formatInr } from "@/lib/currency";

interface ModelCardProps {
  model: BMWModel;
  index?: number;
}

const ModelCard = ({ model, index = 0 }: ModelCardProps) => {
  const startingPrice = formatInr(convertUsdToInr(model.price_value));

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/models/${model.id}`}
        className="group block overflow-hidden rounded-lg border border-border bg-card transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_40px_hsla(214,80%,47%,0.08)]"
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={model.image}
            alt={model.model_name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          {model.electric && (
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 backdrop-blur-sm">
              <Zap size={12} className="text-primary" />
              <span className="text-xs font-medium text-primary">Electric</span>
            </div>
          )}
          <div className="absolute bottom-4 right-4 rounded-full bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground shadow-sm backdrop-blur">
            Gallery
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="mb-1 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
            {model.category}
          </p>
          <h3 className="mb-3 text-xl font-bold text-foreground">{model.model_name}</h3>

          <div className="mb-4 flex gap-6">
            <div>
              <p className="text-xs text-muted-foreground">Power</p>
              <p className="text-sm font-semibold text-foreground">{model.power}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">0-60 mph</p>
              <p className="text-sm font-semibold text-foreground">{model.acceleration.replace(" 0-60 mph", "")}</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">From {startingPrice}</p>
            <div className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Explore <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ModelCard;
