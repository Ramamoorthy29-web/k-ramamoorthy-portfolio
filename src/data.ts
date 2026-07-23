/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Experience, Education, Certification, Award, Hackathon, Leadership, Skill } from './types';

export const personalInfo = {
  name: "K RAMAMOORTHY",
  title: "Blockchain Developer · Full-Stack Developer · Cybersecurity Enthusiast",
  phone: "+91 81229 27202",
  email: "ramkannan4503@gmail.com",
  linkedin: "linkedin.com/in/ramamoorthy-k-092920338",
  location: "Madurai, TN",
  availability: "Immediate · On-Site / Remote / Hybrid / Relocation",
  languages: ["Tamil (Native)", "English (Professional)"],
  interests: ["Blockchain Technology", "Cybersecurity Research", "Full-Stack Development", "Open-Source Contribution", "AI/ML"],
  summary: "Results-driven Computer Science undergraduate (CGPA 7.35/10) with hands-on expertise in Blockchain, IoT, and Cybersecurity. Architected 4 end-to-end projects — including an award-winning IoT Emergency SOS System (Best Innovation, TECHDAY 2026) and a Blockchain Certificate Verification platform that cut verification time from days to under 5 seconds. Dual NPTEL Elite Certifications (IIT Kharagpur, IIT Madras); recognised at two national-level hackathons in 2026. Spearheaded the college Cybersecurity Club as Student Coordinator. Seeking a Software Development, Blockchain, or Cybersecurity role to deliver measurable, high-impact results."
};

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "BharatChain — Blockchain Certificate Verification System",
    company: "Hackup Technology Pvt. Ltd. (Industry Internship)",
    role: "Blockchain Developer",
    date: "Dec 2025 – Jan 2026",
    techStack: ["React.js", "Node.js", "Solidity", "Ethereum", "Hardhat", "IPFS", "SHA-256"],
    category: "blockchain",
    points: [
      "Architected a tamper-proof digital certificate platform on the Ethereum blockchain, fully eliminating certificate fraud for academic institutions.",
      "Accelerated certificate verification time from days to under 5 seconds using QR-code verification, IPFS storage, and SHA-256 hashing; deployed via Hardhat with a React.js/Node.js full-stack interface."
    ]
  },
  {
    id: "proj-2",
    title: "Emergency SOS Alert System — IoT Real-Time Distress Monitoring",
    company: "Akshaya College of Engineering and Technology",
    date: "Jan 2026",
    techStack: ["ESP32", "Python (Flask)", "HTML", "JavaScript", "Wi-Fi", "IoT"],
    category: "iot",
    award: "Best Innovation / Best Contribution to Society Award at TECHDAY 2026",
    points: [
      "Engineered a real-time SOS system using ESP32 transmitting distress signals (GPS, device ID, timestamp) to a Flask backend with a live monitoring dashboard for responder teams.",
      "Clinched the Best Innovation / Best Contribution to Society Award at TECHDAY 2026, Akshaya College of Engineering and Technology."
    ]
  },
  {
    id: "proj-3",
    title: "AI-Powered Cyber Defense Suite for Digital Infrastructure",
    company: "Akshaya College of Engineering and Technology",
    date: "Aug 2025",
    techStack: ["Python", "ML", "Network Monitoring", "Threat Intelligence"],
    category: "ai-ml",
    points: [
      "Pioneered an AI-driven cybersecurity platform detecting malware, phishing, ransomware, intrusions, and zero-day attacks in real time using trained ML models.",
      "Operationalised network anomaly detection and log classification pipelines with a modular architecture for enterprise-scale deployment."
    ]
  },
  {
    id: "proj-4",
    title: "Smart Parking System — IoT Real-Time Slot Monitoring",
    company: "Akshaya College of Engineering and Technology",
    date: "Jan 2024 – Apr 2024",
    techStack: ["Arduino", "ESP32", "Raspberry Pi", "IR/Ultrasonic Sensors", "Cloud DB"],
    category: "iot",
    award: "Best Innovation Award at Demo Day Project Contest",
    points: [
      "Engineered an IoT-powered parking solution using ultrasonic/IR sensors and a cloud-connected dashboard for real-time slot availability, easing urban traffic congestion.",
      "Earned the Best Innovation Award at Demo Day for an innovative IoT + AI application to real-world urban infrastructure challenges."
    ]
  }
];

