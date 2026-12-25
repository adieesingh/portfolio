import StatusBar from "@/components/StatusBar";
import Terminal from "@/components/Terminal";
import SectionHeading from "@/components/SectionHeading";

const stack = [
  "JavaScript", "TypeScript", "Python", "SQL", "Java",
  "Node.js", "Express", "React", "Next.js", "Tailwind CSS",
  "PostgreSQL", "MongoDB", "Prisma", "Zod", "Docker",
  "Kubernetes", "AWS EC2", "Nginx", "PM2", "CI/CD",
  "Turborepo", "Postman", "Git",
];

const experience = [
  {
    time: "Apr 2026 — present",
    role: "Junior Node.js Developer",
    org: "Feat System, Mumbai",
    desc: "Building backend services and REST API integrations in Node.js that connect third-party services with web applications. Work includes 3-way invoice reconciliation against purchase orders and goods receipt notes (quantities, rates, taxes, GSTINs) in PostgreSQL, JSON validation and transformation between APIs, query optimization, and email and calendar integrations with ICS invitations and reusable configuration across projects.",
  },
  {
    time: "Dec 2025 — Mar 2026",
    role: "Full Stack Developer Intern",
    org: "Weblord Infotech",
    desc: "Worked on a client web application built with React.js and Node.js, where clients fill in and submit their details through forms. Tested the React components and the RESTful APIs, and verified that submitted data was saved and retrieved correctly in the database.",
  },
  {
    time: "2024",
    role: "Bachelor of Engineering",
    org: "Thakur College of Engineering & Technology · CGPA 7.99",
    desc: "Graduated in 2024.",
  },
];

type Project = {
  title: string;
  status: "live" | "in progress";
  desc: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  privateRepo?: boolean;
};

const projects: Project[] = [
  {
    title: "DailyCommit",
    status: "live",
    desc: "Full-stack 30-day study streak and accountability web app. Users add daily tasks and complete 100% of them before midnight in their timezone to maintain a live 30-day commitment grid. Includes a $5/month challenge with online checkout and an automatic 90% ($4.50) refund on completing 30 consecutive days, a free tier, and timezone-aware browser push reminders.",
    tags: ["Next.js", "Web Push", "Payments", "Full-Stack"],
    liveUrl: "https://dailycommit.adarshdev.pro/",
    privateRepo: true,
  },
  {
    title: "Udhaar Saathi",
    status: "live",
    desc: "AI collections agent and dues-backed credit platform for small merchants, built for the Paytm Build for India AI Hackathon. Sends polite WhatsApp-style reminders with UPI links in the customer's language, tracks promise-to-pay dates, pauses on disputes, enforces STOP opt-out guardrails, and auto-repays pre-approved credit from collected dues.",
    tags: ["Node.js", "Groq", "Claude API", "Credit Scoring", "AI Agent"],
    liveUrl: "https://udhaar-sathi-phi.vercel.app",
    sourceUrl: "https://github.com/adieesingh/Udhaar-sathi",
  },
  {
    title: "Bowl Like Bumrah",
    status: "live",
    desc: "Browser-first fast bowling action analyzer. Videos stay on the user's device while MediaPipe extracts 33 body landmarks per frame, sending only landmarks to the server for deterministic 0-100 scoring and PostgreSQL leaderboard persistence.",
    tags: ["Next.js", "TypeScript", "MediaPipe", "Prisma", "PostgreSQL"],
    liveUrl: "https://bowl-with-bumrah.vercel.app",
    sourceUrl: "https://github.com/adieesingh/bowl-with-bumrah",
  },
  {
    title: "#MyChaiBreak",
    status: "live",
    desc: "Campaign microsite for Kadak Chai Co. Users submit chai-break stories, an LLM moderates, tags, and writes a poster caption for each entry, approved stories get a private shareable page, and an admin dashboard handles review.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod", "Vitest"],
    liveUrl: "https://kadak.adarshdev.pro",
    sourceUrl: "https://github.com/adieesingh/kadak-chai",
  },
  {
    title: "URL Shortener",
    status: "live",
    desc: "Self-hosted full-stack URL shortener in a Turborepo monorepo: a Next.js frontend and Express REST APIs for short-URL creation, custom aliases and redirects, with Zod input validation and Prisma/PostgreSQL storage. Deployed on a cloud Linux VM behind an Nginx reverse proxy and PM2, on a custom domain.",
    tags: ["Next.js", "Express", "Prisma", "PostgreSQL", "Zod", "Turborepo"],
    liveUrl: "https://shorturlgenerator.adarshdev.pro",
    sourceUrl: "https://github.com/adieesingh/shortUrl_Monorepo",
  },
  {
    title: "Harness",
    status: "in progress",
    desc: "A minimal AI coding-agent harness in TypeScript, built from scratch to understand how coding agents work. Streams LLM output and runs read and bash tools in a loop, works with Groq, Anthropic, and OpenAI-compatible APIs, and includes the mypi command-line tool.",
    tags: ["TypeScript", "Anthropic SDK", "OpenAI SDK", "Groq", "CLI"],
    sourceUrl: "https://github.com/adieesingh/harness",
  },
];

