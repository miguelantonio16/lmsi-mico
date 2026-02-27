import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const CompanyLogo = ({ company }: { company: string }) => {
  const getInitials = (name: string) => {
    const words = name.split(" ");
    return words.map(w => w[0]).join("").toUpperCase().slice(0, 2);
  };

  const colors = [
    { bg: "from-red-500 to-orange-500", text: "text-white" },
    { bg: "from-purple-600 to-blue-600", text: "text-white" },
    { bg: "from-yellow-500 to-orange-500", text: "text-white" },
    { bg: "from-red-600 to-red-700", text: "text-white" },
    { bg: "from-indigo-600 to-purple-600", text: "text-white" },
  ];

  const colorIndex = company.charCodeAt(0) % colors.length;
  const color = colors[colorIndex];

  return (
    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${color.bg} flex items-center justify-center ${color.text} font-bold text-lg flex-shrink-0`}>
      {getInitials(company)}
    </div>
  );
};

const reviews = [
  {
    name: "Maria Santos",
    role: "HR Manager, Coca-Cola Philippines",
    text: "LMSI has been our trusted manpower partner for years. Their workers are reliable, well-trained, and always ready to deliver. They truly understand our workforce needs.",
    rating: 5,
  },
  {
    name: "Carlos Dela Cruz",
    role: "Operations Director, Glades International",
    text: "The quality of service from LMSI is exceptional. They consistently provide skilled workers who contribute to our production goals. A very professional team.",
    rating: 5,
  },
  {
    name: "Jennifer Reyes",
    role: "Plant Manager, Maccaferri Philippines",
    text: "We've worked with several manpower agencies, but LMSI stands out for their commitment to quality and professionalism. Their workers integrate seamlessly into our operations.",
    rating: 5,
  },
  {
    name: "Roberto Villanueva",
    role: "Admin Head, Microchip Technology",
    text: "LMSI provides excellent HR consultancy along with their manpower services. Their team is responsive and always willing to go the extra mile for client satisfaction.",
    rating: 4,
  },
  {
    name: "Ana Garcia",
    role: "Procurement Lead, DECA Technologies",
    text: "Outstanding service delivery and professional management. LMSI has helped us scale our workforce efficiently while maintaining high quality standards.",
    rating: 5,
  },
];

const ReviewsCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((p) => (p + 1) % reviews.length);

  return (
    <section id="reviews" className="section-padding bg-background">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Client <span className="text-gradient">Reviews</span>
          </h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full mb-6" />
        </AnimatedSection>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-2xl p-8 md:p-12 text-center"
            >
              <Quote className="w-10 h-10 text-primary/30 mx-auto mb-6" />
              <p className="text-foreground text-lg md:text-xl leading-relaxed mb-8 italic">
                "{reviews[current].text}"
              </p>
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < reviews[current].rating ? "text-gold fill-gold" : "text-border"}`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-center gap-4">
                <CompanyLogo company={reviews[current].role.split(",")[1]?.trim() || reviews[current].name} />
                <div className="text-left">
                  <div className="font-heading font-bold text-foreground text-lg">{reviews[current].name}</div>
                  <div className="text-muted-foreground text-sm">{reviews[current].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-14 w-10 h-10 rounded-full bg-card border border-border shadow-lg flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-14 w-10 h-10 rounded-full bg-card border border-border shadow-lg flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
          >
            <ChevronRight size={20} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === current ? "gradient-primary w-8" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
