import React, { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  Download,
  Briefcase,
  GraduationCap,
  User,
  MapPin,
  Menu,
  X,
  Cpu,
  Wrench,
  ChevronRight,
  Monitor,
  Code,
} from "lucide-react";

// Custom LinkedIn Icon to avoid Vite/lucide-react export issues
const LinkedinIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// --- DATA ---
const PORTFOLIO_DATA = {
  name: "Srajan Gupta",
  role: "Power Electronics Controls Engineer",
  email: "srajan.gupta.712@gmail.com",
  phone: "+91-822-306-0677",
  location: "Bengaluru, India",
  linkedin: "https://linkedin.com/in/srajangupta712",
  summary:
    "A highly motivated power electronics engineer with experience in designing and implementing control systems. Proven ability to develop various control algorithms for HVLV DCDC converters using MATLAB Simulink. Successfully implemented control software on TI C2000 microcontrollers and achieved parallel operation of DC to DC converters.",
  photoUrl: "./Photo_2.png",
  resumeUrl: "/SrajanGuptaResume.pdf",
};

const SKILLS = {
  technical: [
    "Control systems design",
    "Model based development",
    "Application software design",
    "Mathematical modelling and simulation",
    "C programming",
    "Embedded coder",
    "Stateflow",
    "CAD",
    "Product development",
  ],
  software: [
    "MATLAB/Simulink",
    "Code composer studio",
    "CANoe",
    "LTspice",
    "PSIM",
    "Polyspace",
    "Solidworks",
  ],
};

