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
  <section id="clients" className="py-20 lg:py-28 bg-white border-b border-slate-100 overflow-hidden relative">
    <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white pointer-events-none" />

    <div className="container mx-auto relative z-10">
      <AnimatedSection className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
          Our Network
        </div>
        <h2 className="font-heading font-extrabold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-6">
          Trusted by <span className="text-primary">Industry Leaders</span>
        </h2>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto font-sans">
          We are proud to partner with leading companies across various sectors, providing them with top-tier manpower solutions.
        </p>
      </AnimatedSection>
    </div>

    {/* Infinite scroll marquee */}
    <div className="relative mt-12 w-full max-w-[100vw] overflow-hidden">
      {/* Gradient Fades for seamless looping */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

      <motion.div
        className="flex gap-6 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        {/* Double array to create seamless loop */}
        {[...clients, ...clients, ...clients].map((client, i) => (
          <div
            key={i}
            className="flex-shrink-0 bg-white border border-slate-200/60 rounded-xl px-8 py-6 flex items-center justify-center min-w-[240px] hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default"
          >
            <span className="font-heading font-semibold text-slate-500 group-hover:text-primary text-sm text-center whitespace-nowrap transition-colors">
              {client}
            </span>
          </div>
        ))}
      </motion.div>

      <motion.div
        className="flex gap-6 mt-6 w-max"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      >
        {[...clients.slice().reverse(), ...clients.slice().reverse(), ...clients.slice().reverse()].map((client, i) => (
          <div
            key={i}
            className="flex-shrink-0 bg-white border border-slate-200/60 rounded-xl px-8 py-6 flex items-center justify-center min-w-[240px] hover:border-primary/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default"
          >
            <span className="font-heading font-semibold text-slate-500 group-hover:text-primary text-sm text-center whitespace-nowrap transition-colors">
              {client}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default ClientsCarousel;
