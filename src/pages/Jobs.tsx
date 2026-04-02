import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, MapPin, Briefcase, Clock, ArrowRight, Filter, ChevronRight, Star, Building2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const jobs = [
  { title: "Frontend Developer", company: "TechCorp India", location: "Bangalore", type: "Full Time", salary: "₹8–12 LPA", tags: ["React", "TypeScript", "CSS"], logo: "T", color: "bg-blue-500" },
  { title: "Data Scientist", company: "Analytics Hub", location: "Hyderabad", type: "Full Time", salary: "₹10–15 LPA", tags: ["Python", "ML", "SQL"], logo: "A", color: "bg-purple-500" },
  { title: "DevOps Engineer", company: "CloudBase", location: "Remote", type: "Full Time", salary: "₹12–18 LPA", tags: ["AWS", "Docker", "CI/CD"], logo: "C", color: "bg-sky-500" },
  { title: "UI/UX Designer", company: "DesignCo", location: "Mumbai", type: "Full Time", salary: "₹6–10 LPA", tags: ["Figma", "Prototyping", "Adobe XD"], logo: "D", color: "bg-pink-500" },
  { title: "Backend Developer", company: "Startup X", location: "Pune", type: "Full Time", salary: "₹9–14 LPA", tags: ["Node.js", "MongoDB", "REST"], logo: "S", color: "bg-green-500" },
  { title: "Cybersecurity Analyst", company: "SecureNet", location: "Delhi", type: "Full Time", salary: "₹10–16 LPA", tags: ["Penetration Testing", "SIEM", "Linux"], logo: "S", color: "bg-red-500" },
  { title: "Mobile App Developer", company: "AppDev Studio", location: "Chennai", type: "Full Time", salary: "₹8–12 LPA", tags: ["Flutter", "React Native", "iOS"], logo: "A", color: "bg-orange-500" },
  { title: "Digital Marketing Manager", company: "GrowthLab", location: "Remote", type: "Full Time", salary: "₹7–11 LPA", tags: ["SEO", "Google Ads", "Analytics"], logo: "G", color: "bg-yellow-500" },
];

const categories = ["All", "Technology", "Design", "Marketing", "Data Science", "Security", "DevOps"];

export default function Jobs() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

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
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-5 border border-white/20">
              <Briefcase size={14} className="text-accent" />
              500+ Active Job Openings
            </span>
            <h1 className="font-poppins font-black text-4xl md:text-6xl text-white mb-4">
              Find Your Dream <span className="text-accent">Job</span>
            </h1>
            <p className="text-white/80 text-lg mb-8">Browse curated opportunities from top companies hiring right now</p>

            {/* Search bar */}
            <div className="bg-white rounded-2xl p-2 flex gap-2 shadow-[0_20px_60px_rgba(0,0,0,0.25)] max-w-2xl mx-auto">
              <div className="flex-1 flex items-center gap-3 px-4">
                <Search size={18} className="text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="Job title, skill, or company..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-sm"
                />
              </div>
              <div className="flex items-center gap-2 px-4 border-l border-border">
                <MapPin size={16} className="text-muted-foreground" />
                <input placeholder="Location" className="bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground w-24" />
              </div>
              <button className="px-6 py-2.5 bg-accent-gradient text-white font-semibold rounded-xl text-sm hover:scale-105 transition-transform duration-200 shadow-accent-glow">
                Search
              </button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" preserveAspectRatio="none">
            <path d="M0,25 C360,50 1080,0 1440,25 L1440,50 L0,50 Z" fill="hsl(210 20% 98%)" />
          </svg>
        </div>
      </section>

      {/* Filter + Jobs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Category filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "bg-card border border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={stagger}
            className="grid md:grid-cols-2 gap-5"
          >
            {jobs
              .filter((j) => j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()))
              .map((job, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ y: -3, boxShadow: "0 12px 40px hsl(220 72% 28% / 0.12)" }}
                  className="group bg-card border border-border rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:border-primary/30"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl ${job.color} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                        {job.logo}
                      </div>
                      <div>
                        <h3 className="font-poppins font-bold text-foreground group-hover:text-primary transition-colors duration-200">{job.title}</h3>
                        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-0.5">
                          <Building2 size={13} />
                          {job.company}
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">{job.type}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1.5"><MapPin size={13} />{job.location}</span>
                    <span className="font-semibold text-primary">{job.salary}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg text-xs font-medium">{tag}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span className="text-xs text-muted-foreground">Posted 2 days ago</span>
                    <button className="flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all duration-200">
                      Apply Now <ChevronRight size={15} />
                    </button>
                  </div>
                </motion.div>
              ))}
          </motion.div>

          {/* Load More */}
          <div className="text-center mt-10">
            <button className="px-8 py-3.5 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:scale-105">
              Load More Jobs
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/40">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-poppins font-black text-3xl md:text-4xl text-foreground mb-4">
              Want a <span className="text-gradient-primary">Job-Ready Certificate?</span>
            </h2>
            <p className="text-muted-foreground mb-7">Complete our internship programs and become eligible for top company referrals</p>
            <Link
              to="/internships"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary-gradient text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-200 shadow-card"
            >
              Join Internship Program <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
