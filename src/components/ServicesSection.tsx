import {
  Wrench, UtensilsCrossed, Briefcase, ClipboardList,
  HardHat, Package, Scale, GraduationCap, HeartHandshake,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const services = [
  { icon: HardHat, title: "Production Workers", desc: "Forklift Operators, QC Inspectors, and skilled production staff" },
  { icon: UtensilsCrossed, title: "Hospitality Staff", desc: "Waiters, Room Attendants, Receptionists, and Bartenders" },
  { icon: ClipboardList, title: "Janitorial & Messenger", desc: "Professional cleaning and reliable messenger services" },
  { icon: Briefcase, title: "Office & Managerial", desc: "Clerical, administrative, and managerial positions" },
  { icon: Wrench, title: "Skilled Workers", desc: "Engineers, Technicians, Drivers, and specialized trades" },
  { icon: Package, title: "Warehouse & Packing", desc: "Product packing, labeling, bagging, and warehousing" },
  { icon: Scale, title: "Legal Assistance", desc: "Expert legal assistance on labor problems and compliance" },
  { icon: GraduationCap, title: "Training Services", desc: "Employee training and professional development programs" },
  { icon: HeartHandshake, title: "HR Consultancy", desc: "Strategic HR consulting and workforce planning" },
];

const ServicesSection = () => (
  <section id="services" className="section-padding bg-secondary">
    <div className="container mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
          Services <span className="text-gradient">Offered</span>
        </h2>
        <div className="w-20 h-1 gradient-primary mx-auto rounded-full mb-6" />
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Comprehensive manpower solutions tailored to your business needs
        </p>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <AnimatedSection key={i} delay={i * 0.05}>
            <div className="bg-card rounded-xl p-6 h-full border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