const moreBuilds = [
  {
    title: "AI Voice Interview",
    desc: "Pick a role, talk to an AI interviewer in real time, and get the interview saved and reviewed.",
    tags: ["OpenAI Realtime", "Deepgram", "Bun", "Express", "Prisma"],
    sourceUrl: "https://github.com/adieesingh/Ai-Interview",
  },
  {
    title: "Multi-Tenant Inventory SaaS",
    desc: "Products, variants, suppliers, purchase orders, sales, and stock movements per organization.",
    tags: ["Turborepo", "Next.js", "Express", "Prisma", "PostgreSQL"],
    sourceUrl: "https://github.com/adieesingh/Multi-Tenant-Inventory-SaaS",
  },
  {
    title: "Draw",
    desc: "Real-time collaborative drawing app with rooms, shapes, and freehand drawing over WebSockets.",
    tags: ["Next.js", "Express", "WebSockets", "Prisma", "Turborepo"],
    sourceUrl: "https://github.com/adieesingh/Draw",
  },
];

export default function Home() {
  return (
    <>
      <StatusBar />

      {/* Hero */}
      <header className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-14 items-center px-[5vw] pt-[6vh] md:pt-[9vh] pb-[8vh]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-teal uppercase tracking-[0.12em] mb-5">
            <span className="text-ink-faint">//</span> status: open to work
          </div>
          <h1 className="font-mono font-bold text-[2.1rem] md:text-[3.4rem] leading-[1.1] tracking-tight mb-5">
            Adarsh Singh
            <br />
            builds backend <span className="text-teal">systems</span>
            <br />
            that stay online.
          </h1>
          <p className="text-ink-dim text-[1.05rem] max-w-[46ch] mb-8">
            Backend-focused Node.js developer at <b className="text-ink font-semibold">Feat System</b>, Mumbai —
            building REST APIs, designing PostgreSQL schemas with Prisma, and shipping production apps with Docker,
            Nginx and CI/CD.
          </p>
          <div className="flex gap-3.5 flex-wrap">
            <a
              href="#projects"
              className="font-mono text-[13px] font-bold px-6 py-3 rounded-md bg-teal text-bg border border-teal hover:-translate-y-0.5 transition-transform"
            >
              view projects
            </a>
            <a
              href="#contact"
              className="font-mono text-[13px] px-6 py-3 rounded-md border border-line text-ink hover:border-teal hover:text-teal hover:-translate-y-0.5 transition-all"
            >
              get in touch
            </a>
          </div>
        </div>

        <Terminal />
      </header>

      {/* About */}
      <section id="about" className="max-w-[1280px] mx-auto px-[5vw] py-[6vh]">
        <SectionHeading num="01" title="about" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="text-ink-dim space-y-4">
            <p>
              I&apos;m a backend-focused Node.js developer based in Mumbai, with full-stack experience from a React
              and Node.js internship. My day job is building{" "}
              <b className="text-ink font-semibold">backend services and REST API integrations</b> — finance-adjacent
              automation like 3-way invoice reconciliation (matching invoices to POs and goods receipts), JSON
              validation between systems, and email and calendar integrations with ICS invites.
            </p>
            <p>
              Outside of work, I ship side projects on real infrastructure: I&apos;m currently running{" "}
              <b className="text-ink font-semibold">DailyCommit</b>, a study accountability app with payments and
              timezone-aware push reminders, and keeping a self-hosted URL shortener live on a cloud Linux VM.
            </p>
            <p>
              I&apos;m also building <b className="text-ink font-semibold">Harness</b>, a minimal AI coding-agent
              harness in TypeScript, and I have a genuine interest in equity markets and trading.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 content-start">
            {stack.map((item) => (
              <span
                key={item}
                className="font-mono text-xs px-3 py-1.5 rounded-md border border-line bg-bg-card text-ink-dim"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-[1280px] mx-auto px-[5vw] py-[6vh]">
        <SectionHeading num="02" title="experience" />
        <div>
          {experience.map((entry, i) => (
            <div
              key={entry.role}
              className={`grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-2 sm:gap-6 py-5 border-t border-line ${
                i === experience.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="font-mono text-xs text-ink-faint pt-0.5">{entry.time}</div>
              <div>
                <div className="font-semibold text-[1.05rem] mb-1">{entry.role}</div>
                <div className="font-mono text-[13px] text-teal mb-2.5">{entry.org}</div>
                <p className="text-ink-dim text-[0.95rem] max-w-[62ch]">{entry.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-[1280px] mx-auto px-[5vw] py-[6vh]">
        <SectionHeading num="03" title="projects" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col p-6 rounded-xl border border-line bg-bg-card hover:border-teal hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <span
                  className={`flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full ${
                    project.status === "live"
                      ? "text-teal before:bg-teal"
                      : "text-amber before:bg-amber"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <p className="text-ink-dim text-[0.92rem] mb-4 flex-1">{project.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10.5px] text-ink-faint border border-line rounded px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 font-mono text-[12.5px]">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-dim hover:text-teal border-b border-transparent hover:border-teal transition-colors"
                  >
                    live site ↗
                  </a>
                )}
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-dim hover:text-teal border-b border-transparent hover:border-teal transition-colors"
                  >
                    source ↗
                  </a>
                )}
                {project.privateRepo && (
                  <span className="text-ink-faint text-[11.5px]">private repo</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint mb-4">
            <span className="text-teal">//</span> more builds on github
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {moreBuilds.map((build) => (
              <a
                key={build.title}
                href={build.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-5 rounded-xl border border-line bg-bg-card/60 hover:border-teal transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-[0.98rem] group-hover:text-teal transition-colors">
                    {build.title}
                  </h4>
                  <span className="font-mono text-xs text-ink-faint group-hover:text-teal transition-colors">
                    ↗
                  </span>
                </div>
                <p className="text-ink-dim text-[0.86rem] mb-3 flex-1">{build.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {build.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] text-ink-faint border border-line rounded px-1.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-[1280px] mx-auto px-[5vw] py-[6vh]">
        <div className="text-center rounded-2xl border border-line bg-bg-card px-[5vw] py-14">
          <h2 className="font-mono text-3xl font-bold mb-3.5">Let&apos;s build something that stays up.</h2>
          <p className="text-ink-dim mb-8">
            Open to full-stack and backend roles — reach out if something here&apos;s a fit.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="mailto:adarsh.singh.devs@gmail.com"
              className="font-mono text-[13px] font-bold px-6 py-3 rounded-md bg-teal text-bg border border-teal hover:-translate-y-0.5 transition-transform"
            >
              email me
            </a>
            <a
              href="https://github.com/adieesingh/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] px-6 py-3 rounded-md border border-line text-ink hover:border-teal hover:text-teal hover:-translate-y-0.5 transition-all"
            >
              github
            </a>
            <a
              href="https://www.linkedin.com/in/adarsh-singh-116ba0249/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] px-6 py-3 rounded-md border border-line text-ink hover:border-teal hover:text-teal hover:-translate-y-0.5 transition-all"
            >
              linkedin
            </a>
            <a
              href="https://x.com/AdarshSingh1606/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] px-6 py-3 rounded-md border border-line text-ink hover:border-teal hover:text-teal hover:-translate-y-0.5 transition-all"
            >
              x / twitter
            </a>
          </div>
        </div>
      </section>

      <footer className="text-center px-[5vw] pt-9 pb-12 font-mono text-[11.5px] text-ink-faint">
        built by adarsh singh · deployed like everything else i ship — with nginx and a little too much pm2
      </footer>
    </>
  );
}
