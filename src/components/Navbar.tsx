import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Rocket } from "lucide-react";
import logo from "@/assets/internguru-logo.png";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Internships", path: "/internships" },
  { label: "Courses", path: "/courses" },
  { label: "Jobs", path: "/jobs" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isCoursesHovered, setIsCoursesHovered] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";
  const isSolid = scrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus when navigating
  useEffect(() => {
    setIsOpen(false);
    setIsCoursesHovered(false);
  }, [location.pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolid
            ? "bg-white/95 backdrop-blur-xl shadow-[0_4px_24px_hsl(220_72%_28%/0.12)]"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <motion.img
                src={logo}
                alt="InternGuru"
                className="h-10 md:h-12 w-auto object-contain"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1 h-full">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const isCourses = item.label === "Courses";

                return (
                  <div 
                    key={item.path} 
                    className="h-full flex items-center"
                    onMouseEnter={() => isCourses && setIsCoursesHovered(true)}
                    onMouseLeave={() => isCourses && setIsCoursesHovered(false)}
                  >
                    <Link
                      to={item.path}
                      className="relative px-4 py-2 font-medium text-sm transition-colors duration-200 group flex items-center gap-1"
                      style={{
                        color: isActive
                          ? "hsl(var(--accent))"
                          : isSolid
                          ? "hsl(var(--foreground))"
                          : "hsl(0 0% 100%)",
                      }}
                    >
                      {item.label}
                      {isCourses && <ChevronDown size={14} className={`transition-transform duration-300 ${isCoursesHovered ? 'rotate-180' : ''}`} />}
                      <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full bg-accent transition-all duration-300 ${isActive ? "w-4/5" : "w-0 group-hover:w-4/5"}`} />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Mega Menu (Desktop Only) */}
            <AnimatePresence>
              {isCoursesHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onMouseEnter={() => setIsCoursesHovered(true)}
                  onMouseLeave={() => setIsCoursesHovered(false)}
                  className="absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-2xl overflow-hidden hidden md:block"
                >
                  <div className="container mx-auto py-10 px-6 grid grid-cols-12 gap-8 text-left">
                    <div className="col-span-3 text-left">
                      <h4 className="text-[11px] font-black text-slate-400 tracking-widest uppercase mb-6">Web Development</h4>
                      <div className="space-y-6">
                        <MegaMenuItem title="Full Stack Web Development" badge="Placement Support" slug="web-development" />
                        <MegaMenuItem title="MERN Stack Development" badge="Placement Support" slug="mern-stack" />
                      </div>
                    </div>
                    <div className="col-span-3 text-left">
                      <h4 className="text-[11px] font-black text-slate-400 tracking-widest uppercase mb-6">Data & Marketing</h4>
                      <div className="space-y-6">
                        <MegaMenuItem title="Data Science" badge="Certification" slug="data-science" />
                        <MegaMenuItem title="UI UX Design" badge="Certification" slug="ui-ux" />
                        <MegaMenuItem title="Digital Marketing" badge="Certification" slug="digital-marketing" />
                        <MegaMenuItem title="Cyber Security" badge="Certification" slug="cyber-security" />
                      </div>
                    </div>
                    <div className="col-span-6 flex justify-end">
                      <div className="bg-gradient-to-br from-[#0061A8] to-[#004e8a] w-full max-w-[420px] rounded-2xl p-8 text-white relative overflow-hidden shadow-xl text-center">
                        <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold mb-4 inline-flex items-center gap-1 uppercase tracking-wider">
                          New Release <Rocket size={12} className="text-orange-400" />
                        </span>
                        <h3 className="text-2xl font-black mb-3">Full Stack Masterclass</h3>
                        <p className="text-white/80 text-sm mb-8 leading-relaxed">Prepare for the 2024 hiring season with our updated curriculum.</p>
                        <Link to="/courses" className="bg-white text-[#0061A8] px-8 py-3 rounded-xl font-bold text-sm shadow-xl transition-all active:scale-95">Explore All Courses</Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link to="/internships" className="px-4 py-2 text-sm font-semibold rounded-lg border-2 transition-all hover:scale-105" style={{ borderColor: isSolid ? "hsl(var(--primary))" : "rgba(255,255,255,0.6)", color: isSolid ? "hsl(var(--primary))" : "white" }}>Apply Now</Link>
              <Link to="/courses" className="px-5 py-2 text-sm font-semibold rounded-lg bg-accent-gradient text-white shadow-accent-glow hover:scale-105 transition-all">Get Started</Link>
            </div>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden p-2 rounded-lg"
              style={{ color: isSolid ? "hsl(var(--foreground))" : "white" }}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE DRAWER MENU - Fixed UX issues from your screenshot */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col md:hidden"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-slate-100 bg-white">
              <img src={logo} alt="InternGuru" className="h-8 w-auto object-contain" />
              <button onClick={() => setIsOpen(false)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                <X size={28} />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
              {navItems.map((item, i) => {
                const isActive = location.pathname === item.path;
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`block py-4 px-6 rounded-2xl text-lg font-bold transition-all ${
                        isActive 
                          ? "bg-primary text-white shadow-lg shadow-primary/20" 
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Drawer Footer Buttons */}
            <div className="p-6 border-t border-slate-100 space-y-3 bg-white">
              <Link
                to="/internships"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center py-4 rounded-2xl font-bold border-2 border-primary text-primary active:scale-95 transition-transform"
              >
                Apply Now
              </Link>
              <Link
                to="/courses"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center py-4 rounded-2xl font-bold bg-accent-gradient text-white shadow-xl shadow-orange-500/20 active:scale-95 transition-transform"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MegaMenuItem({ title, badge, slug }) {
  return (
    <Link to={`/courses/${slug}`} className="group block text-left">
      <p className="text-[13px] font-bold text-slate-700 group-hover:text-[#0061A8] transition-colors mb-1">{title}</p>
      <span className="inline-block px-2 py-0.5 bg-blue-50 text-[9px] font-bold text-[#0061A8] rounded uppercase tracking-wider">{badge}</span>
    </Link>
  );
}