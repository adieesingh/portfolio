import StatusBar from "@/components/StatusBar";
import SnapshotCard from "@/components/SnapshotCard";
import SectionHeading from "@/components/SectionHeading";
import ProjectsSection, {
  type MoreBuild,
  type Project,
} from "@/components/ProjectsSection";
import CopyEmailButton from "@/components/CopyEmailButton";

const stackGroups = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Java"],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "Express", "Prisma", "Zod", "REST", "Postman"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Data & Infra",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Kubernetes",
      "AWS EC2",
      "Nginx",
      "PM2",
      "CI/CD",
      "Turborepo",
      "Git",
    ],
  },
];

const experience = [
  {
    time: "Apr 2026 — Present",
    role: "Junior Node.js Developer",
    org: "Feat System · Mumbai",
    kind: "Work",
    desc: "Building backend services and REST API integrations in Node.js that connect third-party services with web applications. Work includes 3-way invoice reconciliation against purchase orders and goods receipt notes (quantities, rates, taxes, GSTINs) in PostgreSQL, JSON validation and transformation between APIs, query optimization, and email and calendar integrations with ICS invitations and reusable configuration across projects.",
  },
  {
    time: "Dec 2025 — Mar 2026",
    role: "Full Stack Developer Intern",
    org: "Weblord Infotech",
    kind: "Internship",
    desc: "Worked on a client web application built with React.js and Node.js, where clients fill in and submit their details through forms. Tested the React components and the RESTful APIs, and verified that submitted data was saved and retrieved correctly in the database.",
  },
  {
    time: "2024",
    role: "Bachelor of Engineering",
    org: "Thakur College of Engineering & Technology · CGPA 7.99",
    kind: "Education",
    desc: "Graduated in 2024.",
  },
];

const projects: Project[] = [
  {
    title: "DailyCommit",
    status: "live",
    category: ["fullstack"],
    highlight: "Flagship",
    desc: "Full-stack 30-day study streak and accountability web app. Users add daily tasks and complete 100% of them before midnight in their timezone to maintain a live 30-day commitment grid. Includes a $5/month challenge with online checkout and an automatic 90% ($4.50) refund on completing 30 consecutive days, a free tier, and timezone-aware browser push reminders.",
    tags: ["Next.js", "Web Push", "Payments", "Full-Stack"],
    liveUrl: "https://dailycommit.adarshdev.pro/",
    privateRepo: true,
  },
  {
    title: "Udhaar Saathi",
    status: "live",
    category: ["ai"],
    highlight: "Hackathon",
    desc: "AI collections agent and dues-backed credit platform for small merchants, built for the Paytm Build for India AI Hackathon. Sends polite WhatsApp-style reminders with UPI links in the customer's language, tracks promise-to-pay dates, pauses on disputes, enforces STOP opt-out guardrails, and auto-repays pre-approved credit from collected dues.",
    tags: ["Node.js", "Groq", "Claude API", "Credit Scoring", "AI Agent"],
    liveUrl: "https://udhaar-sathi-phi.vercel.app",
    sourceUrl: "https://github.com/adieesingh/Udhaar-sathi",
  },
  {
    title: "Bowl Like Bumrah",
    status: "live",
    category: ["fullstack"],
    desc: "Browser-first fast bowling action analyzer. Videos stay on the user's device while MediaPipe extracts 33 body landmarks per frame, sending only landmarks to the server for deterministic 0-100 scoring and PostgreSQL leaderboard persistence.",
    tags: ["Next.js", "TypeScript", "MediaPipe", "Prisma", "PostgreSQL"],
    liveUrl: "https://bowl-with-bumrah.vercel.app",
    sourceUrl: "https://github.com/adieesingh/bowl-with-bumrah",
  },
  {
    title: "#MyChaiBreak",
    status: "live",
    category: ["ai", "fullstack"],
    desc: "Campaign microsite for Kadak Chai Co. Users submit chai-break stories, an LLM moderates, tags, and writes a poster caption for each entry, approved stories get a private shareable page, and an admin dashboard handles review.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod", "Vitest"],
    liveUrl: "https://kadak.adarshdev.pro",
    sourceUrl: "https://github.com/adieesingh/kadak-chai",
  },
  {
    title: "URL Shortener",
    status: "live",
    category: ["fullstack"],
    desc: "Self-hosted full-stack URL shortener in a Turborepo monorepo: a Next.js frontend and Express REST APIs for short-URL creation, custom aliases and redirects, with Zod input validation and Prisma/PostgreSQL storage. Deployed on a cloud Linux VM behind an Nginx reverse proxy and PM2, on a custom domain.",
    tags: ["Next.js", "Express", "Prisma", "PostgreSQL", "Zod", "Turborepo"],
    liveUrl: "https://shorturlgenerator.adarshdev.pro",
    sourceUrl: "https://github.com/adieesingh/shortUrl_Monorepo",
  },
  {
    title: "Harness",
    status: "in progress",
    category: ["ai"],
    desc: "A minimal AI coding-agent harness in TypeScript, built from scratch to understand how coding agents work. Streams LLM output and runs read and bash tools in a loop, works with Groq, Anthropic, and OpenAI-compatible APIs, and includes the mypi command-line tool.",
    tags: ["TypeScript", "Anthropic SDK", "OpenAI SDK", "Groq", "CLI"],
    sourceUrl: "https://github.com/adieesingh/harness",
  },
];

