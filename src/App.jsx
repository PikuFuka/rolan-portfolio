import React, { useState, useEffect, useRef, memo } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { 
  Github, Mail, MapPin, Terminal, Database, Brain, Code, Cpu, 
  ExternalLink, ChevronDown, User, Layers, ArrowRight, Activity, 
  Globe, Menu, X, BarChart2, PieChart, TrendingUp, Download,
  GraduationCap, Award, Server, Layout, Zap, FileText, Linkedin
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, 
  PolarRadiusAxis, Radar, Tooltip 
} from 'recharts';
import { 
  motion, useScroll, useTransform, AnimatePresence, 
  useSpring, useInView, useMotionValue 
} from 'framer-motion';

// ==========================================
// SECTION 1: DATA & ASSETS
// ==========================================

const PROFILE = {
  name: "Rolan Sotomayor",
  role: "Computer Science Enthusiast & Developer",
  location: "Magdalena, Laguna",
  email: "Sotomayorrolan3@gmail.com",
  github: "github.com/PikuFuka",
  summary: "Motivated Computer Science enthusiast with a strong technical foundation. From building combat robots to fine-tuning NLP models, I love applying technology in dynamic environments to create innovation.",
  image: "1x1 RULEN.jpg" 
};

const EDUCATION = [
  {
    school: "Laguna State Polytechnic University",
    location: "Santa Cruz, Laguna",
    degree: "Bachelor of Science in Computer Science",
    year: "2022 - Present",
    desc: "Focusing on Software Engineering, Data Structures, and Intelligent Systems."
  },
  {
    school: "Magdalena Integrated National Senior High School",
    location: "Magdalena, Laguna",
    degree: "Information in Communication and Technology (ICT)",
    year: "2020 - 2022",
    desc: "Foundation in programming and network technologies."
  }
];

// Storing Component References instead of JSX Elements to prevent render errors
const SKILL_DATA = {
  radar: [
    { subject: 'Software Dev', A: 85, fullMark: 100 },
    { subject: 'Data Science', A: 70, fullMark: 100 },
    { subject: 'Robotics', A: 65, fullMark: 100 },
    { subject: 'AI / NLP', A: 85, fullMark: 100 },
    { subject: 'Web Tech', A: 80, fullMark: 100 },
  ],
  technical: [
    { name: "Python / JS / PHP", level: 85, category: "Lang", Icon: Code },
    { name: "React / Django", level: 80, category: "Web", Icon: Layout },
    { name: "Transformers / NLP", level: 80, category: "AI", Icon: Brain },
    { name: "SQL / Power BI", level: 70, category: "Data", Icon: Database },
    { name: "ESP32 / Arduino", level: 65, category: "Hardware", Icon: Cpu },
  ],
  soft: ['Effective Communication', 'Critical Thinking', 'Team Player', 'Adaptability']
};

const PROJECTS = [
  {
    id: 1,
    title: "Document Classification System",
    year: "2025",
    role: "Full Stack Developer & Data Analyst",
    tech: ["Transformers", "Django", "React", "Google Apps Script"],
    shortDesc: "Automated document sorting using NLP transformers for faculty compliance.",
    fullDesc: "This system streamlines faculty compliance by automatically categorizing uploaded documents using NLP. It features a dashboard for Gap Analysis, identifying missing requirements in real-time.",
    metrics: [
      { label: "Accuracy", value: "94%" },
      { label: "Time Saved", value: "20hrs/wk" },
      { label: "Docs Processed", value: "5k+" }
    ],
    Icon: FileText,
    type: "nlp",
    image: "./home.png", 
    modalImage: "./gapanalysis.png"
  },
  {
    id: 2,
    title: "TrainTayo: AI Recommender",
    year: "2024",
    role: "Developer",
    tech: ["T5", "BERT", "Python", "Kaggle"],
    shortDesc: "Conversational AI recommending exercises based on equipment availability.",
    fullDesc: "Curated and cleaned a comprehensive dataset from Kaggle. Fine-tuned T5 and BERT models to create a conversational bot that recommends exercises based on available equipment.",
    metrics: [
      { label: "Dataset Size", value: "15k Rows" },
      { label: "User Rating", value: "4.8/5" },
      { label: "Response Time", value: "<200ms" }
    ],
    Icon: Brain,
    type: "ai",
    image: "traintayo.png", 
    modalImage: "gymbot.png"
  },
  {
    id: 3,
    title: "Robolan Battle Bot",
    year: "2025",
    role: "Builder & Operator",
    tech: ["ESP32", "Arduino", "Robotics"],
    shortDesc: "High-kinetic-energy combat robot with optimized structural integrity.",
    fullDesc: "Designed a high-kinetic-energy combat robot. Focused on structural integrity and sensor integration, demonstrating hardware/software versatility and engineering precision.",
    metrics: [
      { label: "Motor RPM", value: "12,000" },
      { label: "Weight", value: "3lb Class" },
      { label: "Uptime", value: "99.9%" }
    ],
    Icon: Cpu,
    type: "robotics",
    image: "robot.jpg" 
  }
];