export const experience: Experience[] = [
  {
    id: "exp-1",
    role: "Blockchain & IoT Intern",
    company: "Hackup Technology Pvt. Ltd.",
    location: "Coimbatore",
    duration: "Dec 2025 – Jan 2026",
    category: "blockchain",
    credentials: "EC-Council Academia Partner · MSME Registered",
    points: [
      "Delivered an industry-grade Blockchain + IoT project under direct CEO mentorship, partnering with cross-functional teams to deploy a decentralised certificate platform.",
      "Gained production-level expertise in Ethereum smart contract development, IPFS distributed storage, and full-stack web architecture."
    ]
  },
  {
    id: "exp-2",
    role: "Cybersecurity Intern",
    company: "Hackup Technology Pvt. Ltd.",
    location: "Coimbatore",
    duration: "Jun 2023 – Jul 2023",
    category: "cybersecurity",
    credentials: "EC-Council Academia Partner · MSME Registered · Cert No. ACE2306230742",
    points: [
      "Cultivated practical skills in identifying and countering cyber threats, implementing security tools and frameworks under expert mentorship.",
      "Strengthened proficiency in network security and data security practices; earned Certificate of Completion (Cert No. ACE2306230742)."
    ]
  }
];

export const education: Education[] = [
  {
    id: "edu-1",
    degree: "B.E. in Computer Science and Engineering",
    school: "Akshaya College of Engineering and Technology (Autonomous)",
    location: "Coimbatore, Tamil Nadu",
    duration: "Sep 2023 – 2027 (Pursuing)",
    cgpa: "7.35 / 10.0",
    coursework: ["Data Structures & Algorithms", "DBMS", "Computer Networks", "OS", "Software Engineering", "Cybersecurity", "Web Dev", "OOP"],
    points: [
      "Contributed as an active member of the Cybersecurity Club, competing in inter-college hackathons and national CTF (Capture The Flag) competitions."
    ]
  },
  {
    id: "edu-2",
    degree: "HSC (Class XII)",
    school: "PKN Boys Higher Secondary School",
    location: "Madurai, Tamil Nadu",
    duration: "2023",
    percentage: "79%"
  }
];

