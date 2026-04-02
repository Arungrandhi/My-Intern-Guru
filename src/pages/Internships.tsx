import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Users, Award, ArrowRight, CheckCircle, Star, Filter, ChevronRight, Zap, BookOpen } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const internships = [
  {
    domain: "Full Stack Development",
    duration: "3 Months",
    level: "Beginner–Advanced",
    seats: 50,
    rating: 4.9,
    reviews: 234,
    color: "from-blue-500 to-blue-700",
    badge: "🔥 Hot",
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    outcomes: ["Build 5+ projects", "GitHub portfolio", "Industry certificate"],
  },
  {
    domain: "Data Science & ML",
    duration: "3 Months",
    level: "Intermediate",
    seats: 30,
    rating: 4.8,
    reviews: 189,
    color: "from-purple-500 to-purple-700",
    badge: "🎯 Trending",
    skills: ["Python", "Pandas", "Scikit-learn", "TensorFlow", "SQL"],
    outcomes: ["3 ML projects", "Kaggle profile", "Industry certificate"],
  },
  {
    domain: "Cloud & DevOps",
    duration: "2 Months",
    level: "Intermediate",
    seats: 25,
    rating: 4.7,
    reviews: 102,
    color: "from-sky-500 to-sky-700",
    badge: "☁️ New",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"],
    outcomes: ["AWS certification prep", "Live deployment", "Industry certificate"],
  },
  {
    domain: "UI/UX Design",
    duration: "2 Months",
    level: "Beginner",
    seats: 40,
    rating: 4.8,
    reviews: 155,
    color: "from-pink-500 to-pink-700",
    badge: "🎨 Creative",
    skills: ["Figma", "User Research", "Prototyping", "Wireframing"],
    outcomes: ["Portfolio of 5 designs", "Figma mastery", "Industry certificate"],
  },
  {
    domain: "Cybersecurity",
    duration: "3 Months",
    level: "Intermediate",
    seats: 20,
    rating: 4.9,
    reviews: 87,
    color: "from-red-500 to-red-700",
    badge: "🛡️ In Demand",
    skills: ["Ethical Hacking", "VAPT", "Kali Linux", "Network Security"],
    outcomes: ["CEH exam prep", "2 security audits", "Industry certificate"],
  },
  {
    domain: "Digital Marketing",
    duration: "2 Months",
    level: "Beginner",
    seats: 60,
    rating: 4.6,
    reviews: 210,
    color: "from-orange-500 to-orange-700",
    badge: "📈 Popular",
    skills: ["SEO", "Google Ads", "Social Media", "Analytics", "Email"],
    outcomes: ["Live campaign", "Google Ads cert", "Industry certificate"],
  },
];

const placementPrograms = [
  {
    title: "6-Month Internship + Placement",
    target: "Freshers & Final Year Students",
    desc: "A comprehensive program combining technical training with soft skills, resume building, and guaranteed placement support.",
    highlights: ["Live projects", "Mock interviews", "Resume reviews", "Placement guarantee", "Industry mentors"],
    price: "₹15,999",
  },
  {
    title: "12-Month Advanced Training",
    target: "3rd & 4th Year Students",
    desc: "Deep-dive curriculum built with industry partners. Master advanced concepts and work on real enterprise projects.",
    highlights: ["Enterprise projects", "Industry certification", "Job referrals", "Career cell", "LinkedIn optimization"],
    price: "₹24,999",
  },
];

