import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const clients = [
  "Coca-Cola", "Glades International Corporation", "Isuzu",
  "Maccaferri", "DECA Technologies Inc.", "Epiroc",
  "JTc (Juntec Corporation)", "Microchip", "RPC Zeller Plastik Manila",
  "FEP Printing Corporation", "Alliance Media Printing Inc.", "Print Town",
  "Sumisetsu Philippines Inc.", "XD Ever Transformer Service Corp.",
  "Showa Polymer Process Corp.", "Laguna International Industrial Park",
];

const ClientsCarousel = () => (
  <section id="clients" className="section-padding bg-secondary overflow-hidden">
    <div className="container mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
          Our <span className="text-gradient">Clients</span>
        </h2>
        <div className="w-20 h-1 gradient-primary mx-auto rounded-full mb-6" />
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Trusted by leading companies across industries
        </p>
      </AnimatedSection>
    </div>

    {/* Infinite scroll marquee */}
    <div className="relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-secondary to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-secondary to-transparent z-10" />

      <motion.div
        className="flex gap-6"
        animate={{ x: [0, -1920] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {[...clients, ...clients].map((client, i) => (
          <div
            key={i}
            className="flex-shrink-0 bg-card border border-border rounded-xl px-8 py-5 flex items-center justify-center min-w-[220px] hover:border-primary/30 hover:shadow-lg transition-all"
          >
            <span className="font-heading font-semibold text-foreground text-sm text-center whitespace-nowrap">
              {client}
            </span>
          </div>
        ))}
      </motion.div>

      <motion.div
        className="flex gap-6 mt-6"
        animate={{ x: [-1920, 0] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        {[...clients.slice().reverse(), ...clients.slice().reverse()].map((client, i) => (
          <div
            key={i}
            className="flex-shrink-0 bg-card border border-border rounded-xl px-8 py-5 flex items-center justify-center min-w-[220px] hover:border-primary/30 hover:shadow-lg transition-all"
          >
            <span className="font-heading font-semibold text-foreground text-sm text-center whitespace-nowrap">
              {client}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default ClientsCarousel;
