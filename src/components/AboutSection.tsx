import { Building2, Users, Calendar, Award, Target, Eye, ShieldCheck } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { icon: Calendar, value: "2002", label: "Established" },
  { icon: Users, value: "800+", label: "Active Employees" },
  { icon: Building2, value: "20+", label: "Enterprise Clients" },
  { icon: Award, value: "20+", label: "Years of Excellence" },
];

const values = [
  { name: "Reliability", icon: ShieldCheck },
  { name: "Trustworthiness", icon: ShieldCheck },
  { name: "Integrity", icon: ShieldCheck },
  { name: "Honesty", icon: ShieldCheck },
  { name: "Service Excellence", icon: ShieldCheck },
];

const AboutSection = () => (
  <section id="about" className="section-padding bg-slate-50 relative overflow-hidden">
    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

    <div className="container mx-auto relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
        <AnimatedSection direction="left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            About Our Company
          </div>
          <h2 className="font-heading font-extrabold text-4xl lg:text-5xl text-slate-900 mb-6 leading-tight">
            Building the Future <br />
            <span className="text-primary">of Workforce Solutions</span>
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-6 font-sans">
            Started our operation in June 2002 as a legitimate Job Contractor, Leadership Manpower Services Inc. (LMSI) engages in the business of providing highly qualified workers and employees to various industries across the Philippines.
          </p>
          <p className="text-slate-600 text-lg leading-relaxed font-sans">
            With a total of around 800 employees, we have built a reputation for reliability, trustworthiness, and service excellence throughout over two decades of operations.
          </p>
        </AnimatedSection>

        <AnimatedSection direction="right" className="grid grid-cols-2 gap-4 lg:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mb-1">{stat.value}</div>
              <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </AnimatedSection>
      </div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        <AnimatedSection delay={0.1}>
          <div className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-200/50 shadow-sm h-full relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed font-sans text-lg">
                We aim to deliver genuine sincerity and humility through our service. We offer quality services that go beyond customer satisfaction, strongly believing in being an HR Solutions provider with undoubted public relations and total client satisfaction.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-slate-900 rounded-3xl p-8 lg:p-12 shadow-xl h-full relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6 backdrop-blur-sm">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-white mb-4">Our Mission</h3>
              <p className="text-slate-300 leading-relaxed font-sans text-lg">
                We offer excellent services that are beneficial both to clients and employees. We guarantee to deliver top labor services as per demand of our clients in order to maintain the highest degree of professionalism and integrity in job contracting.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Core Values */}
      <AnimatedSection delay={0.3} className="text-center max-w-4xl mx-auto border-t border-slate-200 pt-16">
        <h3 className="font-heading font-bold text-2xl text-slate-900 mb-8">Our Core Values</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {values.map((val) => (
            <div
              key={val.name}
              className="flex items-center gap-2 bg-white text-slate-700 font-medium px-6 py-3 rounded-xl shadow-sm border border-slate-200"
            >
              <val.icon className="w-4 h-4 text-primary" />
              <span>{val.name}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default AboutSection;
