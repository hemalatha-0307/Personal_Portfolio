import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Download,
  Sparkles,
  Github,
  Linkedin,
  Mail,
  Sun,
  Moon,
  GraduationCap,
  Trophy,
  Award,
  MapPin,
  Phone,
  Send,
  Briefcase,
  Code2,
  Cloud,
  Cpu,
  Database,
  Workflow,
  Layers,
  Network,
  Boxes,
  GitBranch,
  Brain,
  ServerCog,
  Wrench,
  CheckCircle2,
  ExternalLink,
  Rocket,
  Zap,
  Target,
  X,
  ZoomIn,
  ZoomOut,
  Medal,
} from "lucide-react";
import { useEffect, useState, type ComponentType } from "react";
import portraitAsset from "@/assets/hero-portrait.png.asset.json";
const portrait = portraitAsset.url;
import futurexCert from "@/assets/futurex-cert.png.asset.json";
import synthetixCert from "@/assets/synthetix-cert.png.asset.json";
import nanohackCert from "@/assets/nanohack-cert.png.asset.json";
import energizeCert from "@/assets/energize-cert.png.asset.json";
import certIntroCloud from "@/assets/cert-intro-cloud.jpg.asset.json";
import certCloudEconomics from "@/assets/cert-cloud-economics.jpg.asset.json";
import certContainersAws from "@/assets/cert-containers-aws.jpg.asset.json";
import certMigratingAws from "@/assets/cert-migrating-aws.jpg.asset.json";
import certDigitalSovereignty from "@/assets/cert-digital-sovereignty.jpg.asset.json";
import certGenaiEssentials from "@/assets/cert-genai-essentials.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hemalatha M — AI Systems & Cloud Engineer" },
      {
        name: "description",
        content:
          "Engineering systems that think, automate, and scale. Portfolio of Hemalatha M — AI Engineer specializing in RAG, cloud-native systems and intelligent automation.",
      },
      { property: "og:title", content: "Hemalatha M — AI Systems & Cloud Engineer" },
      { property: "og:description", content: "Engineering systems that think, automate, and scale." },
    ],
  }),
  component: Index,
});

