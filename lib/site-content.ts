export const site = {
  name: "Benjamin H. Shimer",
  domain: "benjaminshimer.com",
  canonicalUrl: "https://www.benjaminshimer.com",
  title: "Benjamin H. Shimer | Technical Intelligence Analyst",
  description:
    "Technical Intelligence Analyst specializing in OPIR, ELINT, SIGINT, radar analysis, missile intelligence, and scientific & technical intelligence supporting national security.",
  location: "Dayton, Ohio",
  linkedin: "https://www.linkedin.com/in/benjaminshimer/",
} as const;

export const hero = {
  status: "✦ AVAILABLE FOR WORK",
  titlePrimary: "Intelligence",
  titleSecondary: "Analyst",
  description:
    "Technical intelligence professional working across OPIR, ELINT, radar analysis, scientific & technical intelligence, and engineering-focused problem solving.",
  phrases: [
    "OPIR Intelligence",
    "Electronic Signals Intelligence",
    "Radar & RF Analysis",
    "Scientific & Technical Intelligence",
    "Missile & Space Intelligence",
    "Electrical Engineering Technology",
  ],
  tags: ["OPIR", "ELINT", "SIGINT", "RADAR ANALYSIS", "S&T INTELLIGENCE"],
} as const;

export const about = {
  paragraph:
    "I’m an Air Force vet turned engineer with a background in intelligence. In my current role, I focus on technical missile analysis and characterization. In my down time, I am very interested in studying foreign languages and cultures. When I’m not diving into math and science, I balance things out by getting outdoors on my bike or playing guitar.",
  quote: "Translating complex problems into decisions that matter.",
} as const;

export const experience = [
  {
    company: "Altamira Technologies Corporation",
    role: "Persistent Infrared (PIR) Analyst",
    dates: "May 2026 – Present",
    location: "Wright-Patterson AFB, OH",
    summary:
      "Supporting technical intelligence missions through OPIR analysis, missile launch characterization, space activity monitoring, strategic threat analysis, database modernization, and intelligence reporting.",
    details: [
      "Analyze OPIR data to support missile launch characterization and broader technical intelligence assessments.",
      "Monitor space-related activity and integrate multiple sources of information into strategic threat analysis.",
      "Support modernization of technical databases, structured knowledge management, and analytic workflows.",
      "Produce clear technical intelligence reporting for national security customers and decision-makers.",
    ],
    tags: ["OPIR", "MISSILE INTELLIGENCE", "SPACE INTELLIGENCE", "S&T", "THREAT ANALYSIS"],
  },
  {
    company: "United States Air Force",
    role: "Scientific & Technical Intelligence Analyst",
    dates: "Oct. 2023 – May 2026",
    location: "Wright-Patterson AFB, OH",
    summary:
      "Performed ELINT and radar analysis, emitter identification, signal parameter analysis, technical reporting, and analyst mentorship.",
    details: [
      "Conducted ELINT and radar analysis to identify, characterize, and assess electronic emitters.",
      "Performed signal parameter analysis and technical exploitation using scientific and technical intelligence methods.",
      "Produced technical reporting that translated complex signal and radar information into clear analytic findings.",
      "Mentored analysts and supported consistent analytic standards, technical development, and knowledge sharing.",
    ],
    tags: ["ELINT", "RADAR ANALYSIS", "SIGINT", "S&T", "EMITTER ANALYSIS"],
  },
] as const;

export const education = [
  {
    school: "Old Dominion University",
    program: "B.S. Electrical Engineering Technology",
    dates: "Expected May 2028",
  },
  {
    school: "Community College of the Air Force",
    program: "Intelligence Studies & Technology",
    dates: "Oct. 2024 – Oct. 2025",
  },
] as const;

export const training = [
  { provider: "National Security Agency (NSA)", title: "SIGE-3813 Electronic Attack", date: "Feb. 2026" },
  { provider: "National Security Agency (NSA)", title: "SIGE-3812 Scheduled Waveforms & Missile Guidance", date: "Feb. 2026" },
  { provider: "National Security Agency (NSA)", title: "SIGE-3811 Doppler Radar & Corridor Analysis", date: "Feb. 2026" },
  { provider: "National Security Agency (NSA)", title: "SIGE-3810 Intermediate Technical ELINT Analysis", date: "Dec. 2025" },
  { provider: "National Security Agency (NSA)", title: "SIGE-2810 Introduction to Radar Theory", date: "Oct. 2024" },
  { provider: "National Security Agency (NSA)", title: "MATH-1030 Mathematics for SIGINT", date: "Sept. 2024" },
  { provider: "Department of the Air Force", title: "Apprentice Electronic Signals Intelligence Analysis Course", date: "May 2024" },
] as const;

export const skillGroups = [
  { label: "INTELLIGENCE DISCIPLINES", skills: ["Scientific & Technical Intelligence", "Electronic Warfare", "ELINT", "SIGINT", "OPIR", "Multi-INT", "ISR", "Missile Intelligence", "Space Intelligence", "Strategic Intelligence", "Threat Assessment"] },
  { label: "RADAR & SIGNAL ANALYSIS", skills: ["Radar Signal Analysis", "Radar Theory", "Signal Parameter Extraction", "Specific Emitter Identification", "Digital Signal Processing", "Electronic Order of Battle", "Emitter Identification", "Emitter Exploitation", "Missile Launch Detection", "Missile Launch Characterization"] },
  { label: "ANALYSIS & REPORTING", skills: ["Technical Intelligence Reporting", "Structured Analytic Techniques", "Classified Research", "Knowledge Management"] },
  { label: "TECHNICAL TOOLS", skills: ["EWIRDB", "WRANGLER", "CED", "MIST", "MARTES", "Willow", "Flexible Flyer", "Microsoft Office"] },
] as const;

export const projects = [
  { title: "Radar Equation Calculator", slug: "/projects/radar-equation-calculator", eyebrow: "RADAR ANALYSIS", description: "Interactive exploration of the monostatic radar equation with parameter controls, received-power calculations, wavelength output, and range visualization.", tags: ["RADAR", "RF", "ENGINEERING"] },
  { title: "RF Signal Visualizer", slug: "/projects/rf-signal-visualizer", eyebrow: "SIGNAL ANALYSIS", description: "Synthetic RF pulse-train visualization for exploring carrier frequency, pulse width, PRF, PRI, and duty cycle relationships.", tags: ["RF", "SIGNALS", "DSP"] },
] as const;

export const languages = [
  { language: "English", proficiency: "Native or bilingual proficiency", flag: "/us.svg", flagAlt: "United States flag" },
  { language: "German", proficiency: "Intermediate / limited working proficiency", flag: "/de.svg", flagAlt: "German flag" },
  { language: "Russian", proficiency: "Elementary proficiency", flag: "/ru.svg", flagAlt: "Russian flag" },
] as const;