const moreBuilds: MoreBuild[] = [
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

const EMAIL = "adarsh.singh.devs@gmail.com";

export default function Home() {
  return (
    <>
      <StatusBar />

      <main className="max-w-[1160px] mx-auto px-6 md:px-10">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center pt-12 md:pt-20 pb-16 md:pb-24">
          <div className="animate-fade-up">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 mb-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-live/30 bg-live/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-live hover:border-live/60 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-live animate-soft-pulse" />
                Open to new roles
              </a>
              <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-dim">
                Backend &amp; Full-Stack · Mumbai, India
              </span>
            </div>

            <h1 className="font-serif text-[3.1rem] sm:text-[4rem] md:text-[4.6rem] leading-[1.02] tracking-[-0.02em] text-ink mb-6">
              Adarsh Singh builds backend systems that{" "}
              <span className="italic text-accent">stay online.</span>
            </h1>

            <p className="text-[1.05rem] md:text-[1.12rem] leading-[1.68] text-ink-dim max-w-[50ch] mb-9">
              Node.js developer at{" "}
              <span className="text-ink font-medium">Feat System</span>, Mumbai —
              designing REST APIs, PostgreSQL schemas with Prisma, and shipping
              self-hosted production apps with Docker, Nginx, and CI/CD.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-bg text-[14px] font-medium hover:bg-accent hover:text-accent-ink transition-colors"
              >
                Selected work
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line-strong bg-surface/60 text-ink text-[14px] font-medium hover:border-ink transition-colors"
              >
                Get in touch
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-faint">
              <a
                href="https://github.com/adieesingh/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/adarsh-singh-116ba0249/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://x.com/AdarshSingh1606/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors"
              >
                X / Twitter ↗
              </a>
            </div>
          </div>

          <SnapshotCard />
        </section>

        {/* About */}
        <section id="about" className="py-16 md:py-20">
          <SectionHeading
            num="01"
            title="About"
            subtitle="Background & technical stack"
          />

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-start">
            <div className="space-y-5 text-[15.5px] leading-[1.75] text-ink-dim max-w-[56ch]">
              <p>
                I&apos;m a backend-focused Node.js developer based in Mumbai, with
                full-stack experience from a React and Node.js internship. My day
                job is building{" "}
                <span className="text-ink font-medium">
                  backend services and REST API integrations
                </span>{" "}
                — finance-adjacent automation like 3-way invoice reconciliation
                (matching invoices to POs and goods receipts), JSON validation
                between systems, and email and calendar integrations with ICS
                invites.
              </p>
              <p>
                Outside of work, I ship side projects on real infrastructure:
                I&apos;m currently running{" "}
                <span className="text-ink font-medium">DailyCommit</span>, a study
                accountability app with payments and timezone-aware push
                reminders, and keeping a self-hosted URL shortener live on a
                cloud Linux VM.
              </p>
              <p>
                I&apos;m also building{" "}
                <span className="text-ink font-medium">Harness</span>, a minimal
                AI coding-agent harness in TypeScript, and I have a genuine
                interest in equity markets and trading.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface divide-y divide-line card-shadow">
              {stackGroups.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-1 sm:grid-cols-[125px_1fr] gap-2.5 sm:gap-4 px-5 py-4 items-baseline"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
                    {group.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11.5px] px-2.5 py-1 rounded-md border border-line/90 bg-surface-muted/65 text-ink-dim"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-16 md:py-20">
          <SectionHeading
            num="02"
            title="Experience"
            subtitle="Roles & education"
          />

          <div className="divide-y divide-line border-b border-line">
            {experience.map((entry) => (
              <div
                key={entry.role}
                className="grid grid-cols-1 md:grid-cols-[190px_1fr] gap-2 md:gap-8 py-7"
              >
                <div className="flex md:flex-col gap-3 md:gap-1.5 items-baseline">
                  <span className="font-mono text-[12px] text-ink-faint">
                    {entry.time}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent">
                    {entry.kind}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-[1.7rem] leading-[1.15] text-ink mb-1">
                    {entry.role}
                  </h3>
                  <div className="text-[13.5px] font-medium text-ink-dim mb-3">
                    {entry.org}
                  </div>
                  <p className="text-[14.5px] leading-[1.7] text-ink-dim max-w-[64ch]">
                    {entry.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 md:py-20">
          <SectionHeading
            num="03"
            title="Projects"
            subtitle="Shipped systems & experiments"
          />

          <ProjectsSection projects={projects} moreBuilds={moreBuilds} />
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 md:py-24">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 sm:px-12 py-14 md:py-20 text-center card-shadow">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-80"
            />

            <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-accent mb-4">
              04 · Contact
            </p>
            <h2 className="font-serif text-[2.6rem] sm:text-[3.4rem] leading-[1.06] tracking-tight text-ink mb-4 max-w-[16ch] mx-auto">
              Let&apos;s build something{" "}
              <span className="italic text-accent">that stays up.</span>
            </h2>
            <p className="text-[15.5px] text-ink-dim max-w-[50ch] mx-auto mb-9 leading-[1.65]">
              Currently looking for a new backend or full-stack role. If
              you&apos;re hiring and something here looks like a fit, reach out.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-bg text-[14px] font-medium hover:bg-accent hover:text-accent-ink transition-colors"
              >
                Send an email ↗
              </a>
              <CopyEmailButton email={EMAIL} />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-[13.5px] text-ink-dim">
              <a
                href="https://github.com/adieesingh/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/adarsh-singh-116ba0249/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://x.com/AdarshSingh1606/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                X / Twitter ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-ink-faint">
          <p className="font-mono text-[11.5px]">
            Adarsh Singh · Built in Mumbai · Deployed with Nginx &amp; PM2
          </p>
          <a
            href="#"
            className="font-mono text-[11.5px] hover:text-ink transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
