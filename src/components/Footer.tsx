import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import logo from "@/assets/internguru-logo.png";


const footerLinks = {
  "Programs": [
    { label: "1-3 Month Internships", path: "/internships" },
    { label: "6 Month Internship + Placement", path: "/internships" },
    { label: "12 Month Advanced Training", path: "/courses" },
    { label: "Freshers Program", path: "/internships" },
  ],
  "Domains": [
    { label: "Full Stack Development", path: "/courses" },
    { label: "Data Science & ML", path: "/courses" },
    { label: "Cloud & DevOps", path: "/courses" },
    { label: "UI/UX Design", path: "/courses" },
  ],
  "Company": [
    { label: "About Us", path: "/about" },
    { label: "Careers", path: "/jobs" },
    { label: "Contact", path: "/contact" },
    { label: "Blog", path: "/" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-dots-pattern bg-dots-md opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-accent-gradient" />

      <div className="container mx-auto px-4 pt-16 pb-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/">
              <img src={logo} alt="InternGuru" className="h-12 w-auto mb-4 brightness-4 " />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-xs">
              Empowering 1 million learners with practical skills across new-age industries. Your career journey starts here.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent flex items-center justify-center transition-colors duration-200"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-poppins font-semibold text-white mb-4 text-sm uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-white/65 hover:text-accent text-sm flex items-center gap-1.5 group transition-colors duration-200"
                    >
                      <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact row */}
        <div className="flex flex-wrap gap-6 mb-10 py-6 border-y border-white/10">
          {[
            { icon: Mail, text: "xxxxxxxx" },
            { icon: Phone, text: "+91 xxxxxxxxxxxx" },
            { icon: MapPin, text: "xxxxxxxxxxx" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-white/70 text-sm">
              <Icon size={15} className="text-accent" />
              {text}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-xs">
          <p>© {new Date().getFullYear()} My InternGuru. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors duration-200">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
