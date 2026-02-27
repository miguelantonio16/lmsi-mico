import { Building2, Users, Calendar, Award } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { icon: Calendar, value: "2002", label: "Established" },
  { icon: Users, value: "800+", label: "Employees" },
  { icon: Building2, value: "20+", label: "Clients Served" },
  { icon: Award, value: "20+", label: "Years of Excellence" },
];

const AboutSection = () => (
  <section id="about" className="section-padding bg-background">
    <div className="container mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
          About <span className="text-gradient">LMSI</span>
        </h2>
        <div className="w-20 h-1 gradient-primary mx-auto rounded-full mb-8" />
      </AnimatedSection>

      <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
        <AnimatedSection direction="left">
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            Started our operation last June 02, 2002 as a legitimate Job Contractor, 
            Leadership Manpower Services Inc. (LMSI) engages in the business of providing 
            highly qualified workers and employees to various industries across the Philippines.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            With a total of around 800 employees, we have built a reputation for reliability, 
            trustworthiness, and service excellence throughout over two decades of operations.
          </p>
        </AnimatedSection>

        <AnimatedSection direction="right">
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="glass-card rounded-xl p-6 text-center hover:shadow-xl transition-shadow">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="font-heading font-bold text-2xl text-foreground">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-8">
        <AnimatedSection delay={0.1}>
          <div className="gradient-primary rounded-2xl p-8 lg:p-10 h-full">
            <h3 className="font-heading font-bold text-2xl text-primary-foreground mb-4">Our Vision</h3>
            <p className="text-primary-foreground/90 leading-relaxed">
              We aim to deliver genuine sincerity and humility through our service to our clients. 
              We offer quality services that go beyond customer satisfaction. We strongly believe in 
              being an HR Solutions provider with undoubted public relations and total client satisfaction.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-foreground rounded-2xl p-8 lg:p-10 h-full">
            <h3 className="font-heading font-bold text-2xl text-primary-foreground mb-4">Our Mission</h3>
            <p className="text-primary-foreground/90 leading-relaxed">
              We offer excellent services that are beneficial both to clients and employees. 
              We guarantee to deliver top labor services as per demand of our clients in order to 
              maintain the highest degree of professionalism and integrity in the field of job 
              contracting and related services.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* Core Values */}
      <AnimatedSection delay={0.3} className="mt-12">
        <div className="text-center">
          <h3 className="font-heading font-bold text-2xl text-foreground mb-6">Core Values</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Reliability", "Trustworthiness", "Integrity", "Honesty", "Service Excellence"].map((val) => (
              <span
                key={val}
                className="bg-secondary text-secondary-foreground font-medium px-6 py-3 rounded-full text-sm border border-primary/20"
              >
                {val}
              </span>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default AboutSection;
