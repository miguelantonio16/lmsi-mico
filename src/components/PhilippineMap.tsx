import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const locations = [
  { name: "Bataan", x: 195, y: 180 },
  { name: "Pampanga", x: 240, y: 160 },
  { name: "Bulacan", x: 265, y: 195 },
  { name: "Malabon", x: 255, y: 218 },
  { name: "Quezon City", x: 280, y: 230 },
  { name: "Mandaluyong", x: 285, y: 248 },
  { name: "Antipolo", x: 310, y: 245 },
  { name: "Makati", x: 278, y: 262 },
  { name: "Parañaque", x: 265, y: 278 },
  { name: "Las Piñas", x: 250, y: 285 },
  { name: "Alabang", x: 275, y: 288 },
  { name: "Laguna", x: 260, y: 305 },
  { name: "Lucena", x: 305, y: 310 },
  { name: "Cabuyao", x: 255, y: 298 },
  { name: "Canlubang", x: 248, y: 308 },
  { name: "Sta. Rosa", x: 245, y: 300 },
  { name: "Biñan", x: 252, y: 295 },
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
            <svg viewBox="0 0 500 750" className="w-full h-auto">
              <defs>
                <linearGradient id="mapGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="hsl(195 85% 45%)" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="hsl(195 85% 60%)" stopOpacity="0.06" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Luzon */}
              <path
                d="M200,60 L215,55 L230,60 L245,50 L265,55 L280,65 L295,60 L310,70 L320,85 L330,100 L335,120 L340,140 L335,160 L325,175 L330,190 L340,200 L345,215 L340,230 L330,240 L320,250 L310,265 L305,280 L295,290 L280,295 L265,290 L250,295 L240,310 L225,320 L210,315 L195,305 L180,295 L170,280 L165,260 L170,240 L175,220 L170,200 L165,180 L170,160 L180,140 L185,120 L190,100 L195,80 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.7"
              />

              {/* Mindoro */}
              <path
                d="M200,340 L220,335 L235,345 L240,365 L230,380 L215,385 L200,375 L195,360 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Visayas - Panay */}
              <path
                d="M235,410 L255,405 L270,415 L275,435 L265,450 L245,455 L230,445 L225,425 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Visayas - Negros */}
              <path
                d="M275,430 L290,425 L305,435 L310,455 L305,475 L290,480 L275,470 L270,450 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Visayas - Cebu */}
              <path
                d="M315,420 L322,415 L328,425 L332,445 L330,470 L325,490 L318,495 L312,485 L308,465 L310,440 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Visayas - Bohol */}
              <path
                d="M335,470 L350,465 L360,475 L358,490 L345,498 L332,492 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Visayas - Leyte */}
              <path
                d="M350,410 L365,400 L380,410 L385,430 L378,450 L365,458 L350,448 L345,430 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Visayas - Samar */}
              <path
                d="M370,370 L390,360 L405,370 L410,390 L400,410 L385,415 L370,405 L365,385 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Palawan */}
              <path
                d="M130,310 L140,305 L148,315 L152,335 L148,360 L142,385 L135,410 L128,435 L120,460 L112,480 L105,495 L98,500 L92,495 L95,475 L102,450 L110,425 L118,400 L124,375 L128,350 L130,330 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Mindanao */}
              <path
                d="M270,530 L295,520 L320,515 L345,520 L370,525 L390,535 L400,550 L395,570 L385,585 L370,595 L380,610 L375,630 L360,640 L340,635 L325,645 L310,650 L295,640 L280,645 L265,635 L255,620 L260,600 L270,585 L265,565 L260,550 Z"
                fill="url(#mapGrad)"
                stroke="hsl(195 85% 45%)"
                strokeWidth="1.5"
                opacity="0.5"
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
