import type { Post } from "./Journal";

export const referencePosts = [
  {
    slug: "how-to-write-a-software-project-brief",
    title: "How to write a software project brief",
    excerpt:
      "A practical guide to describing what your software needs to do, what it needs to connect to, and how you’ll know it works.",
    category: "Project planning",
    author: "IT TechFusion Solutions",
    is_published: 1,
    image: "/editorial/heroes/portfolio.webp",
    content: `
      <p>A useful brief gives an engineering team enough context to start asking the right questions. A one-page outline can be enough for a first conversation.</p>
      <h2>Start with the people and the problem</h2>
      <p>Say who uses the system, what they do today and where the work breaks down. If a support team copies order information between tools, describe the handoff and what happens when an order is missing. That gives the engineering team a better starting point than a list of screens.</p>
      <h2>List the systems and constraints</h2>
      <p>Note existing platforms, any data that needs to migrate, and who owns access. Mark which integrations are essential for launch. Include known deadlines, budget ranges and accessibility or security requirements. Use anonymized examples and share sensitive data only through a channel agreed with the team.</p>
      <h2>Make the first release testable</h2>
      <p>Separate the work needed on day one from features that can follow. Give each priority a practical acceptance check. For instance, a customer can submit an order, receive confirmation and find that order in their account. Agree who will review the result.</p>
      <p>Use the <a href="/quote">project inquiry form</a> to share your first brief. You can also see <a href="/terms#service-delivery">how we deliver client projects</a>.</p>
    `,
  },
  {
    slug: "turn-technical-training-into-a-portfolio-project",
    title: "Turn technical training into a portfolio project",
    excerpt:
      "Choose a project you can finish, document your decisions and make your work easy for someone else to review.",
    category: "Applied learning",
    author: "IT TechFusion Solutions",
    is_published: 1,
    image: "/editorial/academy/training-lab.webp",
    content: `
      <p>A portfolio project shows how you apply what you’ve learned. Give it a clear audience and a practical finish line so a reviewer can understand it without a walkthrough.</p>
      <h2>Pick one problem you can demonstrate</h2>
      <p>Build a small inventory application, explain a trend using an open dataset, or document how you configured and monitored an isolated lab. Write down who the work serves, what it should do and what success looks like.</p>
      <h2>Make your decisions visible</h2>
      <p>Keep a short record of the tools you chose, what you tested and what you would change. Use public or synthetic data and keep credentials, client details and private records out of your project.</p>
      <h2>Ask for feedback and revise</h2>
      <p>Have a classmate or mentor follow your setup notes. Improve the parts that cause confusion, then show the finished result with a screenshot or demo, a plain-language summary and a short explanation of your contribution.</p>
      <p>Explore the <a href="/diplomas#diploma-journey">two-year diploma journey</a> or browse the <a href="/academy">Academy</a> for other ways to practise.</p>
    `,
  },
] satisfies (Post & { content: string })[];