// ==========================================
// SECTION 2: UTILITY COMPONENTS
// ==========================================

// Re-enabled once: false for re-animation on scroll
// Optimized by using willChange to hint browser compositor
const RevealOnScroll = ({ children, width = "100%", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.2 }} // Triggers every time you scroll up/down
    transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
    style={{ width, willChange: "opacity, transform" }}
  >
    {children}
  </motion.div>
);

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 500, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-[#64ffda] origin-left z-[10000] will-change-transform"
    />
  );
};

const Magnetic = ({ children }) => {
  const ref = useRef(null);
  const position = { x: useMotionValue(0), y: useMotionValue(0) };

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    position.x.set(middleX * 0.1);
    position.y.set(middleY * 0.1);
  };

  const reset = () => {
    position.x.set(0);
    position.y.set(0);
  };

  const { x, y } = position;
  return (
    <motion.div
      style={{ x, y }}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};

const BackgroundGrid = memo(() => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0a192f]">
    <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:40px_40px] md:bg-[size:60px_60px]"></div>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a192f_100%)] opacity-80"></div>
    {/* CSS Keyframe animations are more performant than JS-driven framer motion for infinite loops */}
    <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-teal-500/10 blur-[100px] rounded-full mix-blend-screen opacity-50 animate-pulse" style={{ animationDuration: '4s' }}></div>
    <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen opacity-50 animate-pulse" style={{ animationDuration: '7s' }}></div>
  </div>
));

