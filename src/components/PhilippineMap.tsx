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
  <section id="market" className="section-padding bg-background overflow-hidden">
    <div className="container mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
          Our <span className="text-gradient">Market</span>
        </h2>
        <div className="w-20 h-1 gradient-primary mx-auto rounded-full mb-6" />
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Strategically positioned across key areas in Luzon, Philippines
        </p>
      </AnimatedSection>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <AnimatedSection direction="left">
          <div className="relative mx-auto w-full max-w-md">
            <img 
              src={mapImage} 
              alt="Philippine Map - Service Coverage Areas" 
              className="w-full h-auto object-contain"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right">
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-2xl text-foreground mb-6">Service Coverage Areas</h3>
            <div className="grid grid-cols-2 gap-3">
              {locations.map((loc, i) => (
                <motion.div
                  key={loc.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 bg-secondary rounded-lg p-3 border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-2.5 h-2.5 rounded-full gradient-primary flex-shrink-0" />
                  <span className="text-foreground font-medium text-sm">{loc.name}</span>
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
