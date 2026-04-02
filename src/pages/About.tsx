import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Target, Eye, Heart, Users, Award, TrendingUp, BookOpen, Briefcase, Globe, CheckCircle, ArrowRight } from "lucide-react";
import logo from "@/assets/internguru-logo.png";


const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>
      {children}
    </motion.div>
  );
}

const team = [
  { name: "Rajesh Kumar", role: "Founder & CEO", desc: "IIT alumnus with 15+ years in EdTech and startup ecosystem" },
  { name: "Sneha Patel", role: "Head of Curriculum", desc: "Former Google engineer who has designed courses for 50,000+ learners" },
  { name: "Arjun Nair", role: "Placement Director", desc: "10+ years in HR and talent acquisition at Fortune 500 companies" },
  { name: "Priya Mehta", role: "Mentor Lead", desc: "Full Stack developer and educator with 8+ years of industry experience" },
];

const milestones = [
  { year: "2020", title: "Founded", desc: "Started with 3 courses and 50 students" },
  { year: "2021", title: "Expansion", desc: "Launched 15+ courses across 5 domains" },
  { year: "2022", title: "500+ Partners", desc: "Tied up with 500+ companies for placements" },
  { year: "2023", title: "10K Learners", desc: "Crossed 10,000 enrolled students milestone" },
  { year: "2024", title: "Industry Award", desc: "Best EdTech Startup Award at StartupIndia" },
  { year: "2025", title: "1M Goal", desc: "On track to empower 1 million learners" },
];

export default function About() {
  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-pattern bg-dots-md opacity-20 pointer-events-none" />
        <div className="absolute top-10 right-20 w-72 h-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6 border border-white/20">
                🏆 India's Leading Internship Platform
              </span>
              <h1 className="font-poppins font-black text-4xl md:text-5xl text-white mb-6 leading-tight">
                About <span className="text-accent">InternGuru</span>
              </h1>
              <p className="text-white/80 text-lg leading-relaxed mb-6">
                Internguru is a multi-domain learning and career-building ecosystem designed to provide real-world
skills that match current market demand.
              </p>
              <div className="flex gap-3">
                <Link to="/courses" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-200 shadow-accent-glow">
                  Explore Programs <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="card-glass rounded-2xl p-8 text-white">
                <img src={logo} alt="InternGuru" className="h-16 brightness-1 mb-6" />
                <h3 className="font-poppins font-black text-xl mb-2">Kickstart Your Career</h3>
                <p className="text-white/75 text-sm mb-6">Empowering 1 million learners with practical skills</p>
                <div className="grid grid-cols-3 gap-4">
                  {[["10K+", "Students"], ["500+", "Partners"], ["95%", "Placement"]].map(([v, l]) => (
                    <div key={l} className="text-center">
                      <div className="font-poppins font-black text-xl text-accent">{v}</div>
                      <div className="text-white/60 text-xs">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" preserveAspectRatio="none">
            <path d="M0,25 C360,50 1080,0 1440,25 L1440,50 L0,50 Z" fill="hsl(210 20% 98%)" />
          </svg>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <Section className="grid md:grid-cols-3 gap-7">
            {[
              { icon: Target, title: "Our Mission", color: "bg-blue-500", desc: "To make every student job-ready through practical learning, industry-backed curriculum, and hands-on project experience." },
              { icon: Eye, title: "Our Vision", color: "bg-accent", desc: "Empower 1 million learners with practical skills across new-age industries." },
              { icon: Heart, title: "Our Values", color: "bg-pink-500", desc: "We believe in quality over quantity, real-world application over theory, and supporting every learner's journey from enrollment to employment." },
            ].map(({ icon: Icon, title, color, desc }, i) => (
              <motion.div key={i} variants={fadeUp} className="group bg-card border border-border rounded-2xl p-7 hover:shadow-hover hover:-translate-y-1 transition-all duration-300 hover:border-primary/20">
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-poppins font-black text-xl text-foreground mb-3">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </Section>
        </div>
      </section>

      {/* Why choose */}
     <section className="py-16 bg-secondary/40 overflow-hidden">
  <div className="container mx-auto px-4">
    {/* Heading Animation */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <h2 className="font-poppins font-black text-3xl md:text-4xl text-foreground">
        Why Choose <span className="text-gradient-primary">InternGuru?</span>
      </h2>
      <div className="h-1 w-12 bg-primary/60 mx-auto mt-4 rounded-full" />
    </motion.div>

    {/* Staggered Grid */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.1 }
        }
      }}
      className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto"
    >
      {[
        "Market-mapped curriculum built with industry experts",
        "Multiple domains — tech, business, creative, core",
        "Live mentorship from working professionals",
        "Internship certification recognized by 500+ companies",
        "End-to-end career support from resume to offer",
        "Flexible learning — online + hybrid options",
        "Real projects that build your portfolio",
        "Community of 10,000+ peer learners",
      ].map((item, i) => (
        <motion.div
          key={i}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
          whileHover={{ 
            scale: 1.02, 
            y: -5,
            transition: { duration: 0.2 } 
          }}
          className="group flex items-start gap-4 p-5 bg-card rounded-xl border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 cursor-default"
        >
          <div className="relative">
            <CheckCircle 
              size={20} 
              className="text-accent shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" 
            />
            {/* Subtle glow effect behind icon on hover */}
            <div className="absolute inset-0 bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <span className="text-sm md:text-base text-foreground/80 group-hover:text-foreground transition-colors duration-300 font-medium">
            {item}
          </span>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section>

      {/* Timeline */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="font-poppins font-black text-3xl md:text-4xl text-foreground">Our Journey</h2>
            </motion.div>
            <div className="relative max-w-3xl mx-auto">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
              <div className="space-y-6">
                {milestones.map((m, i) => (
                  <motion.div key={i} variants={fadeUp} className={`flex gap-6 items-center ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-card border border-border rounded-xl p-5 hover:shadow-card hover:border-primary/20 transition-all duration-200">
                        <div className="font-poppins font-black text-accent text-lg">{m.year}</div>
                        <div className="font-semibold text-foreground">{m.title}</div>
                        <p className="text-muted-foreground text-sm mt-1">{m.desc}</p>
                      </div>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-accent border-4 border-background shadow-accent-glow shrink-0 z-10 hidden md:block" />
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </Section>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-pattern opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="font-poppins font-black text-3xl md:text-4xl">Meet the <span className="text-accent">Team</span></h2>
            </motion.div>
            <div className="grid md:grid-cols-4 gap-6">
              {team.map((member, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="card-glass rounded-2xl p-6 text-center group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4 font-poppins font-black text-xl text-white group-hover:scale-110 transition-transform duration-300">
                    {member.name[0]}
                  </div>
                  <div className="font-poppins font-bold text-white text-base">{member.name}</div>
                  <div className="text-accent text-xs font-semibold mt-1 mb-3">{member.role}</div>
                  <p className="text-white/65 text-xs leading-relaxed">{member.desc}</p>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>
    </div>
  );
}
