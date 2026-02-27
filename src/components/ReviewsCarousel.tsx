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
    { bg: "bg-blue-600", text: "text-white" },
    { bg: "bg-slate-800", text: "text-white" },
    { bg: "bg-blue-800", text: "text-white" },
    { bg: "bg-sky-600", text: "text-white" },
    { bg: "bg-indigo-700", text: "text-white" },
  ];

  const colorIndex = company.charCodeAt(0) % colors.length;
  const color = colors[colorIndex];

  return (
    <div className={`w-14 h-14 rounded-full ${color.bg} flex items-center justify-center ${color.text} font-bold text-lg flex-shrink-0 shadow-sm border-2 border-white`}>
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
    const timer = setInterval(() => setCurrent((p) => (p + 1) % reviews.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((p) => (p + 1) % reviews.length);

  return (
    <section id="reviews" className="section-padding bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            Client Testimonials
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-6">
            Trusted by the <span className="text-primary">Best</span>
          </h2>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-slate-200/60 rounded-3xl p-8 md:p-12 text-center shadow-sm relative"
            >
              <Quote className="w-12 h-12 text-primary/10 mx-auto mb-6 absolute top-8 left-8 hidden md:block" />
              <Quote className="w-10 h-10 text-primary/20 mx-auto mb-6 md:hidden" />

              <div className="flex justify-center gap-1 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < reviews[current].rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}`}
                  />
                ))}
              </div>

              <p className="text-slate-700 text-lg md:text-xl leading-relaxed mb-10 font-sans italic mx-auto max-w-2xl">
                "{reviews[current].text}"
              </p>

              <div className="flex items-center justify-center gap-4 bg-slate-50 p-4 rounded-2xl max-w-md mx-auto border border-slate-100">
                <CompanyLogo company={reviews[current].role.split(",")[1]?.trim() || reviews[current].name} />
                <div className="text-left">
                  <div className="font-heading font-bold text-slate-900 text-lg">{reviews[current].name}</div>
                  <div className="text-slate-500 text-sm font-medium">{reviews[current].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary/50 transition-all z-10"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary/50 transition-all z-10"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? "bg-primary w-8" : "bg-slate-300 hover:bg-slate-400"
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