export default function Internships() {
  const [filter, setFilter] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const durations = ["All", "2 Months", "3 Months"];

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero */}
      <section className="py-16 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-pattern bg-dots-md opacity-20 pointer-events-none" />
        <div className="absolute top-10 right-20 w-64 h-64 rounded-full bg-accent/20 blur-3xl animate-pulse" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-5 border border-white/20">
              <Zap size={14} className="text-accent" />
              Applications Open for 2025 Batch
            </span>
            <h1 className="font-poppins font-black text-4xl md:text-6xl text-white mb-4">
              Industry <span className="text-accent">Internships</span> That Matter
            </h1>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Get hands-on experience in your chosen domain with real projects, live mentors, and a certificate that counts
            </p>
            <div className="flex flex-wrap gap-6 justify-center text-white/80 text-sm">
              {["✓ Free Certificate", "✓ Live Mentor", "✓ Real Projects", "✓ Placement Support"].map((i) => (
                <span key={i}>{i}</span>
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

      {/* Short internships */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">1–3 Month Programs</span>
              <h2 className="font-poppins font-black text-3xl md:text-4xl text-foreground mt-1">Domain Internships</h2>
            </div>
            <div className="flex gap-2">
              {durations.map((d) => (
                <button
                  key={d}
                  onClick={() => setFilter(d)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${filter === d ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {internships
              .filter((i) => filter === "All" || i.duration === filter)
              .map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-hover hover:border-primary/30 transition-all duration-300"
                >
                  {/* Header */}
                  <div className={`bg-gradient-to-br ${item.color} p-6 relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/10 -translate-y-6 translate-x-6" />
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-3">{item.badge}</span>
                    <h3 className="font-poppins font-black text-white text-xl">{item.domain}</h3>
                    <div className="flex items-center gap-3 mt-2 text-white/80 text-sm">
                      <span className="flex items-center gap-1"><Clock size={13} /> {item.duration}</span>
                      <span className="flex items-center gap-1"><Users size={13} /> {item.seats} seats</span>
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                      <Star size={13} className="fill-yellow-300 text-yellow-300" />
                      <span className="text-white font-semibold text-sm">{item.rating}</span>
                      <span className="text-white/60 text-xs">({item.reviews})</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <div className="mb-4">
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-2">Skills You'll Learn</p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.skills.map((s) => (
                          <span key={s} className="px-2 py-1 bg-secondary text-secondary-foreground rounded-lg text-xs">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div className="mb-5">
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-2">Outcomes</p>
                      {item.outcomes.map((o) => (
                        <div key={o} className="flex items-center gap-2 text-sm text-foreground mb-1">
                          <CheckCircle size={13} className="text-accent shrink-0" /> {o}
                        </div>
                      ))}
                    </div>
                    <Link to="/contact" className="w-full py-2.5 bg-primary-gradient text-white font-semibold rounded-xl text-sm group-hover:shadow-card transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2">
                      Apply Free <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        </div>
      </section>

      {/* Placement programs */}
      <section className="py-16 bg-secondary/40">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Premium Programs</span>
            <h2 className="font-poppins font-black text-3xl md:text-4xl text-foreground mt-2 mb-3">
              Internship + Placement Programs
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">For serious students who want guaranteed results</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-7 max-w-4xl mx-auto">
            {placementPrograms.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-primary-gradient rounded-2xl p-7 text-white hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="text-accent-light text-xs font-semibold uppercase tracking-wider mb-2">{p.target}</div>
                <h3 className="font-poppins font-black text-xl mb-3">{p.title}</h3>
                <p className="text-white/75 text-sm mb-5 leading-relaxed">{p.desc}</p>
                <ul className="space-y-2 mb-6">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-white/90">
                      <CheckCircle size={14} className="text-accent shrink-0" /> {h}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-poppins font-black text-2xl text-accent">{p.price}</div>
                    <div className="text-white/60 text-xs">One-time fee</div>
                  </div>
                  <Link
                    to="/contact" className="px-6 py-2.5 bg-accent text-white font-semibold rounded-xl text-sm hover:bg-accent-dark transition-colors duration-200">
                    Enroll Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-poppins font-black text-3xl md:text-4xl text-foreground mb-3">
              How It <span className="text-gradient-primary">Works</span>
            </h2>
          </motion.div>
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="absolute top-6 left-0 w-full h-0.5 bg-primary/10 hidden lg:block -z-0" />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 relative z-10">
              {["Orientation", "Training", "Assignment", "Major Project", "Review", "Certification"].map((step, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  className="text-center group cursor-default"
                >
                  {/* Circle Container */}
                  <div className="relative flex justify-center mb-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-14 h-14 rounded-2xl bg-background border-2 border-primary/30 flex items-center justify-center font-poppins font-black text-primary text-xl 
                       shadow-sm group-hover:shadow-primary/40 group-hover:shadow-xl group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary 
                       transition-all duration-300 relative z-10"
                    >
                      {i + 1}

                      {/* Pulsing effect on hover */}
                      <div className="absolute inset-0 rounded-2xl bg-primary opacity-0 group-hover:animate-ping -z-10" />
                    </motion.div>

                    {/* Progress Dot for Mobile/Tablet connectivity visual */}
                    <div className="absolute -bottom-2 w-2 h-2 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                  </div>

                  {/* Text with Hover Animation */}
                  <motion.p
                    className="text-xs md:text-sm font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300"
                  >
                    {step.toUpperCase()}
                  </motion.p>

                  <div className="mt-1 mx-auto w-0 h-0.5 bg-primary group-hover:w-12 transition-all duration-300" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
