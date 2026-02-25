import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { models } from "@/data/models";
import type { BMWModel } from "@/data/models";
import ModelCard from "@/components/ModelCard";

type Category = "All" | BMWModel["category"];
type SortBy = "name" | "price-asc" | "price-desc" | "power";

const Models = () => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(models.map((m) => m.category)));
    return ["All", ...unique] as Category[];
  }, []);

  const [category, setCategory] = useState<Category>("All");
  const [sortBy, setSortBy] = useState<SortBy>("name");

  const filtered = useMemo(() => {
    let result = category === "All" ? [...models] : models.filter((m) => m.category === category);
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price_value - b.price_value);
        break;
      case "price-desc":
        result.sort((a, b) => b.price_value - a.price_value);
        break;
      case "power":
        result.sort((a, b) => b.power_value - a.power_value);
        break;
      default:
        result.sort((a, b) => a.model_name.localeCompare(b.model_name));
    }
    return result;
  }, [category, sortBy]);

  return (
    <div className="page-enter pt-28">
      {/* Header */}
      <section className="section-padding pb-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">
              The Lineup
            </p>
            <h1 className="heading-display mb-6 text-foreground">All Models</h1>
            <p className="body-large max-w-2xl text-muted-foreground">
              From the iconic 3 Series to the groundbreaking iX, discover the BMW that matches your ambition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-8">
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-none border px-5 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-all duration-300 ${
                  category === cat
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="border border-border bg-background px-4 py-2 text-xs uppercase tracking-wider text-foreground outline-none focus:border-primary"
          >
            <option value="name">Sort by Name</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="power">Most Powerful</option>
          </select>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={category + sortBy}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((model, i) => (
                <ModelCard key={model.id} model={model} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-muted-foreground">No models found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Models;
