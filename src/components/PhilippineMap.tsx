import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const locations = [
  { name: "Bataan", x: 180, y: 120 },
  { name: "Pampanga", x: 260, y: 130 },
  { name: "Bulacan", x: 280, y: 180 },
  { name: "Malabon", x: 220, y: 210 },
  { name: "Quezon City", x: 250, y: 240 },
  { name: "Mandaluyong", x: 260, y: 270 },
  { name: "Antipolo", x: 320, y: 260 },
  { name: "Makati", x: 270, y: 300 },
  { name: "Parañaque", x: 260, y: 340 },
  { name: "Las Piñas", x: 230, y: 360 },
  { name: "Alabang", x: 290, y: 370 },
  { name: "Laguna", x: 200, y: 400 },
  { name: "Lucena", x: 160, y: 430 },
  { name: "Cabuyao", x: 220, y: 420 },
  { name: "Canlubang", x: 240, y: 440 },
  { name: "Sta. Rosa", x: 200, y: 460 },
  { name: "Biñan", x: 240, y: 470 },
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
            {/* Modernized Luzon SVG Map */}
            <svg viewBox="0 0 500 600" className="w-full h-auto">
              <defs>
                <linearGradient id="mapGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="hsl(195 85% 45%)" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="hsl(195 85% 60%)" stopOpacity="0.05" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Simplified Luzon outline */}
              <path
                d="M180,50 Q200,30 240,40 Q280,50 310,80 Q340,110 350,150 Q360,190 340,220 Q350,240 360,260 Q370,280 360,310 Q350,340 340,360 Q330,380 310,400 Q290,420 270,450 Q250,470 230,490 Q210,500 190,490 Q170,470 160,440 Q150,410 160,380 Q150,350 140,320 Q130,290 140,260 Q130,230 140,200 Q150,170 160,140 Q170,110 180,80 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="2"
                opacity="0.6"
              />

              {/* Location dots with pulse */}
              {locations.map((loc, i) => (
                <g key={loc.name}>
                  <motion.circle
                    cx={loc.x}
                    cy={loc.y}
                    r={6}
                    fill="hsl(195 85% 45%)"
                    filter="url(#glow)"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                  />
                  <motion.circle
                    cx={loc.x}
                    cy={loc.y}
                    r={12}
                    fill="none"
                    stroke="hsl(195 85% 45%)"
                    strokeWidth="1"
                    opacity="0.4"
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 2, repeat: Infinity }}
                  />
                </g>
              ))}
            </svg>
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
