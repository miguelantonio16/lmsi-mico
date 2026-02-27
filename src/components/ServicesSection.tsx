import {
  Wrench, UtensilsCrossed, Briefcase, ClipboardList,
  HardHat, Package, Scale, GraduationCap, HeartHandshake,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const services = [
  { icon: HardHat, title: "Production Workers", desc: "Forklift Operators, QC Inspectors, and skilled production staff." },
  { icon: UtensilsCrossed, title: "Hospitality Staff", desc: "Waiters, Room Attendants, Receptionists, and Bartenders." },
  { icon: ClipboardList, title: "Janitorial & Messenger", desc: "Professional cleaning and reliable messenger services." },
  { icon: Briefcase, title: "Office & Managerial", desc: "Clerical, administrative, and managerial positions." },
  { icon: Wrench, title: "Skilled Workers", desc: "Engineers, Technicians, Drivers, and specialized trades." },
  { icon: Package, title: "Warehouse & Packing", desc: "Product packing, labeling, bagging, and warehousing." },
  { icon: Scale, title: "Legal Assistance", desc: "Expert legal assistance on labor problems and compliance." },
  { icon: GraduationCap, title: "Training Services", desc: "Employee training and professional development programs." },
  { icon: HeartHandshake, title: "HR Consultancy", desc: "Strategic HR consulting and workforce planning." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding bg-white">
    <div className="container mx-auto">
      <AnimatedSection className="text-center mb-16 lg:mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
          What We Do
        </div>
        <h2 className="font-heading font-extrabold text-4xl lg:text-5xl text-slate-900 mb-6">
          Comprehensive <span className="text-primary">Manpower Solutions</span>
        </h2>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto font-sans">
          Tailored workforce services designed to optimize your business operations and drive growth.
        </p>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, i) => (
          <AnimatedSection key={i} delay={i * 0.05} direction="up">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200/60 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full cursor-default">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-colors">
                <service.icon className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 font-sans leading-relaxed">{service.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
