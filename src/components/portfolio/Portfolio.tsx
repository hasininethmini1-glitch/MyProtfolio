import { ArrowDown, ArrowRight, Check, Code2, Database, Download, GraduationCap, Github, Languages as LanguagesIcon, Lightbulb, Linkedin, Mail, MonitorCog, ShieldCheck, TerminalSquare, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import workspaceImage from "@/assets/developer-workspace.jpg";
import { courses, education, journey, navigation, personal, skillGroups } from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { Projects } from "./Projects";
import { Contact } from "./Contact";
import { SectionHeading } from "./SectionHeading";
import { BriefcaseBusiness } from "lucide-react";
import { Award, ExternalLink } from "lucide-react";

const skillIcons = [Code2, MonitorCog, Database, TerminalSquare, Wrench, Lightbulb, ShieldCheck];

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-190 items-end overflow-hidden border-b border-border pt-24 sm:min-h-205 lg:min-h-190">
      <img src={workspaceImage} alt="Modern software development workspace with a laptop displaying code" width={1600} height={1200} className="absolute inset-0 size-full object-cover object-[64%_center] opacity-55" />
      
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/95 to-background/25" />
      <div className="absolute inset-0 bg-linear-to-r from-background via-transparent to-background/35" />
      <div className="absolute right-[8%] top-32 hidden w-64 rounded-lg border border-primary/20 bg-background/70 p-4 font-mono text-xs text-muted-foreground shadow-2xl backdrop-blur-md lg:block animate-drift" aria-hidden="true">
        <p><span className="text-primary">const</span> developer = &#123;</p>
        <p className="pl-4">focus: <span className="text-warm">"practical solutions"</span>,</p>
        <p className="pl-4">status: <span className="text-warm">"open to work"</span></p>
        <p>&#125;;</p>
      </div>
      <div className="absolute bottom-40 right-[8%] z-10 hidden lg:block">
        <div className="size-64 overflow-hidden rounded-full border-4 border-primary bg-card shadow-2xl xl:size-80">
          <img
            src="/My_Photo.jpg"
            alt={personal.name}
            className="size-full object-cover object-top"
          />
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 font-mono text-xs font-medium text-primary">
            <span className="size-2 rounded-full bg-primary" />
            Open to Associate Software Engineer &amp; Full-Stack roles
          </div>
          <p className="mb-3 font-mono text-sm text-muted-foreground">Hello, world — I'm</p>
          <h1 className="font-display text-5xl font-semibold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">Hasini Nethmini<span className="text-primary">.</span></h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-lg font-semibold sm:text-xl">
            <span className="text-primary">IT Intern</span>
            <span className="hidden h-5 w-px bg-border sm:block" />
            <span className="text-foreground">Aspiring Associate Software Engineer</span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground">HNDIT candidate completing NAITA industrial training, passionate about building practical software solutions and modern full-stack applications.</p>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">I enjoy solving real-world problems, building user-friendly web applications, working with relational and NoSQL databases, and continuously strengthening my software engineering and networking skills.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button size="lg" onClick={() => goTo("projects")}><ArrowRight />View My Projects</Button>
            <Button asChild size="lg" variant="outline"><a href={personal.cvPath} download="Hasini-Nethmini-CV.pdf"><Download />Download CV</a></Button>
            <Button size="lg" variant="ghost" onClick={() => goTo("contact")}><Mail />Contact Me</Button>
          </div>
          <div className="mt-8 flex items-center gap-2">
            <span className="mr-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">Connect</span>
            <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11"><a href={personal.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github /></a></Button>
            <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11"><a href={personal.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin /></a></Button>
            <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11"><a href={personal.socials.email} target="_blank" rel="noreferrer" aria-label="Email Hasini"><Mail /></a></Button>
          </div>
        </div>
        <button onClick={() => goTo("highlights")} className="absolute bottom-10 right-8 hidden items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary lg:flex"><ArrowDown className="size-4" />Explore profile</button>
      </div>
    </section>
  );
}

