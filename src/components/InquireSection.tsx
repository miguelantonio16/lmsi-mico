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
      // Send email using FormSubmit.co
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

        // Reset status after 5 seconds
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

      // Reset status after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-foreground">
      <div className="container mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-4">
            Inquire <span className="text-primary">With Us</span>
          </h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full mb-6" />
          <p className="text-primary-foreground/60 text-lg max-w-2xl mx-auto">
            Ready to find the right workforce solution? Get in touch today.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <AnimatedSection direction="left">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-primary-foreground mb-1">Office Address</h4>
                  <p className="text-primary-foreground/60">Maerix Terrace Bldg. Ilem Homes Brgy. Tagapo, City of Santa Rosa, Laguna</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-primary-foreground mb-1">Phone</h4>
                  <p className="text-primary-foreground/60">(0968) 876-8734</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-primary-foreground mb-1">Email</h4>
                  <p className="text-primary-foreground/60">info@lmsi.com.ph</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitStatus === "success" && (
                <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-xl flex items-center gap-3 text-green-600">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <p>{statusMessage}</p>
                </div>
              )}
              {submitStatus === "error" && (
                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-center gap-3 text-red-600">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p>{statusMessage}</p>
                </div>
              )}
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                disabled={isLoading}
                className="w-full px-5 py-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                disabled={isLoading}
                className="w-full px-5 py-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
              />
              <input
                type="text"
                placeholder="Company Name"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                disabled={isLoading}
                className="w-full px-5 py-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
              />
              <textarea
                placeholder="Tell us about your manpower needs..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                disabled={isLoading}
                rows={4}
                className="w-full px-5 py-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary transition-colors resize-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="w-full gradient-primary text-primary-foreground font-heading font-semibold px-8 py-4 rounded-xl text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
                {isLoading ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default InquireSection;