export const hackathons: Hackathon[] = [
  {
    id: "hack-1",
    name: "Maker's Arena 2.0",
    award: "Certificate of Merit",
    organizer: "AIC RAISE, Rathinam Technical Campus (supported by Atal Innovation Mission, MeitY Startup Hub & StartupTN)",
    date: "26–27 Jun 2026",
    details: [
      "Distinguished for exceptional innovation, technical skill, and perseverance through 24 hours of intensive hardware building and pitch workshops."
    ]
  },
  {
    id: "hack-2",
    name: "“OS – Bug Bounty Challenge”",
    award: "National-Level Competition Winner/Participant",
    organizer: "Centre for Development of Advanced Computing (C-DAC), Chennai",
    date: "7–8 Jul 2026",
    details: [
      "Partnered with a multi-member team on operating-systems-focused vulnerability identification and reporting during the national-level challenge."
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    name: "NPTEL Elite — Programming in Java (76%)",
    issuer: "IIT Kharagpur via SWAYAM",
    date: "Jul–Oct 2025"
  },
  {
    id: "cert-2",
    name: "NPTEL — Cyber Security and Privacy (58%)",
    issuer: "IIT Madras via SWAYAM",
    date: "Jul–Oct 2025"
  },
  {
    id: "cert-3",
    name: "Ethical Hacking and Cyber Security",
    issuer: "Hackup Technology Pvt. Ltd.",
    date: "Jul 2025"
  },
  {
    id: "cert-4",
    name: "Cyber Hygiene & Defensive Security",
    issuer: "2-Day Workshop · Akshaya College of Engineering and Technology",
    date: "May 2025"
  },
  {
    id: "cert-5",
    name: "Cybersecurity Internship Certificate",
    issuer: "Hackup Technology Pvt. Ltd.",
    date: "Jul 2025"
  },
  {
    id: "cert-6",
    name: "Certificate of Merit — Maker's Arena 2.0 (AIC RAISE, 24-hour hardware build)",
    issuer: "AIC RAISE",
    date: "26–27 Jun 2026"
  }
];

export const awards: Award[] = [
  {
    id: "award-1",
    title: "Best Innovation / Best Contribution to Society Award",
    event: "TECHDAY 2026 (Mar 14, 2026)",
    issuer: "Akshaya College of Engineering and Technology",
    year: "2026",
    description: "Awarded for the Emergency SOS Alert System (IoT Real-Time Distress Monitoring)."
  },
  {
    id: "award-2",
    title: "Best Innovation Award",
    event: "Demo Day Project Contest",
    issuer: "Akshaya College of Engineering and Technology",
    year: "2024",
    description: "Awarded for the Smart Parking System (IoT + AI for urban infrastructure)."
  },
  {
    id: "award-3",
    title: "NPTEL Elite Badge",
    event: "Java Certification Exam",
    issuer: "IIT Kharagpur",
    year: "2025",
    description: "Ranked among top performers out of 26,183 certified candidates in Programming in Java."
  }
];

export const leadership: Leadership[] = [
  {
    id: "lead-1",
    role: "Student Coordinator — Cybersecurity Club (Cyber Club)",
    organization: "Akshaya College of Engineering and Technology, Coimbatore",
    duration: "Jun 2024 – Present",
    points: [
      "Spearheaded 10+ workshops and training sessions on ethical hacking, cyber safety, and digital forensics for 50+ active club members.",
      "Orchestrated inter-college cybersecurity competitions, driving a measurable rise in student participation."
    ]
  },
  {
    id: "lead-2",
    role: "Jury Member — Science Expo 2025",
    organization: "Unit Matriculation Higher Secondary School",
    duration: "2025",
    points: [
      "Served as a jury member evaluating student science projects for innovation and real-world impact."
    ]
  }
];

export const skills: Skill[] = [
  // Languages
  { name: "Python", category: "languages", level: 90 },
  { name: "Java", category: "languages", level: 85 },
  { name: "C++", category: "languages", level: 80 },
  { name: "JavaScript", category: "languages", level: 88 },
  { name: "HTML5 & CSS3", category: "languages", level: 95 },
  
  // Frameworks
  { name: "React.js", category: "frameworks", level: 90 },
  { name: "Node.js", category: "frameworks", level: 85 },
  { name: "Express.js", category: "frameworks", level: 82 },
  { name: "Flask", category: "frameworks", level: 75 },
  
  // Blockchain
  { name: "Ethereum", category: "blockchain", level: 88 },
  { name: "Solidity", category: "blockchain", level: 90 },
  { name: "Hardhat", category: "blockchain", level: 85 },
  { name: "Smart Contracts", category: "blockchain", level: 90 },
  { name: "IPFS (Pinata)", category: "blockchain", level: 80 },
  { name: "SHA-256 Hashing", category: "blockchain", level: 92 },
  
  // Cybersecurity
  { name: "Ethical Hacking", category: "cybersecurity", level: 85 },
  { name: "Network Security", category: "cybersecurity", level: 88 },
  { name: "Threat Intelligence", category: "cybersecurity", level: 82 },
  { name: "Log Analysis", category: "cybersecurity", level: 80 },
  { name: "CTF Competitions", category: "cybersecurity", level: 84 },
  
  // AI/ML
  { name: "Machine Learning", category: "ai-ml", level: 78 },
  { name: "Anomaly Detection", category: "ai-ml", level: 82 },
  { name: "AI Threat Detection", category: "ai-ml", level: 80 },
  
  // Tools & Platforms
  { name: "Git & GitHub", category: "tools", level: 90 },
  { name: "Linux", category: "tools", level: 85 },
  { name: "VS Code", category: "tools", level: 92 },
  { name: "Postman", category: "tools", level: 85 },
  { name: "MySQL", category: "tools", level: 80 }
];
