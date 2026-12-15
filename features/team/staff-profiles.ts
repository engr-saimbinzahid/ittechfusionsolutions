export interface StaffProfile {
  name: string;
  role: string;
  focus: string | null;
  experience?: string;
  links?: readonly { label: string; href: string }[];
}

export const staffProfiles: readonly StaffProfile[] = [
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
    role: "Cybersecurity Practitioner",
    focus:
      "Holds a BS in Computer Science and EC-Council certifications in ethical hacking and penetration testing. His training also covers Cisco SOC, computer networks, Laravel and Python.",
  },
  {
    name: "Muhammad Mubasher Manzoor",
    role: "CCNA Instructor & Network Administrator",
    focus:
      "Based in Rawalpindi. Microsoft AZ-900 and CCNA certified, with CCNP training and hands-on experience with Cisco routers and switches and MikroTik and Ruijie access points.",
  },
  {
    name: "Malik Saad Ahmed",
    role: "AI & DevOps Engineer",
    focus: "Teaches core AI engineering and DevOps engineering.",
  },
  {
    name: "Muhammad Aslam",
    role: "Security Researcher & Cybersecurity Instructor",
    focus:
      "Specializes in cryptography, AI security, and governance, risk and compliance. A BS Cyber Security gold medalist, he is pursuing an MS in Cyber Security at Air University.",
  },
];
