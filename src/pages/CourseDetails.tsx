import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, Clock, Users, Star, BookOpen, Award, 
  ShieldCheck, Briefcase, Zap, PlayCircle, ChevronLeft 
} from 'lucide-react';
import { courses } from "../data/coursesData"; // Import your external data

export default function CourseDetails() {
  const { slug } = useParams();

  // 1. Find the course based on the URL slug
  const course = courses.find((c) => c.slug === slug);

  // 2. Scroll to top whenever the slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // 3. Handle case where course slug is invalid
  if (!course) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
        <Link to="/courses" className="text-primary hover:underline flex items-center justify-center gap-2">
          <ChevronLeft size={20} /> Back to all courses
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-[#f8fafc] min-h-screen">
      {/* Course Hero */}
      <section className={`bg-gradient-to-r ${course.color} py-16 md:py-24 text-white relative overflow-hidden`}>
        {/* Background Decoration */}
        <div className="absolute inset-0 bg-dots-pattern opacity-10 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative">
          <Link to="/courses" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors">
            <ChevronLeft size={18} /> Back to Courses
          </Link>
          
          <div className="max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                Professional Internship Program
              </span>
              <h1 className="text-4xl md:text-6xl font-black font-poppins mb-6 leading-tight">
                {course.title}
              </h1>
              
              <div className="flex flex-wrap gap-6 mb-8 text-white/90">
                <div className="flex items-center gap-2">
                    <Clock size={20} className="text-accent"/> 
                    <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Users size={20} className="text-accent"/> 
                    <span>{course.students.toLocaleString()}+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                    <Star size={20} className="text-yellow-400 fill-yellow-400"/> 
                    <span>{course.rating} ({course.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                    <Award size={20} className="text-accent"/> 
                    <span>Certified Program</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-accent hover:bg-white hover:text-accent text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-accent/30 transition-all transform hover:scale-105">
                  Enroll Now - {course.price}
                </Link>
                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-bold transition-all">
                  Download Syllabus
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Description (If available in data) */}
            {course.description && (
              <section>
                <h2 className="text-3xl font-black font-poppins mb-4">About this Program</h2>
                <p className="text-slate-600 leading-relaxed text-lg">{course.description}</p>
              </section>
            )}

            {/* Project Workflow Section */}
            <section>
              <h2 className="text-3xl font-black font-poppins mb-8 flex items-center gap-3">
                <Zap className="text-accent" /> Project Workflow
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {/* Maps from the workflow array in your courseData.js */}
                {course.workflow.map((item, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <span className="text-accent font-black text-2xl opacity-40 group-hover:opacity-100 transition-opacity">
                        {item.step < 10 ? `0${item.step}` : item.step}
                    </span>
                    <h4 className="font-bold text-lg mt-1 mb-2">{item.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Curriculum Section */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black font-poppins flex items-center gap-3">
                  <BookOpen className="text-primary" /> Internship Curriculum
                </h2>
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-lg">
                    {course.curriculum.length} Modules
                </span>
              </div>
              <div className="space-y-4">
                {/* Maps from the curriculum array in your courseData.js */}
                {course.curriculum.map((item, i) => (
                  <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden group hover:border-primary/30 transition-all">
                    <div className="p-5 flex justify-between items-center cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          {i + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 group-hover:text-primary transition-colors">{item.title}</h4>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                      <PlayCircle size={20} className="text-slate-300 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar - Career & Outcome */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl border-2 border-primary/10 shadow-xl lg:sticky lg:top-24">
              <h3 className="text-2xl font-black font-poppins mb-6">Career Support</h3>
              <ul className="space-y-4 mb-8">
                {[
                  "Professional Resume Building",
                  "LinkedIn Optimization",
                  "1-on-1 Mock Interviews",
                  "Portfolio Review & Setup",
                  "Internship/Job Assistance"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-medium text-slate-600">
                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="bg-slate-50 p-6 rounded-2xl mb-8">
                <h4 className="font-bold text-sm mb-4 text-slate-500 uppercase tracking-wider">Students become ready for:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {["Internships", "Freelancing", "Startup Roles", "Placements"].map((out, i) => (
                    <div key={i} className="bg-white px-3 py-2 rounded-lg text-xs font-bold border border-slate-200 flex items-center gap-2">
                      <Briefcase size={12} className="text-primary"/> {out}
                    </div>
                  ))}
                </div>
              </div>

            <Link to="/contact">
              <button className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all transform active:scale-95">
                Start Your Journey Now
              </button>
              </Link>
              
              <p className="text-center text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1">
                <ShieldCheck size={14} className="text-green-500"/> 100% Secure Enrollment
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}