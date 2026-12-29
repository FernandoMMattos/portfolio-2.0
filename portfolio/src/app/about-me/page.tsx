import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { textLink } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Fernando Mattos, a Full Stack Developer based in Dublin: background, skills, education and certificates.",
};

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Express.js",
  "Python",
  "FastAPI",
  "Prisma",
  "Firebase",
];

const credentials = [
  {
    title: "Bachelor’s in Computer Science",
    detail: "Wyden Uniruy University Center, 2022–2024",
    links: [
      {
        label: "English",
        href: "https://drive.google.com/file/d/1rdYoxWl-0LJo0mGn_XCqwrNjv1_KQw26/view?usp=drive_link",
      },
      {
        label: "Portuguese",
        href: "https://drive.google.com/file/d/1iGsDVCGqJf6cXPr6v2xrISP--aZ1SMzA/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Academic transcript",
    detail: "Completed courses and grades",
    links: [
      {
        label: "English",
        href: "https://drive.google.com/file/d/1qOSzDF_JV-ZclF4OSNlwT-kKsTCvZb5e/view?usp=drive_link",
      },
      {
        label: "Portuguese",
        href: "https://drive.google.com/file/d/1_l3fePykfLiVFtPyWdURCszp8yxeGObq/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Alura courses",
    detail: "Over 2,000 hours of web development training",
    links: [
      {
        label: "Portuguese",
        href: "https://cursos.alura.com.br/user/f-manfrinm/fullCertificate/f09ee96e7afc347e936539bc88ee9870",
      },
    ],
  },
];

const AboutMe = () => {
  return (
    <main className="mx-auto w-full max-w-3xl flex-grow px-5 md:px-6">
      <header className="py-14 text-center md:py-20">
        <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
          About me
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-xl leading-relaxed text-balance text-[var(--text-secondary)]">
          I’m Fernando, a Full Stack Developer based in Dublin, Ireland.
        </p>
      </header>

      <section className="space-y-5 text-lg leading-relaxed text-pretty">
        <p>
          I like building things that solve everyday problems. The till at my
          old job was buggy, so I rebuilt it. My shifts change from day to day,
          so I made an alarm that works out which bus I need to catch.
        </p>
        <p>
          I have a degree in Computer Science and over 2,000 hours of practical
          training in web development. I’m now looking for a developer role
          where I can keep growing and work on projects that matter.
        </p>
      </section>

      <section aria-labelledby="skills-heading" className="mt-14">
        <h2
          id="skills-heading"
          className="text-2xl font-semibold tracking-tight md:text-3xl"
        >
          What I work with
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-[var(--surface)] px-4 py-2 font-medium"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section
        id="certificates"
        aria-labelledby="certificates-heading"
        className="mt-14 scroll-mt-20"
      >
        <h2
          id="certificates-heading"
          className="text-2xl font-semibold tracking-tight md:text-3xl"
        >
          Education and certificates
        </h2>
        <ul className="mt-5 divide-y divide-[var(--secondary)] rounded-3xl bg-[var(--surface)] px-6">
          {credentials.map(({ title, detail, links }) => (
            <li
              key={title}
              className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="text-[var(--text-secondary)]">{detail}</p>
              </div>
              <div className="flex shrink-0 gap-5">
                {links.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    target="_blank"
                    className={textLink}
                    aria-label={`${title}, in ${label}`}
                  >
                    {label}
                    <ArrowUpRight size={18} aria-hidden />
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 py-16 md:py-20">
        <Link
          href="https://www.linkedin.com/in/fernandommattos/"
          target="_blank"
          className="inline-flex items-center justify-center rounded-full bg-[var(--text)] px-6 py-3 font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
        >
          Message me on LinkedIn
        </Link>
        <Link
          href="https://github.com/FernandoMMattos"
          target="_blank"
          className={textLink}
        >
          GitHub
          <ArrowUpRight size={18} aria-hidden />
        </Link>
      </section>
    </main>
  );
};

export default AboutMe;
