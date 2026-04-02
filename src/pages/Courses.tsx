import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, Star, CheckCircle, BookOpen, Award, TrendingUp, Play } from "lucide-react";

// 1. IMPORT DATA FROM YOUR SEPARATE FILE
import { categories, courses } from "../data/coursesData"; 

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const highlights = [
  { icon: BookOpen, value: "50+", label: "Courses Available" },
  { icon: Users, value: "15,000+", label: "Enrolled Students" },
  { icon: Award, value: "40+", label: "Certifications" },
  { icon: TrendingUp, value: "93%", label: "Completion Rate" },
];

export default function Courses() {
  const [activeTab, setActiveTab] = useState("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  // 2. FILTER LOGIC REMAINS THE SAME
  const filtered = activeTab === "all" ? courses : courses.filter((c) => c.cat === activeTab);

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-pattern bg-dots-md opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="font-poppins font-black text-4xl md:text-6xl text-white mb-4">
              Level Up with <span className="text-accent">Expert-Led</span> Courses
            </h1>
            <p className="text-white/80 text-lg mb-8">Market-mapped curriculum designed with industry professionals to make you job-ready</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl mx-auto">
              {highlights.map(({ icon: Icon, value, label }) => (
                <div key={label} className="card-glass rounded-xl p-4 text-white text-center">
                  <div className="font-poppins font-black text-xl text-accent">{value}</div>
                  <div className="text-white/70 text-xs mt-1">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" preserveAspectRatio="none">
            <path d="M0,25 C360,50 1080,0 1440,25 L1440,50 L0,50 Z" fill="hsl(210 20% 98%)" />
          </svg>
        </div>
      </section>

      {/* Courses Grid Section */}
      <section className="py-14">
        <div className="container mx-auto px-4">
          {/* Tab filters generated from imported categories */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => setActiveTab(c.value)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeTab === c.value
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "bg-card border border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
              >
                {c.label}
              </button>
            ))}
          </motion.div>

          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((course, i) => (
              <motion.div
                key={course.id || i}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-hover hover:border-primary/20 transition-all duration-300 cursor-pointer"
              >
                {/* Thumbnail / Header */}
                <div className={`bg-gradient-to-br ${course.color} h-32 relative flex items-center justify-center overflow-hidden`}>
                  <div className="absolute inset-0 bg-dots-pattern opacity-20" />
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Play size={22} className="text-white" />
                  </div>
                  {course.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-xs font-bold" style={{ color: "hsl(var(--accent))" }}>
                      {course.badge}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-medium backdrop-blur-sm">
                    {course.modulesCount} Modules
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-poppins font-bold text-foreground text-sm leading-snug mb-1 group-hover:text-primary transition-colors duration-200">{course.title}</h3>
                  <div className="text-xs text-muted-foreground mb-3">{course.level} · {course.duration}</div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Star size={11} className="fill-yellow-400 text-yellow-400" />{course.rating} ({course.reviews})</span>
                    <span className="flex items-center gap-1"><Users size={11} />{course.students.toLocaleString()} students</span>
                  </div>

                  <ul className="space-y-1 mb-4">
                    {course.includes.slice(0, 3).map((inc) => (
                      <li key={inc} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CheckCircle size={11} className="text-accent shrink-0" /> {inc}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div>
                      <span className="font-poppins font-black text-primary text-base">{course.price}</span>
                      <span className="text-muted-foreground text-xs line-through ml-1.5">{course.originalPrice}</span>
                    </div>
                    {/* Dynamic Link to Details Page */}
                    <Link
                      to={`/courses/${course.slug}`}
                      className="px-4 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-semibold hover:bg-primary hover:text-white transition-all duration-200"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-pattern opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-poppins font-black text-3xl md:text-4xl mb-3">Why Learn with InternGuru?</h2>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: "Market-Mapped Curriculum", desc: "Built with industry experts to match current job market needs" },
              { title: "Live Mentorship", desc: "1-on-1 sessions with working professionals from top companies" },
              { title: "Real Projects", desc: "Build portfolio-worthy projects that impress employers" },
              { title: "Career Support", desc: "Resume building, mock interviews, and placement assistance" },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-glass rounded-xl p-6 text-center hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                  <span className="text-accent font-bold">{i + 1}</span>
                </div>
                <h4 className="font-poppins font-bold text-sm mb-2">{f.title}</h4>
                <p className="text-white/65 text-xs leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}