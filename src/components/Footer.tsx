import lmsiLogo from "@/assets/lmsi-logo.jpg";

const Footer = () => (
  <footer className="bg-foreground border-t border-primary-foreground/10">
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={lmsiLogo} alt="LMSI Logo" className="h-10 w-auto" />
            <span className="font-heading font-bold text-lg text-primary-foreground">LMSI</span>
          </div>
          <p className="text-primary-foreground/50 text-sm leading-relaxed">
            Leadership Manpower Services Inc. — Your trusted partner in providing highly qualified workers since 2002.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-primary-foreground mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["About", "Services", "Our Market", "Clients", "Contact"].map((link) => (
              <button
                key={link}
                onClick={() => document.querySelector(`#${link.toLowerCase().replace(" ", "")}`)?.scrollIntoView({ behavior: "smooth" })}
                className="block text-primary-foreground/50 hover:text-primary transition-colors text-sm"
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-primary-foreground mb-4">Affiliations</h4>
          <p className="text-primary-foreground/50 text-sm mb-2">Member of PALSCON (Philippine Association of Legitimate Service Contractors, Inc.)</p>
          <p className="text-primary-foreground/50 text-sm">Member of People Management Association of the Philippines</p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-6 text-center">
        <p className="text-primary-foreground/40 text-sm">
          © {new Date().getFullYear()} Leadership Manpower Services Inc. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