const navItems = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  
  "Achievements",
  "Certifications",
  "Contact",
];

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const saved = (localStorage.getItem("theme") as "dark" | "light" | null) ?? "dark";
    setTheme(saved);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", theme === "light");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return { theme, toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")) };
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-primary backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function Index() {
  const { theme, toggle } = useTheme();

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid animate-grid-pan opacity-40" />
        <div
          className="absolute top-[-10%] left-[15%] h-[520px] w-[520px] rounded-full blur-3xl"
          style={{ background: "var(--grad-glow)" }}
        />
        <div
          className="absolute top-[10%] right-[-10%] h-[460px] w-[460px] rounded-full blur-3xl opacity-60"
          style={{
            background:
              "radial-gradient(circle, oklch(0.68 0.22 320 / 0.35), transparent 70%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#home" className="flex items-center gap-2.5">
            <span
              className="grid h-9 w-9 place-items-center rounded-lg font-display text-sm font-bold text-primary-foreground"
              style={{ background: "var(--grad-primary)", boxShadow: "var(--shadow-glow)" }}
            >
              HM
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Hemalatha<span className="text-primary">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 rounded-full border border-border bg-card/60 px-1.5 py-1 backdrop-blur-md lg:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card/50 text-foreground backdrop-blur transition-all hover:border-primary/60 hover:text-primary"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full border border-primary/40 px-5 py-2 text-sm font-medium text-primary transition-all hover:bg-primary/10 hover:shadow-[0_0_30px_-5px_var(--primary)] md:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Let's Build
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative mx-auto max-w-7xl px-6 pt-8 pb-24 lg:px-10 lg:pt-14">
        <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/40 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <span className="h-1 w-1 rounded-full bg-primary/80" />
              AI Systems <span className="text-border">•</span> Cloud Engineering{" "}
              <span className="text-border">•</span> Intelligent Automation
            </div>

            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.5rem]">
              <span className="block text-muted-foreground/90 text-2xl sm:text-3xl font-medium mb-3">
                Hi, I'm
              </span>
              <span
                className="block bg-clip-text text-transparent"
                style={{ backgroundImage: "var(--grad-primary)" }}
              >
                Hemalatha M
              </span>
              <span className="mt-4 block text-2xl font-medium text-muted-foreground sm:text-3xl lg:text-[2.2rem] lg:leading-tight">
                Engineering systems that <span className="text-foreground">think</span>,
                <br className="hidden sm:block" /> automate &amp; scale.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              Software Engineer focused on{" "}
              <span className="text-foreground">AI Systems &amp; Cloud</span>. From AI-powered
              retrieval architectures to cloud-native applications and intelligent workflows, I
              turn complex ideas into reliable, production-ready software.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
                style={{ background: "var(--grad-primary)", boxShadow: "var(--shadow-glow)" }}
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/resume.pdf"
                download="Hemalatha-M-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-card"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5 border-t border-border pt-6 text-muted-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Connect</span>
              <div className="flex items-center gap-3">
                {[
                  {
                    Icon: Github,
                    href: "https://github.com/hemalatha-0307",
                    label: "GitHub",
                    external: true,
                  },
                  {
                    Icon: Linkedin,
                    href: "https://www.linkedin.com/in/hemalatha-m07/",
                    label: "LinkedIn",
                    external: true,
                  },
                  {
                    Icon: Mail,
                    href: "mailto:hemalatha280307@gmail.com",
                    label: "Email",
                    external: false,
                  },
                ].map(({ Icon, href, label, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card/40 transition-all hover:border-primary/60 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          <div className="relative mx-auto w-full max-w-[315px] lg:max-w-[365px]">
            <div className="relative aspect-square animate-float-slow">
              <div
                className="absolute -inset-3 rounded-full opacity-80 blur-2xl"
                style={{ background: "var(--grad-primary)" }}
              />
              <div
                className="absolute -inset-1 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, var(--primary), var(--accent), var(--primary))",
                }}
              />

              <div
                className="relative h-full w-full overflow-hidden rounded-full border-2 border-card bg-card"
                style={{ boxShadow: "var(--shadow-elegant)" }}
              >
                <img src={portrait} alt="Hemalatha M" className="h-full w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>

              <div className="absolute -left-4 top-6 rounded-2xl border border-border bg-card/90 px-3 py-2 backdrop-blur-md shadow-lg">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Focus
                </div>
                <div className="font-display text-sm font-semibold">AI Systems</div>
              </div>

              <div className="absolute -right-5 top-1/4 rounded-2xl border border-border bg-card/90 px-3 py-2 backdrop-blur-md shadow-lg">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Cloud
                </div>
                <div className="font-display text-sm font-semibold">AWS</div>
              </div>

              <div
                className="absolute -right-4 bottom-10 rounded-2xl border border-primary/40 bg-card/90 px-4 py-3 backdrop-blur-md"
                style={{ boxShadow: "0 0 30px -8px var(--primary)" }}
              >
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    CGPA
                  </span>
                </div>
                <div className="font-display text-2xl font-bold text-primary leading-none mt-0.5">
                  9.4
                </div>
              </div>

              <div className="absolute -bottom-2 left-6 rounded-full border border-border bg-card/90 px-3 py-1.5 backdrop-blur-md font-mono text-xs text-foreground shadow-lg">
                🏆 4× Hackathon Podiums
              </div>
            </div>
          </div>
        </div>



        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {[
            { v: "4×", l: "Hackathon Podiums" },
            { v: "4+", l: "Featured Projects" },
            { v: "9.4", l: "CGPA" },
            { v: "8+", l: "Certifications" },
          ].map((s) => (
            <div
              key={s.l}
              className="bg-card/60 px-6 py-6 backdrop-blur transition-colors hover:bg-card"
            >
              <div className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                {s.v}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <AboutSection />

      {/* Skills */}
      <SkillsSection />

      {/* Experience */}
      <ExperienceSection />

      {/* Projects */}
      <ProjectsSection />


      {/* Achievements */}
      <AchievementsSection />

      {/* Certifications */}
      <CertificationsSection />

      {/* Services */}
      <ServicesSection />

      {/* Current Focus */}
      <CurrentFocusSection />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
function AboutSection() {
  const blocks = [
    {
      n: "01",
      q: "Who I Am?",
      Icon: Brain,
      body: (
        <>
          I'm a B.Tech Information Technology student with a strong interest in building
          intelligent software systems that solve real-world problems. My journey into
          software engineering started with a curiosity for understanding how complex
          systems work and evolved into a passion for designing solutions that combine
          AI, cloud technologies, and automation.
        </>
      ),
    },
    {
      n: "02",
      q: "What I Build?",
      Icon: Boxes,
      body: (
        <>
          My work sits at the intersection of{" "}
          <span className="text-foreground">AI systems, cloud infrastructure, and
          backend engineering</span>. I enjoy building production-ready applications that
          go beyond academic concepts, focusing on scalability, reliability, and
          practical impact.
        </>
      ),
    },
    {
      n: "03",
      q: "How I Think?",
      Icon: Network,
      body: (
        <>
          Through internships, hackathons, and independent projects, I've worked on
          retrieval-augmented generation systems, industrial analytics platforms,
          cloud-native applications, and workflow automation solutions. These experiences
          have strengthened my ability to transform ideas into functional, end-to-end
          systems.
        </>
      ),
    },
  ];

  const focusAreas: { name: string; Icon: ComponentType<{ className?: string }>; tag: string }[] = [
    { name: "Agentic AI", Icon: Brain, tag: "Autonomous reasoning" },
    { name: "RAG Systems", Icon: Database, tag: "Context-aware retrieval" },
    { name: "Knowledge Graphs", Icon: Network, tag: "Structured intelligence" },
    { name: "Cloud Architecture", Icon: Cloud, tag: "Scalable infrastructure" },
    { name: "Intelligent Automation", Icon: Workflow, tag: "Workflow orchestration" },
  ];

  const accents = ["text-primary", "text-accent", "text-secondary-foreground"];

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <SectionHeader
        eyebrow="About"
        title="The Engineer Behind The Systems"
        description="Building at the intersection of AI systems, cloud infrastructure, and intelligent automation."
      />
      <div className="grid gap-6 lg:grid-cols-10">
        {/* LEFT — About Me */}
        <div className="lg:col-span-7 rounded-2xl border border-border bg-card/50 p-8 backdrop-blur">
          <div className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
            <Brain className="h-3.5 w-3.5" /> About Me
          </div>

          <div className="space-y-10">
            {blocks.map((b, idx) => {
              const Icon = b.Icon;
              const accent = accents[idx % accents.length];
              return (
                <div
                  key={b.n}
                  className="group relative border-l-2 border-border/60 pl-6 transition-colors hover:border-primary/60"
                >
                  <div className={`absolute -left-[11px] top-0 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-background ${accent}`}>
                    <Icon className="h-3 w-3" />
                  </div>
                  <div className="mb-3 flex items-baseline gap-3">
                    <span className={`font-mono text-xs tracking-widest ${accent}`}>{b.n}</span>
                    <h3 className={`font-display text-2xl font-bold tracking-tight ${accent}`}>
                      {b.q}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    {b.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT — Core Focus Areas */}
        <div className="lg:col-span-3 flex flex-col rounded-2xl border border-border bg-gradient-to-b from-card/70 to-card/30 p-6 backdrop-blur">
          <div className="mb-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Core Focus Areas
          </div>

          <div className="flex-1 space-y-3">
            {focusAreas.map(({ name, Icon, tag }) => (
              <div
                key={name}
                className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background/40 p-3 transition-all hover:border-primary/40 hover:bg-primary/5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-foreground">{name}</div>
                  <div className="truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {tag}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Currently Exploring
            </div>
            <div className="mt-1.5 text-sm text-foreground">
              Multi-agent systems & graph-based reasoning
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



/* ---------------- SKILLS ---------------- */
function SkillsSection() {
  const capabilities: {
    id: string;
    title: string;
    Icon: ComponentType<{ className?: string }>;
    description: string;
    stack: string[];
    accent: "primary" | "accent";
  }[] = [
    {
      id: "01",
      title: "AI Systems Engineering",
      Icon: Brain,
      description:
        "Building retrieval systems, knowledge graphs, semantic search pipelines, and intelligent automation.",
      stack: ["RAG", "Agentic AI", "LangChain", "LangGraph", "Qdrant", "Neo4j", "Semantic Search"],
      accent: "primary",
    },
    {
      id: "02",
      title: "Cloud Engineering",
      Icon: Cloud,
      description:
        "Designing scalable cloud-native architectures and deploying reliable applications on AWS.",
      stack: ["AWS", "Lambda", "EC2", "DynamoDB", "IAM", "Cognito", "Terraform"],
      accent: "accent",
    },
    {
      id: "03",
      title: "Backend Engineering",
      Icon: ServerCog,
      description:
        "Developing APIs, services, and system architectures that power production-ready applications.",
      stack: ["Node.js", "FastAPI", "REST APIs", "MySQL"],
      accent: "primary",
    },
    {
      id: "04",
      title: "Full Stack Development",
      Icon: Code2,
      description: "Building modern user interfaces integrated with scalable backend systems.",
      stack: ["React", "Angular", "JavaScript", "HTML", "CSS"],
      accent: "accent",
    },
  ];

  return (
    <section id="skills" className="relative border-y border-border bg-card/20 py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] bg-grid" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Skills"
          title="What I build with"
          description="The technologies, systems, and engineering disciplines behind every project I build."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {capabilities.map(({ id, title, Icon, description, stack, accent }) => {
            const accentVar = accent === "primary" ? "var(--primary)" : "var(--accent)";
            return (
              <article
                key={id}
                className="group relative overflow-hidden rounded-br-2xl p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8"
                style={{
                  background: `linear-gradient(to bottom right, color-mix(in oklch, var(--card) 90%, transparent), color-mix(in oklch, ${accentVar} 8%, var(--card)))`,
                  borderLeft: `2px solid color-mix(in oklch, ${accentVar} 50%, transparent)`,
                }}
              >
                <div className="mb-4 flex items-start gap-3">
                  <span className="mt-1 inline-flex shrink-0" style={{ color: accentVar }}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.25em]"
                      style={{ color: accentVar }}
                    >
                      {id}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-wide text-foreground md:text-2xl">
                      {title}
                    </h3>
                  </div>
                </div>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {stack.map((s) => (
                    <div
                      key={s}
                      className="shrink-0 rounded-sm border border-border bg-background/40 px-3 py-1 font-mono text-[10px] text-foreground"
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}



/* ---------------- EXPERIENCE ---------------- */
function ExperienceSection() {
  const contributions = [
    "Developed backend services and REST APIs supporting real-time manufacturing analytics workflows.",
    "Built dashboard components for CNC machine monitoring and workforce productivity tracking.",
    "Designed cloud-backed data processing workflows using AWS services for industrial applications.",
    "Optimized database structures and reporting systems to improve operational data accessibility.",
    "Built analytics and reporting pipelines supporting real-time operational decision-making.",
  ];

  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <SectionHeader
        eyebrow="Experience"
        title="Engineering Beyond The Classroom"
        description="Hands-on experience contributing to real-world software systems used in industrial and production environments."
      />

      <div className="relative grid gap-6 lg:grid-cols-[1fr_2fr]">
        <div className="rounded-2xl border border-border bg-card/60 p-8 backdrop-blur">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
            <Briefcase className="h-3 w-3" /> Current Role
          </div>
          <h3 className="font-display text-2xl font-bold">Dharstec Solutions</h3>
          <div className="mt-1 text-sm text-muted-foreground">
            Full Stack Developer Intern
          </div>
          <div className="mt-3 font-mono text-xs text-primary">April 2026 – Present</div>

          <div className="mt-6 rounded-xl border border-border bg-background/40 p-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Node.js", "Angular", "AWS", "MySQL", "REST APIs"].map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[11px] text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-border bg-background/40 p-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Team Environment
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Worked within a 5–10 member development team contributing to manufacturing
              analytics and industrial monitoring solutions.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card/60 p-8 backdrop-blur">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Contributed to a{" "}
            <span className="text-foreground">real-time manufacturing analytics platform</span>{" "}
            that monitored CNC machine performance, tracked workforce productivity, and delivered
            operational insights through cloud-backed dashboards, reporting systems, and
            data-driven analytics.
          </p>

          <div className="mt-6">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Key Contributions
            </div>
            <div className="grid gap-2">
              {contributions.map((r) => (
                <div
                  key={r}
                  className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-background/40 px-3 py-2.5"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="text-sm text-foreground">{r}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent/5 p-5">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-primary">
              What This Experience Taught Me
            </div>
            <p className="text-sm italic leading-relaxed text-foreground/90">
              "Building software for production environments requires more than writing
              code—it demands reliability, collaboration, scalability, and an understanding of
              how technology supports real-world operations."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */
type ProjectDetail = {
  name: string;
  tagline: string;
  badge: string;
  Icon: ComponentType<{ className?: string }>;
  accent: "primary" | "accent" | "amber" | "emerald";
  overview: string;
  problem: string;
  solution: string;
  architecture?: string[];
  architectureNodes?: { label: string; service?: string }[];
  architectureNote?: string;
  knowledgeGraph?: string;
  features: string[];
  contribution: string;
  challenges?: string;
  approach?: string;
  outcome?: string;
  futureEnhancements?: string[];
  tech: string[];
  github: string | null;
  shortDesc: string;
  // Optional rich case-study fields (Mexa STM uses these)
  systemOverview?: string;
  contributionsList?: { emoji: string; text: string }[];
  featureCards?: { emoji: string; title: string }[];
  challengeSolutions?: { challenge: string; solution: string }[];
  highlights?: string[];
  techGroups?: { category: string; items: string[] }[];
  businessImpact?: string;
};

const PROJECTS: ProjectDetail[] = [
  {
    name: "RAGNEX",
    tagline: "Production Retrieval-Augmented Generation System",
    badge: "Production RAG",
    Icon: Brain,
    accent: "primary",
    shortDesc:
      "Hybrid retrieval + knowledge graph RAG pipeline for enterprise document intelligence.",
    overview:
      "Production-ready Retrieval-Augmented Generation system designed to improve information retrieval across large document collections through hybrid search, graph-based knowledge relationships, and advanced retrieval optimization techniques.",
    problem:
      "Enterprise knowledge is often fragmented across large document collections where relationships between entities, concepts, and processes remain disconnected, limiting retrieval accuracy and reducing contextual understanding.",
    solution:
      "Built a production-ready Retrieval-Augmented Generation system combining hybrid search, reranking, query expansion, and Neo4j-powered knowledge graphs to enable context-aware retrieval, multi-document reasoning, and reliable answer generation.",
    architecture: [
      "User Query",
      "Query Expansion",
      "Semantic Search (Qdrant)",
      "BM25 Retrieval",
      "Reciprocal Rank Fusion",
      "Cross-Encoder Reranking",
      "Neo4j Knowledge Graph",
      "Multi-Document Reasoning",
      "LLM Response with Citations",
    ],
    architectureNote:
      "Hybrid retrieval pipeline fusing dense + sparse search, refined through reranking, then enriched with Neo4j knowledge-graph traversal before LLM synthesis.",
    knowledgeGraph:
      "Implemented Neo4j-powered knowledge graphs to establish relationships between entities, concepts, and documents. This enabled traversal of connected information across multiple documents, improving contextual retrieval, multi-document reasoning, and answer completeness beyond traditional vector-only retrieval approaches.",
    features: [
      "Hybrid Search Architecture",
      "Semantic + BM25 Retrieval",
      "Query Expansion",
      "Reciprocal Rank Fusion (RRF)",
      "Cross-Encoder Reranking",
      "Neo4j Knowledge Graph Integration",
      "Multi-Document Reasoning",
      "Citation-Based Responses",
    ],
    contribution:
      "Architected and developed the complete retrieval pipeline integrating semantic search, BM25 retrieval, reciprocal rank fusion, reranking, and graph-based reasoning to improve retrieval precision, contextual relevance, and answer quality.",
    outcome:
      "Developed a production-ready retrieval architecture capable of processing large document collections while improving answer reliability, contextual relevance, and retrieval accuracy.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "Qdrant",
      "Neo4j",
      "BM25",
      "Cross Encoder Reranking",
      "Knowledge Graphs",
      "RAG",
    ],
    github: "https://github.com/hemalatha-0307",
  },
  {
    name: "AutoScreen AI",
    tagline: "AI-Powered Resume Screening & Candidate Intelligence System",
    badge: "Cloud · Document Intelligence",
    Icon: Workflow,
    accent: "accent",
    shortDesc:
      "Cloud-native, serverless document processing pipeline on AWS that converts raw resumes into recruiter-ready candidate intelligence.",
    overview:
      "AutoScreen AI is an AWS-powered intelligent resume screening system designed to automate candidate information extraction, resume analysis, and recruiter-ready data generation. The system processes uploaded resumes, extracts relevant candidate information using NLP services, stores structured results, and generates outputs suitable for HR review and analytics.",
    problem:
      "Manual resume screening becomes increasingly inefficient as applicant volume grows, making it difficult for recruiters to consistently extract, organize, and evaluate candidate information across multiple resume formats.",
    solution:
      "Built an automated cloud-native resume processing pipeline using AWS services that extracts candidate information, performs NLP-based entity analysis, structures the results, and stores them for recruiter review and downstream analytics workflows.",
    architecture: [
      "Resume PDF",
      "Amazon S3",
      "AWS Lambda Trigger",
      "Amazon Textract",
      "Amazon Comprehend",
      "Structured Candidate Data",
      "Amazon DynamoDB",
      "CSV Export",
      "Recruiter Review",
    ],
    features: [
      "Automated Resume Processing",
      "NLP-Based Candidate Information Extraction",
      "Resume-to-Structured-Data Conversion",
      "DynamoDB Candidate Data Storage",
      "Recruiter-Ready CSV Export",
      "Serverless Event-Driven Architecture",
      "End-to-End Cloud Automation",
    ],
    contribution:
      "Designed and developed the complete AWS-based processing pipeline integrating S3, Lambda, Textract, Comprehend, and DynamoDB to automate resume analysis, candidate profiling, and structured data generation.",
    challenges:
      "Extracting meaningful candidate information from resumes with inconsistent layouts, formatting styles, and document structures.",
    approach:
      "Combined Amazon Textract for document text extraction and Amazon Comprehend for NLP-based entity detection to transform unstructured resume documents into structured recruiter-ready candidate profiles.",
    outcome:
      "Successfully automated the resume screening workflow from document upload to structured candidate profile generation, reducing manual processing effort and producing recruiter-ready outputs in a scalable cloud-native environment.",
    futureEnhancements: [
      "LLM-powered candidate profile generation",
      "Advanced skill extraction and classification",
      "Intelligent candidate ranking",
      "Enhanced education and experience analysis",
      "Integration with foundation models through Amazon Bedrock",
    ],
    tech: [
      "AWS S3",
      "AWS Lambda",
      "Amazon Textract",
      "Amazon Comprehend",
      "Amazon DynamoDB",
      "Python",
      "Serverless Architecture",
      "Cloud Automation",
    ],
    github: "https://github.com/hemalatha-0307/Autoscreen-AI",
  },
  {
    name: "Mexa STM",
    tagline: "Industrial IoT Production Monitoring Platform",
    badge: "Industrial IoT",
    Icon: ServerCog,
    accent: "emerald",
    shortDesc:
      "Cloud-enabled IIoT platform streaming live CNC telemetry into real-time dashboards, OEE analytics and multi-tenant production insights.",
    overview:
      "Real-time Industrial IoT production monitoring platform that ingests CNC machine telemetry over MQTT, processes operational events through Redis pipelines, stores production metrics in PostgreSQL, and streams live insights to dashboards via WebSockets.",
    problem:
      "Manufacturing teams lacked a centralized system to monitor machine activity, production performance, downtime, and operational efficiency in real time across multiple plants and machines.",
    solution:
      "Built a cloud-enabled Industrial IoT platform that ingests live CNC machine telemetry through MQTT, processes production data, and delivers real-time operational insights through dashboards powered by REST APIs and WebSocket communication.",
    architecture: [
      "CNC Machines",
      "MQTT Broker",
      "MQTT Consumer Service",
      "Redis Cache & Pub/Sub",
      "PostgreSQL",
      "WebSocket Events",
      "Analytics Engine",
      "Angular Dashboard",
      "Live Monitoring",
    ],
    architectureNote:
      "Telemetry streams from CNC machines through MQTT into the consumer service, fans out via Redis Pub/Sub into PostgreSQL persistence and WebSocket events, and converges into real-time analytics on the Angular dashboard.",
    systemOverview:
      "Collects telemetry from CNC machines, processes live operational data through MQTT and Redis pipelines, stores production metrics in PostgreSQL, and provides analytics through WebSocket-enabled dashboards.",
    contributionsList: [
      { emoji: "📡", text: "Developed MQTT-based telemetry ingestion pipelines." },
      { emoji: "⚡", text: "Implemented Redis-powered real-time event processing." },
      { emoji: "🗄", text: "Designed PostgreSQL data models for production analytics." },
      { emoji: "🌐", text: "Built REST APIs and WebSocket services." },
      { emoji: "🏭", text: "Developed multi-tenant production monitoring capabilities." },
    ],
    featureCards: [
      { emoji: "🏭", title: "Real-Time CNC Monitoring" },
      { emoji: "📊", title: "Production Analytics Dashboard" },
      { emoji: "⚡", title: "WebSocket Live Updates" },
      { emoji: "📈", title: "OEE Tracking" },
      { emoji: "🏢", title: "Multi-Tenant Architecture" },
      { emoji: "🔐", title: "Role-Based Access Control" },
      { emoji: "📅", title: "Shift-Based Production Analysis" },
      { emoji: "📋", title: "Automated Reporting" },
    ],
    challengeSolutions: [
      {
        challenge: "High-frequency machine telemetry",
        solution: "Buffered ingestion architecture for efficient processing.",
      },
      {
        challenge: "Real-time dashboard synchronization",
        solution: "Redis Pub/Sub with Socket.IO streaming.",
      },
      {
        challenge: "Multi-company scalability",
        solution: "Company-scoped multi-tenant design.",
      },
      {
        challenge: "Large telemetry write volume",
        solution: "Batch database writes and aggregation pipelines.",
      },
    ],
    highlights: [
      "MQTT Device Communication",
      "Redis Caching Layer",
      "WebSocket Event Streaming",
      "PostgreSQL Analytics Engine",
      "OEE Calculation Pipeline",
      "Multi-Plant Support",
      "PM2 Process Management",
      "Cloud Infrastructure Deployment",
    ],
    techGroups: [
      { category: "Backend", items: ["Node.js"] },
      { category: "Frontend", items: ["Angular"] },
      { category: "Database", items: ["PostgreSQL"] },
      { category: "Cache", items: ["Redis"] },
      { category: "Communication", items: ["MQTT", "Socket.IO"] },
      { category: "Cloud", items: ["AWS"] },
    ],
    businessImpact:
      "Enabled real-time visibility into machine performance, production throughput, and operational efficiency across manufacturing environments while reducing dependency on manual reporting workflows.",
    features: [
      "Real-Time CNC Monitoring",
      "Production Analytics Dashboard",
      "WebSocket Live Updates",
      "OEE Tracking",
      "Multi-Tenant Architecture",
      "Role-Based Access Control",
      "Shift-Based Production Analysis",
      "Automated Reporting",
    ],
    contribution:
      "Built MQTT ingestion pipelines, Redis-powered real-time event processing, PostgreSQL analytics models, REST + WebSocket services, and multi-tenant production monitoring capabilities.",
    tech: ["Node.js", "Angular", "PostgreSQL", "Redis", "MQTT", "Socket.IO", "AWS"],
    github: null,
  },
  {
    name: "InfraFlow",
    tagline: "Intelligent Infrastructure Automation Platform",
    badge: "Infrastructure Automation",
    Icon: Cloud,
    accent: "amber",
    shortDesc:
      "Automatically analyzes application repositories, generates Terraform infrastructure, and provisions cloud environments through an automated workflow orchestration pipeline.",
    overview:
      "InfraFlow automates the journey from source code to deployed infrastructure. The platform ingests application repositories, extracts project characteristics, determines deployment requirements, generates infrastructure specifications, creates Terraform configurations, and automatically provisions cloud resources.",
    problem:
      "Deploying cloud infrastructure manually for every new application is repetitive, time-consuming, and prone to configuration errors. Development teams often spend significant effort translating application requirements into infrastructure configurations before deployment can begin.",
    solution:
      "Built an automated Infrastructure-as-Code orchestration platform that analyzes GitHub repositories, identifies application requirements, generates Terraform configurations, and provisions cloud infrastructure through an end-to-end automated workflow.",
    architecture: [
      "Google Sheet Entry",
      "GitHub Repository Parsing",
      "Repository Content Extraction",
      "Repository Data Normalization",
      "Application Type Detection",
      "Build Configuration Generation",
      "Deployment Planning",
      "Infrastructure Plan Generation",
      "Terraform Specification Generation",
      "Terraform File Creation",
      "Terraform Packaging",
      "Terraform Apply",
      "Cloud Infrastructure Provisioned",
    ],
    architectureNote:
      "InfraFlow automates the transition from application repositories to production-ready cloud infrastructure using workflow orchestration and Infrastructure-as-Code automation.",
    systemOverview:
      "InfraFlow automates the journey from source code to deployed infrastructure. It ingests application repositories, extracts project characteristics, determines deployment requirements, generates infrastructure specifications, creates Terraform configurations, and provisions cloud resources automatically.",
    contributionsList: [
      { emoji: "🔍", text: "Built automated repository inspection and metadata extraction workflows." },
      { emoji: "🧠", text: "Implemented logic to identify application frameworks and deployment requirements." },
      { emoji: "📄", text: "Created automated infrastructure planning and Terraform specification generation." },
      { emoji: "⚙️", text: "Generated and executed Terraform workflows automatically." },
      { emoji: "☁️", text: "Built deployment automation for infrastructure creation and destruction." },
    ],
    featureCards: [
      { emoji: "📦", title: "GitHub Repository Analysis" },
      { emoji: "🧠", title: "Automatic Application Detection" },
      { emoji: "📋", title: "Deployment Planning" },
      { emoji: "🏗", title: "Terraform Configuration Generation" },
      { emoji: "☁️", title: "Automated Infrastructure Provisioning" },
      { emoji: "🔄", title: "Infrastructure Lifecycle Management" },
      { emoji: "⚡", title: "One-Click Deployment" },
      { emoji: "🗑", title: "Automated Resource Cleanup" },
    ],
    challengeSolutions: [
      {
        challenge: "Repositories have different structures and technologies.",
        solution: "Implemented repository normalization and application classification workflows.",
      },
      {
        challenge: "Infrastructure requirements vary across projects.",
        solution: "Built dynamic deployment planning and Terraform generation logic.",
      },
      {
        challenge: "Infrastructure creation must remain repeatable and reliable.",
        solution: "Used Infrastructure-as-Code workflows with Terraform automation.",
      },
      {
        challenge: "Managing infrastructure lifecycle after deployment.",
        solution: "Integrated Terraform Apply and Terraform Destroy operations.",
      },
    ],
    highlights: [
      "Workflow Orchestration using n8n",
      "GitHub Metadata Processing",
      "Infrastructure-as-Code Automation",
      "Dynamic Terraform Generation",
      "Automated Deployment Planning",
      "Infrastructure Lifecycle Management",
      "Cloud Resource Provisioning",
      "End-to-End Deployment Automation",
    ],
    techGroups: [
      { category: "Automation", items: ["n8n"] },
      { category: "Infrastructure", items: ["Terraform"] },
      { category: "Source Control", items: ["GitHub API"] },
      { category: "Cloud", items: ["AWS"] },
      { category: "Scripting", items: ["JavaScript"] },
    ],
    businessImpact:
      "Created an automated infrastructure provisioning workflow that reduces manual deployment effort by transforming application repositories into deployable cloud infrastructure through a fully automated Infrastructure-as-Code pipeline.",
    features: [
      "GitHub Repository Analysis",
      "Automatic Application Detection",
      "Deployment Planning",
      "Terraform Configuration Generation",
      "Automated Infrastructure Provisioning",
      "Infrastructure Lifecycle Management",
      "One-Click Deployment",
      "Automated Resource Cleanup",
    ],
    contribution:
      "Designed and built the full repository-to-infrastructure automation pipeline using n8n workflows, GitHub API integrations, and dynamic Terraform generation to deliver one-click cloud provisioning.",
    outcome:
      "Reduced manual infrastructure setup effort by automating the entire path from repository analysis to live cloud environments via Infrastructure-as-Code workflows.",
    tech: [
      "n8n",
      "Terraform",
      "GitHub API",
      "AWS",
      "JavaScript",
      "Infrastructure as Code",
    ],
    github: null,
  },
];

function ProjectsSection() {
  const [active, setActive] = useState<ProjectDetail | null>(null);
  const [archProject, setArchProject] = useState<ProjectDetail | null>(null);
  const featured = PROJECTS[0];
  const others = PROJECTS.slice(1);

  const flow = ["Query", "Hybrid Retrieval", "Knowledge Graph", "Reranking", "LLM", "Answer"];

  const openArch = (p: ProjectDetail) => (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setArchProject(p);
  };

  return (
    <section id="projects" className="relative border-y border-border bg-card/20 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Projects"
          title="Systems shipped, not just built"
          description="Production-focused systems spanning AI infrastructure, industrial analytics, and intelligent automation."
        />

        {/* Featured RAGNEX */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setActive(featured)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(featured)}
          className="group relative mb-8 block w-full cursor-pointer overflow-hidden rounded-3xl border border-primary/30 bg-card/70 p-8 text-left backdrop-blur transition-all hover:border-primary/60 lg:p-10"
          style={{ boxShadow: "0 0 80px -30px var(--primary)" }}
        >
          <div
            className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full opacity-30 blur-3xl"
            style={{ background: "var(--grad-primary)" }}
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                <Sparkles className="h-3 w-3" /> {featured.badge}
              </div>
              <h3 className="font-display text-3xl font-bold sm:text-4xl">{featured.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{featured.tagline}</p>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                {featured.overview}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {featured.tech.slice(0, 6).map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  View Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <button
                  type="button"
                  onClick={openArch(featured)}
                  className="inline-flex items-center gap-1 border-b border-dashed border-muted-foreground/40 pb-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  Architecture
                </button>
              </div>
            </div>

            {/* Compact architecture flow */}
            <div className="rounded-2xl border border-border bg-background/40 p-5">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>Architecture Flow</span>
                <span className="flex items-center gap-1 text-primary">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> live
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                {flow.map((step, i) => (
                  <div key={step} className="flex w-full flex-col items-center">
                    <div
                      className={`w-full rounded-lg border px-4 py-2 text-center font-mono text-xs ${
                        i === 0 || i === flow.length - 1
                          ? "border-primary/50 bg-primary/10 text-primary"
                          : "border-border bg-card/60 text-foreground"
                      }`}
                    >
                      {step}
                    </div>
                    {i < flow.length - 1 && (
                      <div className="my-0.5 h-3 w-px bg-gradient-to-b from-primary/60 to-transparent" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Other projects */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => {
            const isAccent = p.accent === "accent";
            const isAmber = p.accent === "amber";
            const isEmerald = p.accent === "emerald";
            const hasArch = !!(p.architecture && p.architecture.length);
            const hoverCls = isAmber
              ? "hover:border-amber-400/60 hover:shadow-[0_20px_60px_-30px_#f59e0b]"
              : isEmerald
                ? "hover:border-emerald-400/60 hover:shadow-[0_20px_60px_-30px_#10b981]"
                : isAccent
                  ? "hover:border-accent/50 hover:shadow-[0_20px_60px_-30px_var(--accent)]"
                  : "hover:border-primary/40 hover:shadow-[0_20px_60px_-30px_var(--primary)]";
            const iconBg = isAmber
              ? "linear-gradient(135deg,#f59e0b,#f97316)"
              : isEmerald
                ? "linear-gradient(135deg,#10b981,#059669)"
                : isAccent
                  ? "var(--grad-accent, var(--grad-primary))"
                  : "var(--grad-primary)";
            const badgeCls = isAmber
              ? "border-amber-400/40 bg-amber-400/10 text-amber-400"
              : isEmerald
                ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-400"
                : isAccent
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-primary/40 bg-primary/10 text-primary";
            const archHoverCls = isAmber
              ? "hover:border-amber-400/60 hover:text-amber-400"
              : isEmerald
                ? "hover:border-emerald-400/60 hover:text-emerald-400"
                : isAccent
                  ? "hover:border-accent/60 hover:text-accent"
                  : "hover:border-primary/60 hover:text-primary";
            return (
              <div
                key={p.name}
                role="button"
                tabIndex={0}
                onClick={() => setActive(p)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(p)}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card/60 p-6 text-left backdrop-blur transition-all hover:-translate-y-1 ${hoverCls}`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl text-primary-foreground"
                    style={{ background: iconBg }}
                  >
                    <p.Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${badgeCls}`}
                  >
                    {p.badge}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.shortDesc}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/80">
                    View Project
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  {hasArch && (
                    <button
                      type="button"
                      onClick={openArch(p)}
                      className={`inline-flex items-center gap-1 border-b border-dashed border-muted-foreground/40 pb-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors ${archHoverCls}`}
                    >
                      Architecture
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
      <ArchitectureModal project={archProject} onClose={() => setArchProject(null)} />
    </section>
  );
}

function CaseStudyBody({
  project,
  accentClass,
  accentBorder,
  accentBg,
}: {
  project: ProjectDetail;
  accentClass: string;
  accentBorder: string;
  accentBg: string;
}) {
  const Eyebrow = ({ children }: { children: React.ReactNode }) => (
    <div className={`mb-3 font-mono text-[10px] uppercase tracking-[0.18em] ${accentClass}`}>
      {children}
    </div>
  );

  return (
    <div className="space-y-10 p-8">
      {/* Problem / Solution */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-background/40 p-5">
          <Eyebrow>🎯 Problem</Eyebrow>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{project.problem}</p>
        </div>
        <div className={`rounded-2xl border ${accentBorder} ${accentBg} p-5`}>
          <Eyebrow>💡 Solution</Eyebrow>
          <p className="text-[15px] leading-relaxed text-foreground/90">{project.solution}</p>
        </div>
      </div>

      {/* System Overview */}
      {project.systemOverview && (
        <div className="rounded-2xl border border-border bg-card/60 p-5">
          <Eyebrow>🏗 System Overview</Eyebrow>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            {project.systemOverview}
          </p>
        </div>
      )}

      {/* Contributions */}
      {project.contributionsList && (
        <div>
          <Eyebrow>⚙️ My Contributions</Eyebrow>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.contributionsList.map((c) => (
              <div
                key={c.text}
                className="rounded-xl border border-border bg-background/40 p-4 transition-colors hover:border-primary/40"
              >
                <div className="mb-2 text-2xl leading-none">{c.emoji}</div>
                <div className="text-sm leading-relaxed text-foreground/90">{c.text}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Features */}
      {project.featureCards && (
        <div>
          <Eyebrow>🚀 Key Features</Eyebrow>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {project.featureCards.map((f) => (
              <div
                key={f.title}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-card/60 px-3.5 py-3"
              >
                <span className="text-xl leading-none">{f.emoji}</span>
                <span className="text-[13px] font-medium text-foreground">{f.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Challenges & Solutions */}
      {project.challengeSolutions && (
        <div>
          <Eyebrow>🧠 Technical Challenges Solved</Eyebrow>
          <div className="grid gap-3 md:grid-cols-2">
            {project.challengeSolutions.map((cs) => (
              <div
                key={cs.challenge}
                className="overflow-hidden rounded-xl border border-border bg-background/40"
              >
                <div className="border-b border-border bg-card/60 px-4 py-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Challenge
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-foreground">
                    {cs.challenge}
                  </div>
                </div>
                <div className="px-4 py-3">
                  <div className={`font-mono text-[10px] uppercase tracking-wider ${accentClass}`}>
                    Solution
                  </div>
                  <div className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                    {cs.solution}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Highlights */}
      {project.highlights && (
        <div>
          <Eyebrow>📈 Production Engineering Highlights</Eyebrow>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {project.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-2 rounded-lg border border-border bg-background/40 px-3 py-2.5"
              >
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${accentClass}`} />
                <span className="text-[13px] text-foreground/90">{h}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tech Stack grouped */}
      {project.techGroups && (
        <div>
          <Eyebrow>🛠 Technology Stack</Eyebrow>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.techGroups.map((g) => (
              <div key={g.category} className="rounded-xl border border-border bg-card/60 p-4">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {g.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((t) => (
                    <span
                      key={t}
                      className={`rounded-md border ${accentBorder} ${accentBg} px-2 py-0.5 font-mono text-[11px] ${accentClass}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Business Impact */}
      {project.businessImpact && (
        <div
          className={`rounded-2xl border ${accentBorder} bg-gradient-to-br from-card/80 to-background/40 p-5`}
        >
          <Eyebrow>📊 Business Impact</Eyebrow>
          <p className="text-[15px] leading-relaxed text-foreground/90">
            {project.businessImpact}
          </p>
        </div>
      )}
    </div>
  );
}


function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectDetail | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;
  const isAccent = project.accent === "accent";
  const isAmber = project.accent === "amber";
  const isEmerald = project.accent === "emerald";
  const accentClass = isAmber ? "text-amber-400" : isEmerald ? "text-emerald-400" : isAccent ? "text-accent" : "text-primary";
  const accentBorder = isAmber ? "border-amber-400/40" : isEmerald ? "border-emerald-400/40" : isAccent ? "border-accent/40" : "border-primary/40";
  const accentBg = isAmber ? "bg-amber-400/10" : isEmerald ? "bg-emerald-400/10" : isAccent ? "bg-accent/10" : "bg-primary/10";

  const Section = ({
    label,
    children,
  }: {
    label: string;
    children: React.ReactNode;
  }) => (
    <div>
      <div className={`mb-2 font-mono text-[10px] uppercase tracking-wider ${accentClass}`}>
        {label}
      </div>
      <div className="text-[15px] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-background/80 px-4 py-10 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative border-b border-border p-8">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--grad-primary)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-border bg-background/60 text-muted-foreground transition-colors hover:text-foreground"
          >
            ✕
          </button>
          <div className="flex items-start gap-4">
            <span
              className="grid h-12 w-12 place-items-center rounded-xl text-primary-foreground"
              style={{ background: "var(--grad-primary)" }}
            >
              <project.Icon className="h-6 w-6" />
            </span>
            <div>
              <div
                className={`mb-2 inline-flex items-center gap-2 rounded-full border ${accentBorder} ${accentBg} px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider ${accentClass}`}
              >
                {project.badge}
              </div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{project.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
            </div>
          </div>
        </div>

        {/* Body */}
        {project.challengeSolutions ? (
          <CaseStudyBody project={project} accentClass={accentClass} accentBorder={accentBorder} accentBg={accentBg} />
        ) : (
        <div className="grid gap-8 p-8 lg:grid-cols-2">
          <Section label="Overview">{project.overview}</Section>
          <Section label="Problem">{project.problem}</Section>
          <Section label="Solution">{project.solution}</Section>

          <Section label="Key Features">
            <ul className="mt-1 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accentClass}`} />
                  {f}
                </li>
              ))}
            </ul>
          </Section>

          {project.knowledgeGraph && (
            <Section label="Knowledge Graph Integration">{project.knowledgeGraph}</Section>
          )}

          <Section label="My Contribution">{project.contribution}</Section>

          {(project.challenges || project.approach) && (
            <Section label="Engineering Challenge">
              {project.challenges && (
                <>
                  <span className={`font-semibold ${accentClass}`}>Challenge — </span>
                  {project.challenges}
                </>
              )}
              {project.approach && (
                <div className="mt-2">
                  <span className={`font-semibold ${accentClass}`}>Approach — </span>
                  {project.approach}
                </div>
              )}
            </Section>
          )}

          {project.outcome && (
            <Section label="Project Outcome">{project.outcome}</Section>
          )}

          {project.futureEnhancements && (
            <Section label="Future Enhancements">
              <ul className="mt-1 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {project.futureEnhancements.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                    <Rocket className={`mt-0.5 h-4 w-4 shrink-0 ${accentClass}`} />
                    {f}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <div className="lg:col-span-2">
            <div className={`mb-2 font-mono text-[10px] uppercase tracking-wider ${accentClass}`}>
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        )}


        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-background/40 px-8 py-5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Case Study · {project.name}
          </div>
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              style={{ background: "var(--grad-primary)" }}
            >
              <Github className="h-4 w-4" /> GitHub Repository
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Private Project
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function MexaArchitectureFlow({
  accentClass,
  accentBorder,
  accentBg,
}: {
  accentClass: string;
  accentBorder: string;
  accentBg: string;
}) {
  const Node = ({
    icon,
    label,
    edge,
  }: {
    icon: string;
    label: string;
    edge?: boolean;
  }) => (
    <div
      className={`flex w-full max-w-xs items-center gap-2.5 rounded-xl border px-4 py-3 font-mono text-sm shadow-sm ${
        edge ? `${accentBorder} ${accentBg} ${accentClass}` : "border-border bg-card/80 text-foreground"
      }`}
    >
      <span className="text-lg leading-none">{icon}</span>
      <span>{label}</span>
    </div>
  );

  const Down = () => (
    <div className="my-1 flex flex-col items-center">
      <div className="h-5 w-px bg-gradient-to-b from-primary/70 to-primary/10" />
      <ArrowRight className={`h-3 w-3 rotate-90 ${accentClass}`} />
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-1">
      <Node icon="🏭" label="CNC Machines" edge />
      <Down />
      <Node icon="🛰" label="MQTT Broker" />
      <Down />
      <Node icon="⚙️" label="MQTT Consumer Service" />
      <Down />
      <Node icon="⚡" label="Redis Cache & Pub/Sub" />

      {/* Branch split */}
      <div className="relative my-2 w-full max-w-md">
        <div className="mx-auto h-4 w-px bg-primary/60" />
        <div className="mx-auto h-px w-2/3 bg-primary/60" />
        <div className="mx-auto flex w-2/3 justify-between">
          <div className="h-4 w-px bg-primary/60" />
          <div className="h-4 w-px bg-primary/60" />
        </div>
      </div>

      <div className="grid w-full max-w-2xl grid-cols-2 gap-6">
        <div className="flex flex-col items-center gap-1">
          <Node icon="🗄" label="PostgreSQL" />
          <Down />
          <Node icon="📊" label="Analytics Engine" />
        </div>
        <div className="flex flex-col items-center gap-1">
          <Node icon="🔌" label="WebSocket Events" />
          <Down />
          <Node icon="🖥" label="Angular Dashboard" />
        </div>
      </div>

      {/* Merge */}
      <div className="relative my-2 w-full max-w-2xl">
        <div className="mx-auto flex w-2/3 justify-between">
          <div className="h-4 w-px bg-primary/60" />
          <div className="h-4 w-px bg-primary/60" />
        </div>
        <div className="mx-auto h-px w-2/3 bg-primary/60" />
        <div className="mx-auto h-4 w-px bg-primary/60" />
        <div className="flex justify-center">
          <ArrowRight className={`h-3 w-3 rotate-90 ${accentClass}`} />
        </div>
      </div>

      <Node icon="📈" label="Live Monitoring" edge />
    </div>
  );
}

function InfraFlowArchitectureFlow({
  accentClass,
  accentBorder,
  accentBg,
}: {
  accentClass: string;
  accentBorder: string;
  accentBg: string;
}) {
  const Node = ({
    icon,
    label,
    edge,
    danger,
  }: {
    icon: string;
    label: string;
    edge?: boolean;
    danger?: boolean;
  }) => (
    <div
      className={`flex w-full max-w-sm items-center gap-2.5 rounded-xl border px-4 py-3 font-mono text-sm shadow-sm ${
        danger
          ? "border-red-500/40 bg-red-500/10 text-red-400"
          : edge
            ? `${accentBorder} ${accentBg} ${accentClass}`
            : "border-border bg-card/80 text-foreground"
      }`}
    >
      <span className="text-lg leading-none">{icon}</span>
      <span>{label}</span>
    </div>
  );

  const Down = ({ tone = "accent" }: { tone?: "accent" | "danger" }) => (
    <div className="my-1 flex flex-col items-center">
      <div
        className={`h-5 w-px ${
          tone === "danger"
            ? "bg-gradient-to-b from-red-500/70 to-red-500/10"
            : "bg-gradient-to-b from-amber-400/70 to-amber-400/10"
        }`}
      />
      <ArrowRight
        className={`h-3 w-3 rotate-90 ${tone === "danger" ? "text-red-400" : accentClass}`}
      />
    </div>
  );

  const main: { icon: string; label: string }[] = [
    { icon: "📄", label: "Google Sheet Entry (Application URL)" },
    { icon: "📂", label: "GitHub Repository Parsing" },
    { icon: "📥", label: "Repository Content Extraction" },
    { icon: "🔄", label: "Repository Data Normalization" },
    { icon: "🧠", label: "Application Type Detection" },
    { icon: "📋", label: "Build Configuration Generation" },
    { icon: "🏗", label: "Deployment Planning" },
    { icon: "⚙", label: "Infrastructure Plan Generation" },
    { icon: "📄", label: "Terraform Specification Generation" },
    { icon: "📝", label: "Terraform File Creation" },
    { icon: "📦", label: "Terraform Packaging" },
    { icon: "☁", label: "Terraform Apply" },
    { icon: "🚀", label: "Cloud Infrastructure Provisioned" },
  ];

  return (
    <div className="flex flex-col items-center gap-1">
      {main.map((n, i) => (
        <div key={n.label} className="flex w-full flex-col items-center">
          <Node icon={n.icon} label={n.label} edge={i === 0 || i === main.length - 1} />
          {i < main.length - 1 && <Down />}
        </div>
      ))}

      {/* Lifecycle / Destroy path */}
      <div className="mt-8 w-full max-w-sm">
        <div className="mb-3 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Lifecycle Path
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="flex flex-col items-center gap-1">
          <Node icon="🗑" label="Terraform Destroy" danger />
          <Down tone="danger" />
          <Node icon="♻" label="Infrastructure Cleanup" danger />
        </div>
      </div>
    </div>
  );
}





function ArchitectureModal({
  project,
  onClose,
}: {
  project: ProjectDetail | null;
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!project) return;
    setZoom(1);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project || !project.architecture) return null;
  const isAccent = project.accent === "accent";
  const isAmber = project.accent === "amber";
  const isEmerald = project.accent === "emerald";
  const accentClass = isAmber ? "text-amber-400" : isEmerald ? "text-emerald-400" : isAccent ? "text-accent" : "text-primary";
  const accentBorder = isAmber ? "border-amber-400/40" : isEmerald ? "border-emerald-400/40" : isAccent ? "border-accent/40" : "border-primary/40";
  const accentBg = isAmber ? "bg-amber-400/10" : isEmerald ? "bg-emerald-400/10" : isAccent ? "bg-accent/10" : "bg-primary/10";
  const steps = project.architecture;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto bg-background/85 px-4 py-10 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative flex items-center justify-between border-b border-border px-8 py-5">
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full border ${accentBorder} ${accentBg} px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider ${accentClass}`}
            >
              <Workflow className="h-3 w-3" /> System Architecture
            </span>
            <h3 className="font-display text-lg font-bold sm:text-xl">{project.name}</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 rounded-full border border-border bg-background/60 px-2 py-1 sm:flex">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.1).toFixed(2)))}
                className="grid h-6 w-6 place-items-center rounded-full text-muted-foreground hover:text-foreground"
              >
                −
              </button>
              <span className="w-10 text-center font-mono text-[10px] text-muted-foreground">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(2, +(z + 0.1).toFixed(2)))}
                className="grid h-6 w-6 place-items-center rounded-full text-muted-foreground hover:text-foreground"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="ml-1 rounded-full px-2 font-mono text-[10px] text-muted-foreground hover:text-foreground"
              >
                reset
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background/60 text-muted-foreground transition-colors hover:text-foreground"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Diagram */}
        <div className="relative overflow-auto bg-background/30 p-6 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08] bg-grid"
          />
          <div
            className="relative mx-auto origin-top transition-transform"
            style={{ transform: `scale(${zoom})`, maxWidth: 720 }}
          >
            <div className="mb-6 text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Data Flow · Pipeline
              </div>
              <div className="mt-1 font-display text-base font-semibold text-foreground">
                {project.tagline}
              </div>
            </div>
            {project.name === "Mexa STM" ? (
              <MexaArchitectureFlow
                accentClass={accentClass}
                accentBorder={accentBorder}
                accentBg={accentBg}
              />
            ) : project.name === "InfraFlow" ? (
              <InfraFlowArchitectureFlow
                accentClass={accentClass}
                accentBorder={accentBorder}
                accentBg={accentBg}
              />
            ) : (
            <div className="flex flex-col items-stretch gap-2">
              {steps.map((step, i) => {
                const isEdge = i === 0 || i === steps.length - 1;
                return (
                  <div key={step} className="flex flex-col items-center">
                    <div
                      className={`w-full max-w-md rounded-xl border px-5 py-3 text-center font-mono text-sm shadow-sm ${
                        isEdge
                          ? `${accentBorder} ${accentBg} ${accentClass}`
                          : "border-border bg-card/80 text-foreground"
                      }`}
                    >
                      {step}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="my-1 flex flex-col items-center">
                        <div className="h-5 w-px bg-gradient-to-b from-primary/70 to-primary/10" />
                        <ArrowRight
                          className={`h-3 w-3 rotate-90 ${accentClass}`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            )}
            {project.architectureNote && (
              <p className="mx-auto mt-8 max-w-lg text-center text-[13px] leading-relaxed text-muted-foreground">
                {project.architectureNote}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-background/40 px-8 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Architecture · {project.name}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {steps.length} stages
          </div>
        </div>
      </div>
    </div>
  );
}


/* ---------------- ACHIEVEMENTS ---------------- */
function AchievementsSection() {
  const hacks = [
    {
      name: "FutureX Hack 2026",
      place: "1st Place",
      detail: "AI-Powered Software Vulnerability Detection",
      cert: futurexCert.url,
      tier: "gold" as const,
    },
    {
      name: "Synthetix 4.0",
      place: "1st Place",
      detail: "Production Retrieval-Augmented Generation System",
      cert: synthetixCert.url,
      tier: "gold" as const,
    },
    {
      name: "NanoHack 2026",
      place: "1st Place",
      detail: "Intent-Based Content Discovery Platform",
      cert: nanohackCert.url,
      tier: "gold" as const,
    },
    {
      name: "Energize 2026",
      place: "2nd Place",
      detail: "Black Start Optimization System",
      cert: energizeCert.url,
      tier: "silver" as const,
    },
  ];

  const [openCert, setOpenCert] = useState<null | { name: string; src: string }>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!openCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenCert(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openCert]);

  useEffect(() => {
    setZoom(1);
  }, [openCert]);

  return (
    <section id="achievements" className="relative border-y border-border bg-card/20 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Achievements"
          title="Results That Speak"
          description="Four podium finishes and academic distinction built through consistent execution and problem-solving."
        />

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {hacks.map((h, i) => {
              const isGold = h.tier === "gold";
              const cardCls = isGold
                ? "border-amber-400/30 hover:border-amber-300/70 hover:shadow-[0_0_50px_-12px_rgba(251,191,36,0.55)]"
                : "border-purple-400/30 hover:border-purple-300/70 hover:shadow-[0_0_50px_-12px_rgba(192,132,252,0.5)]";
              const badgeCls = isGold
                ? "bg-gradient-to-r from-amber-400 via-yellow-300 to-cyan-300 text-slate-900"
                : "bg-gradient-to-r from-purple-400 via-fuchsia-300 to-slate-200 text-slate-900";
              const glowBg = isGold
                ? "bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_60%)]"
                : "bg-[radial-gradient(circle_at_top_right,rgba(192,132,252,0.18),transparent_60%)]";
              const Icon = isGold ? Trophy : Medal;
              return (
                <button
                  key={h.name}
                  type="button"
                  onClick={() => setOpenCert({ name: h.name, src: h.cert })}
                  className={`group relative overflow-hidden rounded-2xl border bg-card/60 p-6 text-left backdrop-blur transition-all ${cardCls}`}
                >
                  <div className={`pointer-events-none absolute inset-0 ${glowBg}`} />
                  <div className="relative">
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider shadow-sm ${badgeCls}`}
                      >
                        <Icon className="h-3 w-3" /> {h.place}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        #{i + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold">{h.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{h.detail}</p>
                    <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-foreground">
                      View Certificate <ExternalLink className="h-3 w-3" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 backdrop-blur">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_60%)]" />
            <div className="relative flex h-full flex-col">
              <div className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                <GraduationCap className="h-3.5 w-3.5" /> Academic Achievements
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-background/40 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    CGPA
                  </div>
                  <div
                    className="mt-1 font-display text-4xl font-bold"
                    style={{ background: "var(--grad-primary)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                  >
                    9.4
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-background/40 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Department Rank
                  </div>
                  <div
                    className="mt-1 font-display text-4xl font-bold"
                    style={{ background: "var(--grad-primary)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                  >
                    2nd
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="rounded-xl border border-border bg-background/40 p-4">
                  <div className="flex items-start gap-3">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-primary-foreground"
                      style={{ background: "var(--grad-primary)" }}
                    >
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-display text-sm font-semibold">
                        B.Tech Information Technology
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        Rajalakshmi Engineering College
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {openCert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/85 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setOpenCert(null)}
        >
          <div
            className="relative flex h-full max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-card/90 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <div className="font-display text-sm font-semibold sm:text-base">
                {openCert.name} — Certificate
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))}
                  className="rounded-lg border border-border bg-background/60 p-2 text-muted-foreground transition hover:text-foreground"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-mono text-[11px] text-muted-foreground">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(4, +(z + 0.25).toFixed(2)))}
                  className="rounded-lg border border-border bg-background/60 p-2 text-muted-foreground transition hover:text-foreground"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpenCert(null)}
                  className="ml-2 rounded-lg border border-border bg-background/60 p-2 text-muted-foreground transition hover:text-foreground"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-background/40 p-4">
              <div className="mx-auto flex min-h-full items-center justify-center">
                <img
                  src={openCert.src}
                  alt={`${openCert.name} certificate`}
                  className="max-w-none select-none rounded-lg shadow-lg transition-transform"
                  style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? "100%" : "none" }}
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------- CERTIFICATIONS ---------------- */
function CertificationsSection() {
  const certs = [
    { name: "Introduction to Cloud Computing", issuer: "IBM", src: certIntroCloud.url },
    { name: "Cloud Economics", issuer: "AWS", src: certCloudEconomics.url },
    { name: "Containers on AWS", issuer: "AWS", src: certContainersAws.url },
    { name: "Migrating Workloads to AWS", issuer: "AWS", src: certMigratingAws.url },
    { name: "Digital Sovereignty on AWS", issuer: "AWS", src: certDigitalSovereignty.url },
    { name: "Machine Learning & Generative AI", issuer: "AWS", src: certGenaiEssentials.url },
  ];

  const [openCert, setOpenCert] = useState<{ name: string; src: string } | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!openCert) return;
    setZoom(1);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openCert]);

  return (
    <section id="certifications" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <SectionHeader
        eyebrow="Certifications"
        title="Validated Through Continuous Learning"
        description="Industry-recognized certifications across cloud, AI, software engineering, and emerging technologies."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => setOpenCert({ name: c.name, src: c.src })}
            className="group cursor-pointer rounded-2xl border border-border bg-card/60 p-5 text-left backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_45px_-12px_var(--primary)]"
          >
            <div className="mb-3 flex items-center justify-between">
              <span
                className="grid h-9 w-9 place-items-center rounded-lg text-primary-foreground"
                style={{ background: "var(--grad-primary)" }}
              >
                <Award className="h-4 w-4" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {c.issuer}
              </span>
            </div>
            <div className="font-display text-sm font-semibold leading-snug">{c.name}</div>
            <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-foreground">
              View Certificate <ExternalLink className="h-3 w-3" />
            </div>
          </button>
        ))}
      </div>

      {openCert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/85 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setOpenCert(null)}
        >
          <div
            className="relative flex h-full max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-card/90 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <div className="font-display text-sm font-semibold sm:text-base">
                {openCert.name} — Certificate
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))}
                  className="rounded-lg border border-border bg-background/60 p-2 text-muted-foreground transition hover:text-foreground"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-mono text-[11px] text-muted-foreground">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(4, +(z + 0.25).toFixed(2)))}
                  className="rounded-lg border border-border bg-background/60 p-2 text-muted-foreground transition hover:text-foreground"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpenCert(null)}
                  className="ml-2 rounded-lg border border-border bg-background/60 p-2 text-muted-foreground transition hover:text-foreground"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-background/40 p-4">
              <div className="mx-auto flex min-h-full items-center justify-center">
                <img
                  src={openCert.src}
                  alt={`${openCert.name} certificate`}
                  className="max-w-none select-none rounded-lg shadow-lg transition-transform"
                  style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? "100%" : "none" }}
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
function ServicesSection() {
  const services: { title: string; Icon: ComponentType<{ className?: string }>; desc: string }[] = [
    {
      title: "AI Application Development",
      Icon: Brain,
      desc: "End-to-end LLM-powered applications, from prompt engineering to deployment.",
    },
    {
      title: "RAG System Development",
      Icon: Boxes,
      desc: "Hybrid retrieval, reranking and knowledge-graph augmented pipelines.",
    },
    {
      title: "Cloud Architecture & Deployment",
      Icon: Cloud,
      desc: "AWS-native architectures designed for cost, scale, and reliability.",
    },
    {
      title: "Workflow Automation (n8n)",
      Icon: Workflow,
      desc: "Automated pipelines connecting GitHub, Terraform, AWS and internal tools.",
    },
    {
      title: "Backend API Development",
      Icon: ServerCog,
      desc: "REST APIs in Node.js & FastAPI with clean, scalable system design.",
    },
  ];
  return (
    <section id="services" className="relative border-y border-border bg-card/20 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Services"
          title="What I help build"
          description="Engineering offerings focused on intelligent, cloud-native software."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, Icon, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all hover:border-primary/40"
            >
              <span
                className="mb-4 grid h-11 w-11 place-items-center rounded-xl text-primary-foreground"
                style={{ background: "var(--grad-primary)" }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CURRENT FOCUS ---------------- */
function CurrentFocusSection() {
  const focus: { title: string; Icon: ComponentType<{ className?: string }> }[] = [
    { title: "Agentic AI Systems", Icon: Brain },
    { title: "Knowledge Graphs", Icon: Network },
    { title: "Cloud-Native Applications", Icon: Cloud },
    { title: "AI Automation", Icon: Workflow },
    { title: "LLM Infrastructure", Icon: ServerCog },
  ];
  return (
    <section id="focus" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-center">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-primary backdrop-blur">
            <Target className="h-3 w-3" /> Currently Focused On
          </div>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
            What I'm <span style={{ color: "var(--primary)" }}>building</span> &amp;{" "}
            <span style={{ color: "var(--accent)" }}>exploring</span> next.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            The intersection of AI infrastructure, agentic systems, and cloud-native engineering —
            where the next wave of production intelligence is taking shape.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {focus.map(({ title, Icon }, i) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-5 backdrop-blur transition-all hover:border-primary/40"
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid h-12 w-12 place-items-center rounded-xl text-primary-foreground"
                  style={{ background: "var(--grad-primary)" }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-base font-semibold">{title}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Active · 0{i + 1}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email";
    if (!form.subject.trim()) next.subject = "Subject is required";
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      const subject = `[Portfolio Contact] ${form.subject.trim()}`;
      const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`;
      const mailto = `mailto:hemalatha280307@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="relative border-t border-border bg-card/20 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          description="Open to AI Engineering, Software Engineering, Cloud Engineering, internships, collaborations, and startup opportunities."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact info */}
          <div className="space-y-4">
            {[
              {
                Icon: Mail,
                label: "Email",
                value: "hemalatha280307@gmail.com",
                href: "mailto:hemalatha280307@gmail.com",
              },
              { Icon: Phone, label: "Phone", value: "+91 96775 18781", href: "tel:+919677518781" },
              { Icon: MapPin, label: "Location", value: "Chennai, India", href: null as string | null },
            ].map(({ Icon, label, value, href }) => {
              const Inner = (
                <div className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur transition-all hover:border-primary/40">
                  <span
                    className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl text-primary-foreground"
                    style={{ background: "var(--grad-primary)" }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {label}
                    </div>
                    <div className="truncate text-sm font-medium text-foreground">{value}</div>
                  </div>
                </div>
              );
              return href ? (
                <a key={label} href={href} className="block">
                  {Inner}
                </a>
              ) : (
                <div key={label}>{Inner}</div>
              );
            })}

            <div className="pt-2">
              <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Connect
              </div>
              <div className="flex items-center gap-3">
                {[
                  { Icon: Linkedin, href: "https://www.linkedin.com/in/hemalatha-m07", label: "LinkedIn" },
                  { Icon: Github, href: "https://github.com/hemalatha-0307", label: "GitHub" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-card/60 text-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary hover:shadow-[0_0_25px_-5px_var(--primary)]"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-border bg-card/60 p-7 backdrop-blur"
          >
            <div className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
              <Rocket className="h-3.5 w-3.5" /> Send a Message
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" placeholder="Your name" value={form.name} onChange={update("name")} error={errors.name} />
              <Field label="Email" type="email" placeholder="you@company.com" value={form.email} onChange={update("email")} error={errors.email} />
            </div>
            <div className="mt-4">
              <Field label="Subject" placeholder="What's this about?" value={form.subject} onChange={update("subject")} error={errors.subject} />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                rows={5}
                value={form.message}
                onChange={update("message")}
                placeholder="Tell me about the project or role…"
                className="w-full resize-none rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary/60"
              />
              {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
              style={{ background: "var(--grad-primary)", boxShadow: "var(--shadow-glow)" }}
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
            {status === "success" && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Message sent successfully. I will get back to you soon.
              </div>
            )}
            {status === "error" && (
              <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                Something went wrong sending your message. Please email me directly at hemalatha280307@gmail.com.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-background/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary/60 ${error ? "border-red-500/60" : "border-border"}`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}


/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="relative border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center lg:flex-row lg:text-left lg:px-10">
        <div className="flex items-center gap-2.5">
          <span
            className="grid h-8 w-8 place-items-center rounded-lg font-display text-xs font-bold text-primary-foreground"
            style={{ background: "var(--grad-primary)" }}
          >
            HM
          </span>
          <span className="font-display text-sm font-semibold">
            Hemalatha M<span className="text-primary">.</span>
          </span>
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          <Zap className="mr-1 inline h-3 w-3 text-primary" />
          Engineering systems that think, automate &amp; scale.
        </p>
        <div className="flex items-center gap-3 text-muted-foreground">
          {[
            { Icon: Github, href: "https://github.com/hemalatha-0307" },
            { Icon: Linkedin, href: "https://www.linkedin.com/in/hemalatha-m07" },
            { Icon: Mail, href: "mailto:hemalatha280307@gmail.com" },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="grid h-8 w-8 place-items-center rounded-full border border-border transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