// Optimized Floating Icons (Pure CSS Animation)
// This avoids heavy JS re-renders for background elements
const FloatingIcons = memo(() => {
  const icons = [
    { Icon: Code, top: '20%', left: '10%', delay: '0s' },
    { Icon: Database, top: '15%', left: '85%', delay: '2s' },
    { Icon: Brain, top: '60%', left: '15%', delay: '4s' },
    { Icon: Cpu, top: '75%', left: '80%', delay: '1s' },
    { Icon: Layers, top: '40%', left: '50%', delay: '3s' }
  ];

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
          50% { transform: translateY(-20px) rotate(5deg); opacity: 0.3; }
          100% { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
        }
      `}</style>
      {icons.map((item, index) => (
        <div 
          key={index}
          className="absolute text-[#64ffda]"
          style={{ 
            top: item.top, 
            left: item.left, 
            animation: `float 6s ease-in-out infinite`,
            animationDelay: item.delay
          }}
        >
          <item.Icon size={32} />
        </div>
      ))}
    </div>
  );
});

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Throttled mouse move
    let frameId;
    const updateMousePosition = (e) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
        const target = e.target;
        setIsHovering(
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') || 
          target.closest('button') ||
          target.closest('.project-card') ||
          target.classList.contains('cursor-pointer')
        );
      });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => {
        window.removeEventListener('mousemove', updateMousePosition);
        cancelAnimationFrame(frameId);
    }
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] hidden md:block mix-blend-difference">
      <motion.div
        animate={{
          x: mousePosition.x - 10,
          y: mousePosition.y - 10,
          scale: isHovering ? 2.5 : 1,
          border: isHovering ? '1px solid #64ffda' : '2px solid #64ffda',
          backgroundColor: isHovering ? 'rgba(100,255,218,0.1)' : 'transparent'
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.1 }}
        className="w-5 h-5 rounded-full"
      />
    </div>
  );
};

// ==========================================
// SECTION 3: MAIN COMPONENTS
// ==========================================

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['about', 'education', 'skills', 'projects', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -300 && rect.top <= 300) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300">
      {/* Background Layer - Handles Blur/Color independently to avoid trapping fixed children */}
      <div 
        className={`absolute inset-0 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#0a192f]/90 backdrop-blur-md shadow-lg border-b border-[#64ffda]/10' 
            : 'bg-transparent'
        }`} 
      />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-4 flex justify-between items-center relative z-20">
        <Magnetic>
          <a href="#" className="flex items-center gap-2 text-[#64ffda] font-mono font-bold text-xl group cursor-none">
            <div className="p-2 bg-[#64ffda]/10 rounded-lg border border-[#64ffda]/20 group-hover:bg-[#64ffda]/20 transition-colors">
              <Terminal size={24} />
            </div>
            <span className="tracking-tighter">RS_DEV</span>
          </a>
        </Magnetic>

        <div className="hidden md:flex gap-8 font-mono text-xs tracking-widest text-slate-400">
          {['About', 'Education', 'Skills', 'Projects', 'Contact'].map((item, i) => (
            <Magnetic key={item}>
              <a 
                href={`#${item.toLowerCase()}`}
                className={`hover:text-[#64ffda] transition-colors relative group uppercase py-2 px-2 ${activeSection === item.toLowerCase() ? 'text-[#64ffda]' : ''}`}
              >
                <span className="text-[#64ffda] mr-1">0{i + 1}.</span>{item}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#64ffda] transition-all duration-300 ease-out ${activeSection === item.toLowerCase() ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </a>
            </Magnetic>
          ))}
        </div>

        <div className="md:hidden">
          <motion.button 
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-12 h-12 flex items-center justify-center bg-[#112240] border border-slate-700 rounded-full hover:border-[#64ffda] transition-colors shadow-lg group overflow-hidden"
            aria-label="Toggle Menu"
          >
            {/* Background Gradient Effect */}
            <div className="absolute inset-0 bg-[#64ffda]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 text-[#64ffda]"
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 text-slate-300 group-hover:text-[#64ffda] transition-colors"
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 bg-[#0a192f] z-10 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['About', 'Education', 'Skills', 'Projects', 'Contact'].map((item, i) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="font-mono text-2xl text-slate-300 hover:text-[#64ffda] uppercase tracking-widest"
              >
                <span className="text-[#64ffda] mr-2">0{i + 1}.</span>{item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const JobTitleRotator = () => {
  const titles = [
    "Data Analyst",
    "Web Developer",
    "NLP practitioner",
    "ML enthusiast",
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="text-[#64ffda] font-bold inline-block min-w-[280px] h-16 relative overflow-adden">
      <AnimatePresence mode="wait">
        <motion.span
          key={titles[index]}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="block"
        >
          {titles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const Hero = () => {
  return (
    <section id="about" className="min-h-screen flex items-center pt-24 md:pt-20 relative z-10">
      {/* Reduced max-width from 1600px to 7xl and adjusted padding for better centering/spacing */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-8">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <RevealOnScroll delay={0.1}>
              <div className="font-mono text-[#64ffda] text-base md:text-lg tracking-wide flex items-center justify-center lg:justify-start gap-2 mb-4">
                <span className="p-1 bg-[#64ffda]/10 rounded"><Activity size={18} /></span> 
                <span>Hi, my name is</span>
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={0.2}>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-slate-100 tracking-tight leading-none">
                {PROFILE.name}.
              </h1>
            </RevealOnScroll>
            
            <RevealOnScroll delay={0.3}>
              <h2 className="text-5xl sm:text-6xl md:text-5xl font-bold text-slate-400 leading-tight ">
                <JobTitleRotator/>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delay={0.4}>
              <p className="mt-4 text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 text-justify">
                {PROFILE.summary}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.5}>
              <div className="flex gap-4 justify-center lg:justify-start mt-8">
                <Magnetic>
                  <a href="#projects" className="group flex items-center gap-2 px-8 py-4 border border-[#64ffda] bg-[#64ffda]/10 text-[#64ffda] font-mono text-sm rounded hover:bg-[#64ffda]/20 transition-all">
                    View Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href="#contact" className="flex items-center gap-2 px-8 py-4 border border-slate-700 text-slate-300 font-mono text-sm rounded hover:border-slate-500 hover:text-white transition-all">
                    Contact Me
                  </a>
                </Magnetic>
              </div>
            </RevealOnScroll>
          </div>

          <div className="flex justify-center items-center">
            <RevealOnScroll delay={0.3}>
              <div className="relative w-[280px] h-[280px] md:w-[450px] md:h-[450px] ml-0 md:ml-24 group">
                <div className="absolute inset-0 border-2 border-[#64ffda] rounded-lg translate-x-4 translate-y-4 md:group-hover:translate-x-2 md:group-hover:translate-y-2 transition-transform duration-300 z-0"></div>
                <div className="relative w-full h-full bg-[#112240] rounded-lg overflow-hidden shadow-2xl z-10 filter grayscale md:group-hover:grayscale-0 transition-all duration-500 cursor-none">
                  <img 
                    src={PROFILE.image} 
                    alt={PROFILE.name} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=Rolan&backgroundColor=b6e3f4";
                    }}
                  />
                  <div className="absolute inset-0 bg-[#64ffda]/20 md:group-hover:bg-transparent transition-all duration-300 mix-blend-multiply"></div>
                </div>
              </div>
            </RevealOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-24 relative z-10">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">
        <RevealOnScroll>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-[#64ffda] font-mono text-xl md:text-2xl">02.</span>
            <h2 className="text-2xl md:text-4xl font-bold text-slate-200">Education</h2>
            <div className="h-[1px] bg-slate-800 flex-grow max-w-xs"></div>
          </div>
        </RevealOnScroll>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-12 border-l border-slate-800 ml-3 pl-8">
            {EDUCATION.map((edu, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <div className="relative">
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-2 border-[#64ffda] bg-[#0a192f]"></div>
                  <div className="mb-2 text-sm font-mono text-[#64ffda]">{edu.year}</div>
                  <h4 className="text-xl font-bold text-slate-200 mb-1">{edu.school}</h4>
                  <div className="text-base text-slate-400 mb-2">{edu.degree}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-1 mb-4"><MapPin size={12}/> {edu.location}</div>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-xl">{edu.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-5 relative z-10">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">
        <RevealOnScroll>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-[#64ffda] font-mono text-xl md:text-2xl">03.</span>
            <h2 className="text-2xl md:text-4xl font-bold text-slate-200">Skills & Expertise</h2>
            <div className="h-[1px] bg-slate-800 flex-grow max-w-xs"></div>
          </div>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <RevealOnScroll delay={0.2}>
            <div className="bg-[#112240]/50 backdrop-blur-md p-6 rounded-3xl border border-white/5 h-[450px] flex flex-col items-center justify-center relative hover:border-[#64ffda]/20 transition-colors shadow-2xl">
              <h3 className="text-[#64ffda] font-mono mb-4 text-sm tracking-widest uppercase">Competency Matrix</h3>
              <div style={{ width: '100%', height: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="65%" data={SKILL_DATA.radar}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#8892b0', fontSize: 11, fontFamily: 'monospace' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Skill Level" dataKey="A" stroke="#64ffda" strokeWidth={3} fill="#64ffda" fillOpacity={0.2} isAnimationActive={true} />
                    <Tooltip contentStyle={{ backgroundColor: '#0a192f', borderColor: '#64ffda', color: '#fff' }} itemStyle={{ color: '#64ffda' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.4}>
            <div className="w-full">
              <h3 className="text-slate-200 font-bold text-xl md:text-2xl mb-8 flex items-center gap-3">
                <Code className="text-[#64ffda]" /> Technical Stack
              </h3>
              
              <div className="space-y-6">
                {SKILL_DATA.technical.map((skill, index) => (
                  <div key={index} className="space-y-2 group">
                    <div className="flex justify-between text-sm md:text-base font-medium text-slate-300">
                      <span className="flex items-center gap-3 group-hover:text-[#64ffda] transition-colors">
                          <span className="p-1 bg-[#64ffda]/10 rounded text-[#64ffda] group-hover:scale-110 transition-transform">
                            {/* Render the Icon Component */}
                            <skill.Icon size={16} />
                          </span>
                          {skill.name}
                      </span>
                      <span className="font-mono text-[#64ffda] text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#0a192f] rounded-full overflow-hidden border border-slate-800">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }} // Optimized to prevent constant replay
                        transition={{ duration: 1.2, ease: "circOut", delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-[#64ffda] to-blue-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-[#112240] rounded-xl border-l-4 border-[#64ffda] shadow-lg">
                 <h4 className="text-[#64ffda] font-mono text-sm mb-4 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={16} /> Soft Skills
                 </h4>
                 <div className="flex flex-wrap gap-2">
                    {SKILL_DATA.soft.map((s, i) => (
                       <span key={i} className="px-3 py-1 bg-[#0a192f] text-slate-400 text-xs rounded-full border border-slate-700 hover:border-[#64ffda]/50 transition-colors cursor-none">
                          {s}
                       </span>
                    ))}
                 </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

const Projects = ({ onProjectClick }) => {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">
        <RevealOnScroll>
          <div className="flex items-center gap-4 mb-20">
            <span className="text-[#64ffda] font-mono text-xl md:text-2xl">04.</span>
            <h2 className="text-2xl md:text-4xl font-bold text-slate-200">Selected Work</h2>
            <div className="h-[1px] bg-slate-800 flex-grow max-w-xs"></div>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col gap-32">
          {PROJECTS.map((project, index) => (
            <RevealOnScroll key={project.id} delay={index * 0.1}>
              <motion.div 
                onClick={() => onProjectClick(project)}
                className="group relative grid lg:grid-cols-12 gap-8 items-center cursor-none"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className={`lg:col-span-7 z-20 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2 lg:text-right'} order-2`}>
                  <p className="font-mono text-[#64ffda] text-xs md:text-sm mb-2 tracking-wide">Featured Project</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-100 mb-4 group-hover:text-[#64ffda] transition-colors">
                    {project.title}
                  </h3>
                  
                  <div className={`bg-[#112240] p-6 rounded-lg shadow-xl text-slate-400 text-sm leading-relaxed mb-6 border border-slate-800 lg:group-hover:border-[#64ffda]/30 transition-all ${index % 2 === 0 ? 'lg:-mr-16' : 'lg:-ml-16'} relative z-20`}>
                    {project.shortDesc}
                    <div className="mt-4 flex items-center gap-2 text-[#64ffda] text-xs font-bold uppercase tracking-wider group-hover:gap-3 transition-all">
                      Read Case Study <ArrowRight size={14} />
                    </div>
                  </div>

                  <ul className={`flex flex-wrap gap-3 text-slate-400 font-mono text-xs mb-6 ${index % 2 === 0 ? 'justify-start' : 'justify-start lg:justify-end'}`}>
                    {project.tech.map(t => <li key={t} className="flex items-center gap-1"><span className="text-[#64ffda]">#</span>{t}</li>)}
                  </ul>
                </div>

                <div className={`lg:col-span-5 relative h-[300px] md:h-[360px] w-full rounded-lg bg-[#112240] border border-slate-700 overflow-hidden shadow-2xl ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} order-1`}>
                  <div className="absolute inset-0 bg-[#0a192f]/40 z-10 md:group-hover:bg-transparent transition-all duration-500" />
                  
                  <div className="w-full h-full flex items-center justify-center p-0 bg-[#0d1f3a] relative overflow-hidden">
                      {project.image ? (
                          <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover transform md:group-hover:scale-105 transition-transform duration-700 ease-out"
                            style={{ objectPosition: 'center center' }} 
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                      ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <project.Icon className="text-white w-16 h-16" />
                          </div>
                      )}
                      {/* Fallback container if image fails */}
                      <div className="w-full h-full flex items-center justify-center absolute inset-0 bg-[#0d1f3a] hidden">
                         <project.Icon className="text-white w-16 h-16" />
                      </div>
                  </div>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 50, opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="bg-[#112240] w-full max-w-3xl rounded-xl border border-[#64ffda]/20 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="relative h-48 bg-gradient-to-r from-teal-900/40 to-blue-900/40 p-8 flex items-end">
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
          >
            <X size={20} />
          </button>
          <div>
            <div className="text-[#64ffda] font-mono text-sm mb-2">{project.year} — {project.type.toUpperCase()}</div>
            <h2 className="text-3xl font-bold text-white mb-0">{project.title}</h2>
          </div>
        </div>
        
        <div className="p-8 space-y-8">
          <div className="flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="px-3 py-1 bg-[#64ffda]/10 text-[#64ffda] text-xs font-mono rounded-full border border-[#64ffda]/20">
                {t}
              </span>
            ))}
          </div>

          <p className="text-slate-300 leading-relaxed text-lg">
            {project.fullDesc}
          </p>
          
          {(project.modalImage || project.image) && (
             <div className="rounded-lg overflow-hidden border border-slate-700 shadow-2xl bg-[#0a192f]">
                <img 
                  src={project.modalImage || project.image} 
                  alt={project.title} 
                  className="w-full h-auto object-cover md:hover:scale-[1.02] transition-transform duration-700" 
                />
             </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-slate-700/50">
            {project.metrics.map((m, i) => (
              <div key={i} className="text-center p-3 rounded bg-[#0a192f]/50">
                <div className="text-xl font-bold text-[#64ffda] mb-1">{m.value}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Buttons removed as requested */}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 px-6 w-full text-center relative z-10 ml-0 md:ml-2">
      <div className="max-w-[700px] mx-auto">
        <RevealOnScroll>
          <div className="text-[#64ffda] font-mono mb-4 text-sm md:text-lg tracking-widest">05. WHAT'S NEXT?</div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">Get In Touch</h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            I am currently looking for new opportunities in Software Development and Data Science. 
            Whether you have a question about my research or just want to say hi, my inbox is open.
          </p>
          
          <div className="flex justify-center gap-4">
             <Magnetic>
              <a 
                  href={`mailto:${PROFILE.email}`}
                  className="px-8 py-4 border border-[#64ffda] bg-[#64ffda]/5 text-[#64ffda] font-mono text-sm rounded hover:bg-[#64ffda]/10 transition-all cursor-none flex items-center justify-center gap-2"
              >
                  Say Hello
              </a>
             </Magnetic>
             <Magnetic>
              <a 
                  href="./ROLANCV.pdf"
                  download="ROLANCV.pdf"
                  className="px-8 py-4 bg-[#64ffda] text-[#0a192f] font-mono font-bold text-sm rounded hover:bg-[#64ffda]/80 transition-all flex items-center justify-center gap-2 cursor-none"
              >
                  <Download size={18} /> Download CV
              </a>
             </Magnetic>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.2}>
          {/* REDESIGNED FOOTER SECTION: Icons Only for Contact Info */}
          <div className="flex flex-col items-center justify-center border-t border-slate-800 pt-8 mt-16">
             <div className="text-[#64ffda] font-mono text-xs mb-6 uppercase tracking-widest">Connect with me</div>
             <div className="flex gap-8 justify-center text-slate-300">
               {/* GitHub */}
               <a href={`https://${PROFILE.github}`} className="cursor-none hover:text-[#64ffda] transition-colors p-3 bg-slate-800/50 rounded-full border border-slate-700 hover:border-[#64ffda]/50 group" title="GitHub">
                 <Github size={24} className="group-hover:scale-110 transition-transform"/>
               </a>
               
               {/* Email Icon */}
               <a href={`mailto:${PROFILE.email}`} className="cursor-none hover:text-[#64ffda] transition-colors p-3 bg-slate-800/50 rounded-full border border-slate-700 hover:border-[#64ffda]/50 group" title="Send Email">
                 <Mail size={24} className="group-hover:scale-110 transition-transform"/>
               </a>

               {/* Location Icon (Static with Tooltip effect on hover) */}
               <div className="group relative p-3 bg-slate-800/50 rounded-full border border-slate-700 hover:border-[#64ffda]/50 cursor-none" title="Location">
                 <MapPin size={24} className="group-hover:text-[#64ffda] transition-colors group-hover:scale-110" />
                 <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#112240] text-slate-300 text-xs py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700 shadow-lg pointer-events-none">
                   {PROFILE.location}
                 </span>
               </div>
             </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="w-full py-6 text-center bg-[#020c1b] border-t border-slate-800 relative z-10">
    <div className="px-6">
      <div className="text-[10px] text-slate-600 font-mono">
        &copy; 2025 {PROFILE.name}. All rights reserved.
      </div>
    </div>
  </footer>
);

// ==========================================
// SECTION 8: MAIN APP COMPONENT
// ==========================================

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + Math.random() * 15; 
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(onComplete, 500); 
    }
  }, [progress, onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[99999] bg-[#020c1b] flex flex-col items-center justify-center font-mono text-[#64ffda]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.4 }}
    >
      <div className="w-64 mb-4">
        <div className="flex justify-between text-xs mb-2 text-slate-500">
          <span>SYSTEM_BOOT</span>
          <span>{Math.min(100, Math.floor(progress))}%</span>
        </div>
        <div className="h-1 bg-[#112240] rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-[#64ffda]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <div className="h-8 text-xs text-[#64ffda]/70">
        {progress < 100 ? "> initializing..." : "> access_granted"}
      </div>
    </motion.div>
  );
};

const App = () => {
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Fira+Code:wght@400;500&display=swap');
          html { scroll-behavior: smooth; }
          body { font-family: 'Poppins', sans-serif; cursor: none; background: #020c1b; margin: 0; padding: 0; } 
          .font-mono { font-family: 'Fira Code', monospace; }
          
          ::-webkit-scrollbar { width: 8px; }
          ::-webkit-scrollbar-track { background: #0a192f; }
          ::-webkit-scrollbar-thumb { background: #112240; border-radius: 4px; }
          ::-webkit-scrollbar-thumb:hover { background: #64ffda; }
          
          ::selection { background: #112240; color: #64ffda; }
          
          @media (max-width: 768px) {
            body { cursor: auto; }
          }
        `}
      </style>

      <AnimatePresence>
        {loading && <LoadingScreen key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="bg-[#0a192f] min-h-screen text-slate-300 overflow-x-hidden flex flex-col w-full">
          <ScrollProgressBar />
          <CustomCursor />
          <BackgroundGrid />
          <FloatingIcons />
          <Navbar />

          <main className="flex-grow w-full">
            <Hero />
            <Education />
            <Skills />
            <Projects onProjectClick={setSelectedProject} />
            <Contact />
          </main>
          
          <Footer />

          <AnimatePresence>
            {selectedProject && (
              <ProjectModal 
                key="modal"
                project={selectedProject} 
                onClose={() => setSelectedProject(null)} 
              />
            )}
          </AnimatePresence>

          <SpeedInsights />
        </div>
      )}
    </>
  );
};

export default App;