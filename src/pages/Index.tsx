import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Play, Star, Users, BookOpen, Award, TrendingUp,
  Briefcase, Code, Database, Cloud, Shield, Palette, Megaphone, ChevronRight,
  CheckCircle, Globe, Zap
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const stats = [
  { value: "10,000+", label: "Students Trained", icon: Users },
  { value: "500+", label: "Companies Partnered", icon: Briefcase },
  { value: "95%", label: "Placement Rate", icon: TrendingUp },
  { value: "50+", label: "Domains Covered", icon: BookOpen },
];

const domains = [
  { icon: Code, title: "Full Stack Dev", path: "/courses/web-development", color: "from-blue-500 to-blue-700", desc: "MERN, MEAN, Django" },
  { icon: Database, title: "Data Science & ML", path: "/courses/data-science", color: "from-purple-500 to-purple-700", desc: "Python, TensorFlow, NLP" },
  { icon: Cloud, title: "Cloud & DevOps", path: "/courses/devops", color: "from-sky-500 to-sky-700", desc: "AWS, Docker, Kubernetes" },
  { icon: Shield, title: "Cybersecurity", path: "/courses/cyber-security", color: "from-red-500 to-red-700", desc: "Ethical Hacking, VAPT" },
  { icon: Palette, title: "UI/UX Design", path: "/courses/ui-ux", color: "from-pink-500 to-pink-700", desc: "Figma, Prototyping" },
  { icon: Megaphone, title: "Digital Marketing", path: "/courses/digital-marketing", color: "from-orange-500 to-orange-700", desc: "SEO, Social Media, PPC" },
  { icon: Globe, title: "Blockchain", path: "/courses/blockchain", color: "from-teal-500 to-teal-700", desc: "Solidity, Web3, DeFi" },
  { icon: Zap, title: "Mobile Dev", path: "/courses/app-development", color: "from-green-500 to-green-700", desc: "Flutter, React Native" },
];

const programs = [
  {
    tag: "Short Term",
    duration: "1–3 Months",
    title: "Quick Internships",
    desc: "Beginner to advanced modules with hands-on projects and certification",
    features: ["Industry projects", "Mentor support", "Certificate", "Portfolio building"],
    cta: "/internships",
    highlight: false,
  },
  {
    tag: "Most Popular",
    duration: "6 Months",
    title: "Freshers Internship + Placement",
    desc: "For freshers seeking full-time employment with guaranteed placement support",
    features: ["Live mentorship", "Placement guarantee", "Resume building", "Mock interviews"],
    cta: "/internships",
    highlight: true,
  },
  {
    tag: "Advanced",
    duration: "12 Months",
    title: "Training with placement support",
    desc: "Deep-dive training for 3rd & 4th year students with industry collaboration",
    features: ["Advanced curriculum", "Industry projects", "Career cell", "Job assistance"],
    cta: "/courses",
    highlight: false,
  },
];

const testimonials = [
  { name: "Priya Sharma", role: "Software Engineer @ Google", text: "InternGuru's Full Stack program gave me the hands-on experience I needed. I landed my dream job within 2 months of completing the 6-month program!", rating: 5 },
  { name: "Rahul Verma", role: "Data Analyst @ Amazon", text: "The ML curriculum is incredibly well-structured. Real projects, live mentors — this is exactly what colleges don't teach.", rating: 5 },
  { name: "Aisha Khan", role: "UI/UX Designer @ Flipkart", text: "The placement support was phenomenal. Resume reviews, mock interviews — they prepared me for everything.", rating: 5 },
];

