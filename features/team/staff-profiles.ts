import { chiefExecutive, graphicsLead } from "@/features/landing/data/content";

export interface StaffProfile {
  name: string;
  role: string;
  focus: string;
  experience?: string;
  links?: readonly { label: string; href: string }[];
}

export const staffProfiles: readonly StaffProfile[] = [
  {
    ...chiefExecutive,
    experience: "2+ years of professional experience",
    focus:
      "Mehwish is an IT professional and entrepreneur with expertise in WordPress development, cybersecurity, graphic design, Canva, and video editing. As CEO and co-founder, she helps businesses and individuals build secure, easy-to-use websites, create digital content, and run performance-focused campaigns with Google Ads and Meta Ads.",
  },
  {
    ...graphicsLead,
    experience: "2+ years of professional experience",
    focus:
      "Leads graphic design at IT TechFusion Solutions and uses Canva and Adobe Creative Suite to develop visual materials across the company’s services and Academy programs.",
  },
  {
    name: "Mudassar Majeed",
    role: "AI Automation & AI Native Engineer",
    experience: "2+ years of professional experience",
    focus:
      "Has spent the past three years building full-stack applications and automations, including systems that saved international clients hundreds of dollars.",
  },
  {
    name: "Muhammad Ishfaq",
    role: "Data Analyst & Python Developer",
    experience: "2 years of freelance data and business analysis",
    focus:
      "Builds dashboards and reports, with internship experience in exploratory data analysis, predictive modeling and Python desktop applications. Holds a BS in Computer Science and completed Codanics’ Python for Data Science program.",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/muhammad-ishfaq-8530b82a6",
      },
      { label: "GitHub", href: "https://github.com/Muhammad-Ishfaqch" },
    ],
  },
  {
    name: "M. Zeeshan Zafar",
    role: "Full-Stack Developer & Cybersecurity Practitioner",
    experience: "Over five years of full-stack development experience",
    focus:
      "Holds a BS in Computer Science and EC-Council certifications in ethical hacking and penetration testing. Has published research on blockchain security and AI-powered cyberattacks.",
  },
  {
    name: "Muhammad Mubasher Manzoor",
    role: "CCNA Instructor & Network Administrator",
    experience: "2+ years of professional experience",
    focus:
      "Based in Rawalpindi. Microsoft AZ-900 and CCNA certified, with CCNP training and hands-on experience with Cisco routers and switches and MikroTik and Ruijie access points.",
  },
  {
    name: "Malik Saad Ahmed",
    role: "AI & DevOps Engineer",
    experience: "2+ years of professional experience",
    focus:
      "Teaches core AI engineering and DevOps, helping learners understand how software moves from development through deployment and how those practices apply to AI projects.",
  },
  {
    name: "Muhammad Aslam",
    role: "Security Researcher & Cybersecurity Instructor",
    experience: "2+ years of professional experience",
    focus:
      "Specializes in cryptography, AI security, and governance, risk and compliance. A BS Cyber Security gold medalist, he is pursuing an MS in Cyber Security at Air University.",
  },
  {
    name: "Malik Huzaifa Arif",
    role: "Cybersecurity Lecturer & Professional Trainer",
    experience: "Over four years across academia and industry",
    focus:
      "Specializes in security operations, incident response and digital forensics. He teaches defensive security and investigative methods through hands-on labs.",
  },
];
