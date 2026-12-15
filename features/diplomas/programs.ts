export const diplomaFormats = [
  {
    id: "six-months",
    duration: "6 months",
    summary: "Specialize in AI or cloud and networking.",
    programs: [
      [
        "ai-ml",
        "Artificial Intelligence, Machine Learning & Autonomous Agents",
      ],
      [
        "cloud-networking",
        "Enterprise Cloud Computing & Cisco Network Infrastructure",
      ],
    ],
  },
  {
    id: "one-year",
    duration: "1 year",
    summary: "Build skills across a full year of specialized study.",
    programs: [
      ["cybersecurity", "Cybersecurity, Ethical Hacking & SOC Operations"],
      ["full-stack-devops", "Full-Stack Software Engineering & Cloud DevOps"],
    ],
  },
  {
    id: "two-years",
    duration: "2 years",
    summary:
      "Develop technical foundations and build toward an applied project.",
    programs: [["two-year-diploma", "Two-year IT diploma"]],
  },
] as const;

export function diplomaInquiryMessage(program: string) {
  const name = diplomaFormats
    .flatMap(({ programs }) => [...programs])
    .find(([id]) => id === program)?.[1];
  return name
    ? `I’m interested in the ${name} program. Please share details about the next intake and enrollment.`
    : "";
}
