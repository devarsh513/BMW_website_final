import { FormEvent, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { models } from "@/data/models";

const TestDrive = () => {
  const [searchParams] = useSearchParams();
  const preselectedModel = searchParams.get("model") ?? "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [selectedModelId, setSelectedModelId] = useState(preselectedModel);
  const [submitted, setSubmitted] = useState(false);

  const selectedModelName = useMemo(
    () => models.find((model) => model.id === selectedModelId)?.model_name ?? "",
    [selectedModelId],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-enter pt-28">
      <section className="section-padding">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">
              Book Test Drive
            </p>
            <h1 className="heading-section mb-5 text-foreground">Drive Your Favorite BMW</h1>
            <p className="body-large text-muted-foreground">
              Share your details and preferred BMW. Our team will contact you to confirm your test-drive slot.
            </p>

            <div className="mt-8 rounded-xl border border-border bg-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Why Book Here</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>Choose the exact BMW model you want to drive.</li>
                <li>Pick your preferred date and location.</li>
                <li>Get dealer confirmation by email or phone.</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-border bg-card/90 p-6 shadow-sm md:p-8"
          >
            {submitted ? (
              <div className="text-center">
                <CheckCircle2 className="mx-auto mb-4 text-primary" size={36} />
                <h2 className="mb-2 text-2xl font-semibold text-foreground">Request Submitted</h2>
                <p className="text-muted-foreground">
                  Thanks, {name}. We received your request for {selectedModelName || "your selected model"}.
                </p>
                <div className="mt-6 flex justify-center gap-4">
                  <Link
                    to="/models"
                    className="border border-border px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Browse Models
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="bg-primary px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-1 block text-sm text-muted-foreground" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm text-muted-foreground" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      required
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-muted-foreground" htmlFor="phone">
                      Phone
                    </label>
                    <input
                      id="phone"
                      required
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm text-muted-foreground" htmlFor="city">
                      City
                    </label>
                    <input
                      id="city"
                      required
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-muted-foreground" htmlFor="date">
                      Preferred Date
                    </label>
                    <input
                      id="date"
                      required
                      type="date"
                      value={preferredDate}
                      onChange={(event) => setPreferredDate(event.target.value)}
                      className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm text-muted-foreground" htmlFor="model">
                    BMW Model
                  </label>
                  <select
                    id="model"
                    required
                    value={selectedModelId}
                    onChange={(event) => setSelectedModelId(event.target.value)}
                    className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                  >
                    <option value="">Select a model</option>
                    {models.map((model) => (
                      <option key={model.id} value={model.id}>
                        {model.model_name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Submit Test Drive Request
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TestDrive;