function Highlights() {
  const items = [
    ["Associate Software Engineer", "Target full-time role post-internship"],
    ["HNDIT Final Stage", "Completing NAITA Industrial Training"],
    ["CGPA 3.79 / 4.00", "Completed all 4 academic semesters"],
    ["Full-Stack & Networking", "Web apps, databases & IT operations"],
  ];
  return (
    <section id="highlights" aria-label="Profile highlights" className="bg-background py-8">
      <div className="mx-auto grid max-w-7xl divide-y divide-border border-y border-border px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map(([title, description], index) => (
          <div key={title} className="px-4 py-6 sm:px-6">
            <p className="font-mono text-xs text-primary">0{index + 1}</p>
            <h2 className="mt-2 font-display text-lg font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const info = [
    ["Name", personal.name],
    ["Target Role", "Associate Software Engineer"],
    ["Focus", "Full-Stack Development & IT"],
    ["Education", "HNDIT (CGPA 3.79)"],
    ["Location", personal.location],
  ];
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_.75fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Profile" title="About Me" />
            <div className="space-y-5 text-base leading-8 text-muted-foreground">
              <p>I'm a motivated and detail-oriented HNDIT candidate (CGPA 3.79 / 4.00 across all four semesters) currently completing my NAITA industrial training as an IT Intern at ANC Education. I have a strong foundation in software engineering, full-stack web development, databases, and networking.</p>
              <p>My academic and practical projects span human resource and employee management, inventory control, e-commerce, patient management, attendance, payroll, leave, task tracking, and reporting. Alongside my current IT internship, a prior Banking Internship at Regional Development Bank gave me structured corporate and data-handling experience.</p>
              <p>Upon completing my internship and HNDIT qualification, I am seeking a full-time position as an Associate Software Engineer or Junior Full-Stack Developer where I can contribute to real-world software systems and grow within an engineering team.</p>
            </div>
          </div>
          <aside className="self-end rounded-lg border border-border bg-card p-6 shadow-xl sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="grid size-11 place-items-center rounded-md bg-primary text-primary-foreground">
                <TerminalSquare className="size-5" />
              </div>
              <div>
                <p className="font-display font-semibold">Profile snapshot</p>
                <p className="text-sm text-muted-foreground">Software &amp; IT developer</p>
              </div>
            </div>
            <dl className="divide-y divide-border">
              {info.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[90px_1fr] gap-4 py-3.5 text-sm">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="border-y border-border bg-surface/85 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Technical toolkit" title="Skills & Technologies" intro="A practical foundation spanning application development, databases, networking, design, and productivity tools." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[index] ?? Code2;
            return (
              <article key={group.title} className={`rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/45 ${index === 0 ? "lg:col-span-2" : ""}`}>
                <div className="flex items-center gap-3">
                  <Icon className="size-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold">{group.title}</h3>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="rounded-md border border-border bg-secondary px-3 py-2 text-sm text-secondary-foreground">{skill}</span>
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

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Professional exposure" title="Work Experience" />
        
        {/* Single Unified Timeline */}
        <div className="relative max-w-4xl space-y-10 border-l-2 border-primary/40 pl-7 sm:pl-10">
          
          {/* 1. Latest Role: IT Intern (NAITA Industrial Training for HNDIT) */}
          <div className="relative">
            <span className="absolute -left-9.25 top-1 flex size-4 items-center justify-center sm:-left-12.25">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-4 rounded-full border-4 border-background bg-primary" />
            </span>

            <article className="rounded-xl border border-primary/40 bg-card p-6 shadow-xl transition-all hover:border-primary/70 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                      October 2026 — Present
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      Current Role • NAITA Industrial Training
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                    IT Intern
                  </h3>
                  <p className="mt-1.5 font-medium text-muted-foreground">
                    ANC Education – Colombo, Sri Lanka
                  </p>
                </div>

                <div className="hidden rounded-lg border border-primary/20 bg-primary/10 p-3 sm:block">
                  <BriefcaseBusiness className="size-6 text-primary" />
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-6 text-muted-foreground">
                <p className="leading-7">
                  Completing NAITA-accredited HNDIT industrial training by contributing to day-to-day IT operations, internal web development, and enterprise technical support within a fast-paced higher-education environment.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>Assist with maintaining, updating, and enhancing internal web pages, portals, and institutional digital workflows.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>Provide frontline technical troubleshooting, hardware/software diagnostics, and end-user support for staff and academic systems.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>Collaborate with senior IT professionals to maintain operational uptime, system administration, and network reliability.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Web Development", "IT Operations", "Technical Support", "System Administration", "Troubleshooting", "Network & Hardware"].map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-md border border-primary/25 bg-primary/5 px-2.5 py-1 font-mono text-xs font-medium text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </div>

          {/* 2. Previous Role: Banking Internship */}
          <div className="relative">
            <span className="absolute -left-9.25 top-1 size-4 rounded-full border-4 border-background bg-muted-foreground/60 sm:-left-12.25" />

            <article className="rounded-xl border border-border bg-card p-6 shadow-lg transition-all hover:border-primary/40 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">
                    September 2023 — March 2024
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                    Banking Internship
                  </h3>
                  <p className="mt-1.5 font-medium text-muted-foreground">
                    Regional Development Bank (RDB) – Gampaha / Colombo District Office
                  </p>
                </div>

                <div className="hidden rounded-lg border border-border bg-secondary/50 p-3 sm:block">
                  <BriefcaseBusiness className="size-6 text-muted-foreground" />
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-6 text-muted-foreground">
                <p className="leading-7">
                  Gained structured corporate banking exposure across district-level operations, strengthening analytical accuracy, stakeholder communication, and data handling workflows.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>Managed financial documentation, database records, and operational reporting using enterprise office tools.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>Adapted to regulated banking workflows while collaborating across teams to deliver accurate daily administrative support.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["MS Excel", "MS Access", "MS Word", "MS PowerPoint", "Data Management"].map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center rounded-md border border-border bg-secondary/50 px-2.5 py-1 font-mono text-xs font-medium text-secondary-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          </div>

        </div>
      </div>
    </section>
  );
}

function EducationAndCourses() {
  return (
    <>
      {/* Education Section */}
      <section id="education" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Academic foundation" title="Education" />
          <div className="grid gap-5 lg:grid-cols-3">
            {education.map((item, index) => (
              <article
                key={item.title}
                className={`rounded-lg border p-6 ${
                  index === 0 ? "border-primary/40 bg-accent lg:col-span-2" : "border-border bg-card"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <GraduationCap className="size-6 shrink-0 text-primary" />
                  <p className="font-mono text-xs text-primary">{item.date || item.institution}</p>
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold">{item.title}</h3>
                {item.date ? <p className="mt-2 text-sm text-muted-foreground">{item.institution}</p> : null}
                <ul className="mt-5 space-y-2">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Courses & Certifications Section */}
      <section id="certifications" className="border-y border-border bg-surface/85 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Continued learning"
            title="Courses & Certifications"
            intro="Structured learning completed alongside academic and practical software development work."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {courses.map((course) => (
              <article key={course.title} className="flex flex-col justify-between rounded-lg border border-border bg-card p-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {course.status}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {"date" in course ? course.date : ""}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">{course.title}</h3>
                  <p className="mt-2 text-sm font-medium text-primary">{course.institution}</p>
                  <p className="mt-4 leading-7 text-muted-foreground">{course.description}</p>
                </div>

                {"certificateUrl" in course && course.certificateUrl ? (
                  <div className="mt-6 pt-2">
                    <Button asChild variant="outline" size="sm" className="gap-2">
                      <a
                        href={course.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Award className="size-4 text-primary" />
                        View Certificate
                        <ExternalLink className="size-3.5" />
                      </a>
                    </Button>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function JourneyAndValue() {
  const values = [
    ["Problem Solving", "Ability to approach real-world problems logically and develop practical software solutions."], 
    ["Full-Stack Foundation", "Practical foundation in frontend, backend, and database technologies."], 
    ["Continuous Learning", "Actively developing technical knowledge through academic work, Cisco certifications, and practical projects."], 
    ["Workplace & Industry Exposure", "Hands-on experience through an IT Internship at ANC Education (NAITA) and a Banking Internship at RDB."]
  ];

  return (
    <>
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Development path" title="Professional Journey" />
          <div className="grid gap-0 md:grid-cols-3">
            {journey.map((item) => (
              <article key={item.year} className="relative border-l border-border pb-9 pl-7 md:border-l-0 md:border-t md:px-4 md:pt-8">
                <span className="absolute -left-1.5 top-0 size-3 rounded-full bg-primary md:-top-1.5 md:left-4" />
                <p className="font-mono text-xs font-semibold text-primary">{item.year}</p>
                <h3 className="mt-3 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.place}</p>
                {item.detail ? <p className="mt-2 text-xs text-muted-foreground">{item.detail}</p> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/85 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[.35fr_.65fr]">
            <div>
              <SectionHeading eyebrow="Communication" title="Languages" />
              <div className="flex flex-wrap gap-3">
                <span className="flex items-center gap-2 rounded-md border border-border bg-card px-4 py-3"><LanguagesIcon className="size-4 text-primary" />English</span>
                <span className="flex items-center gap-2 rounded-md border border-border bg-card px-4 py-3"><LanguagesIcon className="size-4 text-primary" />Sinhala</span>
              </div>
            </div>
            <div>
              <SectionHeading eyebrow="Working strengths" title="What I Bring" />
              <div className="grid gap-4 sm:grid-cols-2">
                {values.map(([title, text], index) => (
                  <article key={title} className="rounded-lg border border-border bg-card p-5">
                    <span className="font-mono text-xs text-primary">0{index + 1}</span>
                    <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-background py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-border pb-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-display text-xl font-semibold">Hasini Nethmini<span className="text-primary">.</span></p>
            <p className="mt-2 text-sm text-muted-foreground">IT Intern <span className="text-primary">|</span> Associate Software Engineer</p>
          </div>
          <nav aria-label="Footer navigation" className="flex max-w-2xl flex-wrap gap-x-5 gap-y-3">
            {navigation.map(([label, id]) => (
              <button key={id} onClick={() => goTo(id)} className="text-sm text-muted-foreground transition-colors hover:text-primary">{label}</button>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">© 2026 Hasini Nethmini. All rights reserved.</p>
          <div className="flex gap-4">
            <a href={personal.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary"><Github className="size-5" /></a>
            <a href={personal.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary"><Linkedin className="size-5" /></a>
            <a href={personal.socials.email} aria-label="Email" className="text-muted-foreground hover:text-primary"><Mail className="size-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Portfolio() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <EducationAndCourses />
        <JourneyAndValue />
        <Contact />
      </main>
      <Footer />
    </>
  );
}