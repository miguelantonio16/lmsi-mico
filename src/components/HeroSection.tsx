import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import manBg from "@/man.png";
import logo from "@/logo.png";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 gradient-hero opacity-55" />
      <div
        className="absolute inset-0 bg-no-repeat bg-center bg-[length:100%_100%] opacity-35"
        style={{ backgroundImage: `url(${manBg})` }}
      />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.img
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          src={logo}
          alt="LMSI Logo"
          className="mx-auto mb-6 h-28 md:h-36 lg:h-44 w-auto"
        />

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading font-bold text-4xl md:text-5xl lg:text-7xl text-primary-foreground mb-6 leading-tight"
        >
          Leadership Manpower
          <br />
          <span className="text-primary-foreground">Services Inc.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-primary-foreground/80 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-10 font-light"
        >
          Your trusted partner in providing highly qualified workers and employees since 2002
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="gradient-primary text-primary-foreground font-heading font-semibold px-8 py-4 rounded-lg text-lg hover:opacity-90 transition-opacity animate-pulse-glow"
          >
            Inquire Now
          </button>
          <button
            onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
            className="border-2 border-primary-foreground/30 text-primary-foreground font-heading font-semibold px-8 py-4 rounded-lg text-lg hover:bg-primary-foreground/10 transition-colors"
          >
            Learn More
          </button>
        </motion.div>
      </div>

      <motion.button
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
      >
        <ChevronDown size={36} />
      </motion.button>
    </section>
  );
};

export default HeroSection;