const EXPERIENCE = [
  {
    id: 1,
    role: "Power Electronics Controls Engineer",
    company: "Jaguar Land Rover",
    duration: "07/2022 - Present",
    location: "Bengaluru, India",
    description: [
      "Developed control algorithms for a Phase-Shifted Full-Bridge (PSFB) DCDC converter, including Peak current mode control, Voltage mode control, and Average current mode control.",
      "Designed and simulated the control software using MATLAB Simulink.",
      "Developed state machine and SW architecture for the DCDC HVLV board.",
      "Successfully implemented control algorithms on hardware using the TI C2000 series microcontroller.",
      "Achieved parallel operation of two HVLV DCDC converters for increased power handling capability.",
      "Leading a robotic charging project, demonstrating innovative thinking and problem-solving abilities.",
    ],
  },
  {
    id: 2,
    role: "Research & Development Intern",
    company: "KPMG",
    duration: "05/2021 - 07/2021",
    location: "Gurgaon, India",
    description: [
      "Leveraged analytical skills as an intern at KPMG, a Big 4 accounting firm.",
      "Utilized machine learning expertise to publish a thought paper on 'Role of Machine Learning in Anti-Money Laundering'.",
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    name: "Saffron farm",
    tech: "Hardware / Controls",
    description:
      "An system designed to optimize the environmental parameters for indoor saffron cultivation, ensuring high yield and quality.",
    imageUrl:
      "./Saffron.png",
  },
  {
    id: 2,
    name: "Looks Buddy",
    tech: "Software / Application",
    description:
      "A software application developed to assist users with personalized recommendations. Integrated seamless frontend interfaces with robust backend logic.",
    imageUrl:
      "./LooksBuddy.png",
  },
  {
    id: 3,
    name: "Simply Ship",
    tech: "Logistics / Web",
    description:
      "A comprehensive logistics management platform designed to streamline the shipping process, calculate optimal routes, and track packages in real-time.",
    imageUrl:
      "./SimplyShip.png",
  },
];

const EDUCATION = [
  {
    id: 1,
    degree: "Bachelor's Degree in Electrical Engineering",
    school: "Indian Institute of Technology (IIT), Dhanbad",
    duration: "07/2018 - 05/2022",
    score: "7.29 CGPA",
  },
  {
    id: 2,
    degree: "Senior Secondary Education (Class XII)",
    school: "Central Board of Secondary Education, Bhopal",
    duration: "2017 - 2018",
    score: "91.4%",
  },
  {
    id: 3,
    degree: "Secondary Education (Class X)",
    school: "Central Board of Secondary Education, Bhopal",
    duration: "2015 - 2016",
    score: "9.8 CGPA",
  },
];

// --- COMPONENTS ---

const SectionHeading = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-3 mb-10">
    {Icon && <Icon className="w-8 h-8 text-cyan-400" />}
    <h2 className="text-3xl md:text-4xl font-bold text-slate-100">{title}</h2>
    <div className="h-[1px] flex-grow bg-gradient-to-r from-cyan-400/50 to-transparent ml-4"></div>
  </div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-[#0a0f1c]/90 backdrop-blur-md border-b border-slate-800 py-3" : "bg-transparent py-5"}`}
      >
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <button
            onClick={scrollToTop}
            className="text-xl font-bold tracking-tighter text-slate-100 hover:text-cyan-400 transition-colors"
          >
            SG<span className="text-cyan-400">.</span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-slate-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0f172a] border-b border-slate-800 flex flex-col items-center py-4 shadow-xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="w-full text-center py-3 text-sm font-medium hover:text-cyan-400 hover:bg-slate-800/50 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20 space-y-32">
        {/* HERO SECTION */}
        <section
          id="hero"
          className="min-h-[70vh] flex flex-col-reverse md:flex-row items-center justify-between gap-12"
        >
          <div className="flex-1 space-y-6 text-center md:text-left">
            <h3 className="text-cyan-400 font-mono font-medium tracking-wide">
              Hi, my name is
            </h3>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-100 tracking-tight">
              {PORTFOLIO_DATA.name}.
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-400">
              {PORTFOLIO_DATA.role}
            </h2>
            <p className="max-w-xl text-lg text-slate-400 leading-relaxed mx-auto md:mx-0">
              {PORTFOLIO_DATA.summary}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center md:justify-start">
              <a
                href={PORTFOLIO_DATA.resumeUrl}
                download="SrajanGupta_Resume.pdf"
                className="flex items-center gap-2 px-6 py-3 bg-cyan-500/10 text-cyan-400 border border-cyan-400/50 rounded-lg hover:bg-cyan-500/20 hover:-translate-y-1 transition-all duration-300 font-medium"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>
              <div className="flex gap-4">
                <a
                  href={PORTFOLIO_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 text-slate-400 hover:text-cyan-400 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-all hover:-translate-y-1"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="p-3 text-slate-400 hover:text-cyan-400 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-all hover:-translate-y-1"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Profile Photo Area */}
          <div className="relative group w-64 h-64 md:w-80 md:h-80 mx-auto md:mx-0">
            <div className="absolute inset-0 border-2 border-cyan-400 rounded-2xl translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300 z-0"></div>
            <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden bg-slate-800 grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl">
              <img
                src={PORTFOLIO_DATA.photoUrl}
                alt={PORTFOLIO_DATA.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://ui-avatars.com/api/?name=Srajan+Gupta&background=0D8B93&color=fff&size=512";
                }}
              />
              <div className="absolute inset-0 bg-cyan-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          </div>
        </section>

        {/* ABOUT / INTRO SECTION */}
        <section id="about" className="scroll-mt-24">
          <SectionHeading title="About Me" icon={User} />
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-8 md:p-10 shadow-lg hover:border-slate-700 transition-colors">
            <p className="text-lg leading-relaxed text-slate-300 mb-6">
              I am a dedicated{" "}
              <span className="text-cyan-400 font-medium">
                Power Electronics Controls Engineer
              </span>{" "}
              currently based in Bengaluru, working at Jaguar Land Rover. My
              expertise lies in bridging the gap between mathematical simulation
              and real-world hardware implementation.
            </p>
            <p className="text-lg leading-relaxed text-slate-300">
              I specialize in designing sophisticated control algorithms for
              HVLV DCDC converters and translating them onto high-performance
              microcontrollers like the TI C2000. Whether it's achieving
              parallel operation for power scaling or leading innovative robotic
              charging projects, I thrive on solving complex engineering
              challenges through a model-based development approach.
            </p>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="scroll-mt-24">
          <SectionHeading title="Technical & Software Skills" icon={Cpu} />

          <div className="grid md:grid-cols-2 gap-8">
            {/* Technical Skills */}
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="w-6 h-6 text-cyan-400" />
                <h3 className="text-2xl font-semibold text-slate-200">
                  Technical Skills
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {SKILLS.technical.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-slate-800/50 text-slate-300 rounded-full text-sm font-medium border border-slate-700 hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Software Skills */}
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <Monitor className="w-6 h-6 text-cyan-400" />
                <h3 className="text-2xl font-semibold text-slate-200">
                  Software Tools
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {SKILLS.software.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-cyan-900/10 text-cyan-200 rounded-full text-sm font-medium border border-cyan-800/50 hover:border-cyan-400 hover:bg-cyan-900/30 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="scroll-mt-24">
          <SectionHeading title="Professional Experience" icon={Briefcase} />
          <div className="space-y-8">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="relative pl-8 md:pl-0">
                {/* Timeline Line (Desktop hidden, Mobile visible) */}
                <div className="md:hidden absolute left-0 top-0 bottom-0 w-[2px] bg-slate-800"></div>
                <div className="md:hidden absolute left-[-4px] top-6 w-[10px] h-[10px] rounded-full bg-cyan-400"></div>

                <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-cyan-400/30 transition-all duration-300 group">
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-lg text-slate-400 font-medium mt-1">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-col md:items-end text-sm text-slate-500 font-mono">
                      <span className="bg-slate-800/50 px-3 py-1 rounded-full mb-2">
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3 mt-6">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <ChevronRight className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-slate-300 leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24">
          <SectionHeading title="Featured Projects" icon={Code} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="bg-[#111827] border border-slate-800 rounded-2xl flex flex-col h-full hover:-translate-y-2 hover:border-cyan-400/50 transition-all duration-300 group shadow-lg overflow-hidden"
              >
                <div className="w-full h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-cyan-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img
                    src={project.imageUrl}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-200 mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm font-mono text-cyan-400 mb-4">
                    {project.tech}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="scroll-mt-24">
          <SectionHeading title="Education" icon={GraduationCap} />
          <div className="grid gap-6">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="bg-[#111827] border-l-4 border-l-slate-800 hover:border-l-cyan-400 rounded-r-2xl p-6 md:p-8 transition-all duration-300 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-800/10 to-transparent"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-200">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-slate-400 mt-1">{edu.school}</p>
                </div>
                <div className="flex flex-col md:items-end">
                  <span className="text-cyan-400 font-mono text-sm mb-1">
                    {edu.duration}
                  </span>
                  <span className="inline-block px-3 py-1 bg-slate-800 text-slate-300 rounded-md text-sm font-semibold border border-slate-700">
                    Grade: {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24 pb-10">
          <div className="bg-[#111827] border border-slate-800 rounded-3xl p-10 md:p-16 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
            {/* Background glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none"></div>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6 relative z-10">
              Get In Touch
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 relative z-10">
              I'm currently looking for new opportunities and collaborations.
              Whether you have a question or just want to say hi, I'll try my
              best to get back to you!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10 mb-10">
              <a
                href={`mailto:${PORTFOLIO_DATA.email}`}
                className="flex items-center gap-3 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-900 rounded-xl font-bold transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                <Mail className="w-5 h-5" />
                Say Hello
              </a>
              <a
                href={PORTFOLIO_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold border border-slate-700 hover:border-slate-600 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                <LinkedinIcon className="w-5 h-5" />
                LinkedIn
              </a>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-slate-400 font-mono text-sm relative z-10">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400" />{" "}
                {PORTFOLIO_DATA.phone}
              </div>
              <div className="hidden sm:block text-slate-700">|</div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />{" "}
                {PORTFOLIO_DATA.location}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-[#0a0f1c] py-8 text-center">
        <p className="text-slate-500 text-sm font-mono">
          Designed & Built by Srajan Gupta <br />
          <span className="mt-2 inline-block">
            © {new Date().getFullYear()} All Rights Reserved.
          </span>
        </p>
      </footer>
    </div>
  );
}
