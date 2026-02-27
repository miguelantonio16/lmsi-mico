import logo from "@/logo.png";

const Footer = () => (
  <footer className="bg-slate-950 border-t border-slate-900 overflow-hidden relative">
    {/* Subtle gradient glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-primary/20 blur-[100px] pointer-events-none rounded-b-full" />

    <div className="container mx-auto px-4 py-16 relative z-10">
      <div className="grid md:grid-cols-12 gap-12 lg:gap-8 mb-16">
        <div className="md:col-span-5">
          <div className="flex flex-col items-start gap-4 mb-6">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <img src={logo} alt="LMSI Logo" className="h-14 lg:h-16 w-auto object-contain" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg text-white block">Leadership Manpower Services Inc.</span>
              <span className="text-slate-400 text-sm">Empowering Business with Exceptional Talent</span>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-md font-sans">
            Your trusted and reliable partner in providing highly qualified workers and employees to various industries across the Philippines since 2002.
          </p>
        </div>

        <div className="md:col-span-3 lg:col-start-7">
          <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
          <div className="space-y-3">
            {["Home", "About", "Services", "Our Market", "Clients", "Reviews"].map((link) => (
              <button
                key={link}
                onClick={() => document.querySelector(`#${link.toLowerCase().replace(" ", "")}`)?.scrollIntoView({ behavior: "smooth" })}
                className="block text-slate-400 hover:text-primary transition-colors text-sm font-sans text-left w-full"
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider text-sm">Professional Affiliations</h4>
          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-colors cursor-default">
              <p className="text-slate-300 text-sm font-medium">PALSCON</p>
              <p className="text-slate-500 text-xs mt-1">Philippine Association of Legitimate Service Contractors, Inc.</p>
            </div>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-colors cursor-default">
              <p className="text-slate-300 text-sm font-medium">PMAP</p>
              <p className="text-slate-500 text-xs mt-1">People Management Association of the Philippines</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm font-sans">
          © {new Date().getFullYear()} Leadership Manpower Services Inc. All rights reserved.
        </p>
        <div className="flex gap-4 text-sm text-slate-500">
          <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy Policy</span>
          <span>|</span>
          <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms of Service</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