export default function Index() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden">
        {/* Animated background dots */}
        <div className="absolute inset-0 bg-dots-pattern bg-dots-md opacity-20 pointer-events-none" />
        {/* Glow circles */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-primary-light/30 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

        <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                🚀 India's #1 Internship Platform
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="font-poppins text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
              >
                Kickstart Your{" "}
                <span className="relative inline-block">
                  <span className="text-accent">Career</span>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute -bottom-1 left-0 right-0 h-1 bg-accent rounded-full origin-left"
                  />
                </span>
                {" "}with Real Projects
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-white/80 text-lg leading-relaxed mb-8 max-w-lg"
              >
                Internguru is a platform focused on creating industry-ready talent by connecting students, freshers,
                and companies through internships, training, and placements.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex flex-wrap gap-4 mb-10"
              >
                <Link
                  to="/internships"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-dark text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105 shadow-accent-glow hover:shadow-[0_12px_40px_hsl(32_95%_52%/0.6)]"
                >
                  Start Internship
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  to="/courses"
                  className={`group inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02] bg-accent text-white hover:bg-accent-dark shadow-accent-glow`}
                >
                  View Courses
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex items-center gap-6 text-white/70 text-sm"
              >
                {["✓ Free Certification", "✓ Live Mentorship", "✓ Placement Support"].map((item) => (
                  <span key={item} className="whitespace-nowrap">{item}</span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right – floating cards */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative hidden lg:flex items-center justify-center"
            >
              <div className="relative w-full max-w-md">
                {/* Main card */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="card-glass rounded-2xl p-6 text-white"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center font-bold text-lg">M</div>
                    <div>
                      <div className="font-semibold">Meera Joshi</div>
                      <div className="text-white/60 text-xs">Full Stack Intern → SDE @ TCS</div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} className="fill-accent text-accent" />)}
                  </div>
                  <p className="text-white/80 text-sm">"Got placed in 2 months of completing the course. Best decision!"</p>
                </motion.div>

                {/* Floating stat cards */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -top-8 -right-8 card-glass rounded-xl p-4 text-white text-center"
                >
                  <div className="font-poppins font-black text-2xl text-accent">95%</div>
                  <div className="text-xs text-white/70">Placement Rate</div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-8 -left-8 card-glass rounded-xl p-4 text-white"
                >
                  <div className="font-poppins font-black text-2xl text-accent">500+</div>
                  <div className="text-xs text-white/70">Partner Companies</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="hsl(210 20% 98%)" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label, icon: Icon }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="group text-center p-6 rounded-2xl bg-card border border-border hover:border-accent/40 hover:shadow-[0_8px_30px_hsl(32_95%_52%/0.12)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon size={22} className="text-accent" />
                </div>
                <div className="font-poppins font-black text-3xl text-primary mb-1">{value}</div>
                <div className="text-muted-foreground text-sm">{label}</div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Programs</span>
              <h2 className="font-poppins font-black text-4xl md:text-5xl text-foreground mt-2 mb-4">
                Choose Your Path to <span className="text-gradient-primary">Success</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Three comprehensive programs designed to take you from learner to professional</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-7">
              {programs.map((p, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className={`relative rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-hover ${p.highlight
                      ? "bg-primary-gradient text-white shadow-lg ring-2 ring-accent/30"
                      : "bg-card border border-border hover:border-primary/30"
                    }`}
                >
                  {p.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-white text-xs font-bold shadow-accent-glow">
                      ⭐ {p.tag}
                    </div>
                  )}
                  {!p.highlight && (
                    <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-4">{p.tag}</span>
                  )}
                  {p.highlight && <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold mb-4">{p.duration}</span>}
                  {!p.highlight && <div />}

                  <div className={`font-semibold text-xs mb-1 ${p.highlight ? "text-white/70" : "text-muted-foreground"}`}>{p.duration}</div>
                  <h3 className={`font-poppins font-black text-2xl mb-3 ${p.highlight ? "text-white" : "text-foreground"}`}>{p.title}</h3>
                  <p className={`text-sm leading-relaxed mb-5 ${p.highlight ? "text-white/80" : "text-muted-foreground"}`}>{p.desc}</p>

                  <ul className="space-y-2.5 mb-7">
                    {p.features.map((f) => (
                      <li key={f} className={`flex items-center gap-2 text-sm ${p.highlight ? "text-white/90" : "text-foreground"}`}>
                        <CheckCircle size={15} className={p.highlight ? "text-accent-light" : "text-accent"} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={p.cta}
                    className={`group w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02] ${p.highlight
                        ? "bg-accent text-white hover:bg-accent-dark shadow-accent-glow"
                        : "bg-primary text-primary-foreground hover:bg-primary-dark"
                      }`}
                  >
                    Enroll Now
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Domains */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">Explore Domains</span>
              <h2 className="font-poppins font-black text-4xl md:text-5xl text-foreground mt-2 mb-4">
                Learn In-Demand <span className="text-gradient-primary">Tech Skills</span>
              </h2>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {domains.map(({ icon: Icon, title, color, desc, path }, i) => (
                <Link to={path} key={title}>
                <motion.div
                  key={title}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04, y: -4 }}
                  className="group relative overflow-hidden rounded-2xl bg-card border border-border p-5 cursor-pointer transition-all duration-300 hover:shadow-hover hover:border-transparent"
                >
                  
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-poppins font-bold text-foreground text-sm mb-1">{title}</h3>
                  <p className="text-muted-foreground text-xs">{desc}</p>
                  <ChevronRight size={14} className="absolute top-5 right-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200" />
                </motion.div>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-pattern bg-dots-md opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">Success Stories</span>
              <h2 className="font-poppins font-black text-4xl text-white mt-2 mb-4">What Our Students Say</h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="card-glass rounded-2xl p-6 text-white group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={15} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed mb-5">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-white/60 text-xs">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-accent-gradient p-12 text-center text-white shadow-accent-glow"
          >
            <div className="absolute inset-0 bg-dots-pattern bg-dots-sm opacity-20 pointer-events-none" />
            <h2 className="font-poppins font-black text-4xl md:text-5xl mb-4 relative">
              Ready to Kickstart Your Career?
            </h2>
            <p className="text-white/85 text-lg max-w-xl mx-auto mb-8 relative">
              Join 10,000+ students who have already transformed their careers with InternGuru
            </p>
            <div className="flex flex-wrap gap-4 justify-center relative">
              <Link
                to="/internships"
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-white text-accent font-bold rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
              >
                Explore Programs
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-xl border border-white/30 transition-all duration-200"
              >
                Talk to Advisor
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
