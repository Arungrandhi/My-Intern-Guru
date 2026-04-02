import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, CheckCircle } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactInfo = [
    { icon: Mail, label: "Email Us", value: "xxxxxxxxxx", sub: "We reply within 24 hours" },
    { icon: Phone, label: "Call Us", value: "+91 xxxxxxxxxxxxx", sub: "Mon–Sat, 9AM–6PM" },
    { icon: MapPin, label: "Visit Us", value: "xxxxxxxxxxx", sub: "xxxxxxxxxxxxxxxx" },
    { icon: Clock, label: "Working Hours", value: "Mon – Sat: 9AM – 6PM", sub: "Sunday: Closed" },
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero */}
      <section className="py-16 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-pattern bg-dots-md opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="font-poppins font-black text-4xl md:text-6xl text-white mb-4">
              Get in <span className="text-accent">Touch</span>
            </h1>
            <p className="text-white/80 text-lg">Have questions? Our team is ready to help you choose the right program</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" preserveAspectRatio="none">
            <path d="M0,25 C360,50 1080,0 1440,25 L1440,50 L0,50 Z" fill="hsl(210 20% 98%)" />
          </svg>
        </div>
      </section>

      {/* Contact cards + form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Info */}
            <div className="space-y-5">
              <div>
                <h2 className="font-poppins font-black text-2xl text-foreground mb-2">We'd Love to Hear from You</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">Reach out for program inquiries, placement support, or corporate partnerships.</p>
              </div>

              {contactInfo.map(({ icon: Icon, label, value, sub }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  className="group flex items-start gap-4 p-4 bg-card border border-border rounded-xl hover:border-accent/30 hover:shadow-card transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</div>
                    <div className="font-semibold text-foreground text-sm mt-0.5">{value}</div>
                    <div className="text-xs text-muted-foreground">{sub}</div>
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp CTA */}
              <motion.a
                href="https://wa.me/91xxxxxxxxxxxxxxx"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex items-center gap-3 p-4 bg-accent/10 border border-accent/20 rounded-xl hover:bg-accent/20 transition-colors duration-200 group"
              >
                <MessageCircle size={20} className="text-accent" />
                <div>
                  <div className="font-semibold text-foreground text-sm">Chat on WhatsApp</div>
                  <div className="text-xs text-muted-foreground">Quick response guaranteed</div>
                </div>
              </motion.a>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 bg-card border border-border rounded-2xl p-8 shadow-card"
            >
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-16"
                >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-accent" />
                  </div>
                  <h3 className="font-poppins font-black text-xl text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-poppins font-black text-xl text-foreground mb-2">Send Us a Message</h3>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">Full Name *</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">Email Address *</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">Phone Number</label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">Subject *</label>
                      <select
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                      >
                        <option value="">Select a topic</option>
                        <option>Program Inquiry</option>
                        <option>Placement Support</option>
                        <option>Technical Issue</option>
                        <option>Corporate Partnership</option>
                        <option>General Question</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us how we can help you..."
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 bg-primary-gradient text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-hover transition-shadow duration-200"
                  >
                    Send Message <Send size={16} />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-secondary/40">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-poppins font-black text-3xl text-foreground">Frequently Asked <span className="text-gradient-primary">Questions</span></h2>
          </motion.div>
          <div className="space-y-4">
            {[
              { q: "Is the internship certificate recognized?", a: "Yes, our certificates are recognized by 500+ partner companies. Many recruiters specifically look for InternGuru certification." },
              { q: "Can I enroll while in college?", a: "Absolutely! Our programs are designed for 1st–4th year students. Flexible timings make it easy to balance with college." },
              { q: "Is there a placement guarantee?", a: "Our 6-month and 12-month programs come with placement assistance. We work with your profile until you get placed." },
              { q: "What's the fee structure?", a: "Short-term internships (1–3 months) are free with a nominal certification fee. Paid programs start at ₹9,999." },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-5 hover:border-primary/30 hover:shadow-card transition-all duration-200"
              >
                <h4 className="font-poppins font-bold text-foreground text-sm mb-2">{faq.q}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
