import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import manBg from "@/man.png";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Dark Corporate Overlay Gradient */}
      <div className="absolute inset-0 bg-slate-950/80 z-10" />
      <div className="absolute inset-0 gradient-hero z-10 opacity-90" />

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${manBg})` }}
      />

      <div className="relative z-20 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8"
        >
          <span className="text-sm font-medium text-white/90">Trusted Manpower Partner Since 2002</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-heading font-extrabold text-white text-5xl md:text-6xl lg:text-7xl mb-6 leading-[1.1] tracking-tight max-w-5xl mx-auto"
        >
          Empowering Business with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            Exceptional Talent
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-sans font-medium"
        >
          Leadership Manpower Services Inc. (LMSI) provides highly qualified, reliable workers to industries across the Philippines. Scale your operations with confidence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative flex items-center gap-2 bg-primary text-primary-foreground font-sans font-semibold px-8 py-4 rounded-lg text-lg shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all active:scale-[0.98] w-full sm:w-auto justify-center"
          >
            Get a Free Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 bg-white/10 text-white border border-white/20 font-sans font-medium px-8 py-4 rounded-lg text-lg hover:bg-white/20 backdrop-blur-sm transition-all active:scale-[0.98] w-full sm:w-auto justify-center"
          >
            Learn About Us
          </button>
        </motion.div>
      </div>

      <motion.button
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors z-20"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  );
};

export default HeroSection;
