import { useState } from "react";
import { Send, MapPin, Phone, Mail, CheckCircle, AlertCircle } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const InquireSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/micoosayson1@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company || "Not provided",
          message: formData.message,
          _subject: `New Inquiry from ${formData.name}`,
          _captcha: "false",
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setStatusMessage("Thank you for your inquiry! We will get back to you shortly.");
        setFormData({ name: "", email: "", company: "", message: "" });

        setTimeout(() => {
          setSubmitStatus("idle");
        }, 5000);
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      setSubmitStatus("error");
      setStatusMessage("Failed to send inquiry. Please try again or contact us directly.");
      console.error("Form Error:", error);

      setTimeout(() => {
        setSubmitStatus("idle");
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white font-semibold text-sm mb-6 border border-white/20">
            Get in Touch
          </div>
          <h2 className="font-heading font-extrabold text-4xl lg:text-5xl text-white mb-6">
            Ready to <span className="text-primary">Scale?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-sans">
            Contact us today to discuss how our manpower solutions can drive your business forward.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto items-start">
          <AnimatedSection direction="left">
            <div className="space-y-10">
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xl text-white mb-2">Office Address</h4>
                  <p className="text-slate-400 font-sans leading-relaxed">
                    Maerix Terrace Bldg. Ilem Homes<br />
                    Brgy. Tagapo, City of Santa Rosa, Laguna
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xl text-white mb-2">Phone</h4>
                  <p className="text-slate-400 font-sans text-lg">(0968) 876-8734</p>
                </div>
              </div>
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xl text-white mb-2">Email</h4>
                  <p className="text-slate-400 font-sans text-lg">info@lmsi.com.ph</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="bg-slate-900 rounded-3xl p-8 lg:p-10 border border-slate-800 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-5">
                {submitStatus === "success" && (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-emerald-400 font-medium">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{statusMessage}</p>
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-3 text-rose-400 font-medium">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{statusMessage}</p>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 ml-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      disabled={isLoading}
                      className="w-full px-5 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      disabled={isLoading}
                      className="w-full px-5 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all disabled:opacity-50"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300 ml-1">Company Name <span className="text-slate-600">(Optional)</span></label>
                  <input
                    type="text"
                    placeholder="Acme Corporation"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    disabled={isLoading}
                    className="w-full px-5 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all disabled:opacity-50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300 ml-1">Your Message</label>
                  <textarea
                    placeholder="Tell us about your manpower needs..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    disabled={isLoading}
                    rows={4}
                    className="w-full px-5 py-4 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none disabled:opacity-50"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary text-primary-foreground font-sans font-semibold px-8 py-4 rounded-xl text-lg shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {isLoading ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Inquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default InquireSection;
