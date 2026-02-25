import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, PhoneCall } from "lucide-react";

const dealers = [
  {
    name: "BMW Infinity Cars",
    city: "Mumbai",
    address: "Dr Annie Besant Rd, Worli",
    phone: "+91 22 6892 1100",
  },
  {
    name: "BMW Deutsche Motoren",
    city: "Delhi",
    address: "Moti Nagar Industrial Area",
    phone: "+91 11 4568 2200",
  },
  {
    name: "BMW KUN Exclusive",
    city: "Bengaluru",
    address: "Hosur Road, Adugodi",
    phone: "+91 80 6124 5500",
  },
];

const Dealers = () => {
  return (
    <div className="page-enter pt-28">
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary">Dealer Network</p>
            <h1 className="heading-section mb-4 text-foreground">Find a BMW Dealer in India</h1>
            <p className="body-large max-w-2xl text-muted-foreground">
              Connect with a nearby authorized BMW dealer for consultation, test drives, and purchase assistance.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {dealers.map((dealer, index) => (
              <motion.div
                key={dealer.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h2 className="text-lg font-semibold text-foreground">{dealer.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{dealer.city}</p>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <MapPin size={14} className="text-primary" />
                    {dealer.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <PhoneCall size={14} className="text-primary" />
                    {dealer.phone}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card/70 p-8 text-center">
            <h3 className="mb-3 text-2xl font-semibold text-foreground">Prefer a Personal Test Drive?</h3>
            <p className="mb-6 text-muted-foreground">
              Submit your details and preferred model. We will coordinate with your nearest dealer.
            </p>
            <Link
              to="/test-drive"
              className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book Test Drive <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dealers;

