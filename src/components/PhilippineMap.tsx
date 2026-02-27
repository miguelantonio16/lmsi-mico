import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import mapImage from "@/map.png";

const locations = [
  { name: "Bataan", x: 100, y: 130 },
  { name: "Pampanga", x: 150, y: 110 },
  { name: "Bulacan", x: 170, y: 130 },
  { name: "Nueva Ecija", x: 180, y: 160 },
  { name: "Malabon", x: 180, y: 155 },
  { name: "Quezon City", x: 190, y: 170 },
  { name: "Manila", x: 175, y: 180 },
  { name: "Mandaluyong", x: 190, y: 180 },
  { name: "Pasig", x: 205, y: 175 },
  { name: "Antipolo", x: 215, y: 165 },
  { name: "Makati", x: 180, y: 200 },
  { name: "Taguig", x: 190, y: 210 },
  { name: "Parañaque", x: 170, y: 225 },
  { name: "Las Piñas", x: 160, y: 235 },
  { name: "Cavite", x: 160, y: 270 },
  { name: "Laguna", x: 190, y: 290 },
  { name: "Lucena", x: 220, y: 310 },
];

const PhilippineMap = () => (
  <section id="market" className="section-padding bg-white overflow-hidden">
    <div className="container mx-auto">
      <AnimatedSection className="text-center mb-16 lg:mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
          Our Market
        </div>
        <h2 className="font-heading font-extrabold text-4xl lg:text-5xl text-slate-900 mb-6">
          Strategic <span className="text-primary">Coverage</span>
        </h2>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto font-sans">
          Strategically positioned across key areas in Luzon to provide rapid, localized manpower support.
        </p>
      </AnimatedSection>

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <AnimatedSection direction="left">
          <div className="relative mx-auto w-full max-w-md bg-slate-50 rounded-full p-8 border-4 border-white shadow-xl">
            <img
              src={mapImage}
              alt="Philippine Map - Service Coverage Areas"
              className="w-full h-auto object-contain drop-shadow-lg"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right">
          <div className="bg-white rounded-3xl p-8 lg:p-10 border border-slate-200/60 shadow-sm">
            <h3 className="font-heading font-bold text-2xl text-slate-900 mb-8 border-b border-slate-100 pb-4">Service Coverage Areas</h3>
            <div className="grid grid-cols-2 gap-4">
              {locations.map((loc, i) => (
                <motion.div
                  key={loc.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center gap-3 bg-slate-50 rounded-xl p-3 border border-slate-200/50 hover:border-primary/40 hover:bg-primary/5 transition-all text-sm"
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-sm shadow-primary/40 flex-shrink-0" />
                  <span className="text-slate-700 font-semibold font-sans">{loc.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default PhilippineMap;
