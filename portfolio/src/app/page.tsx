import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import ProjectCard, { textLink } from "@/components/ProjectCard";

const LINKEDIN_URL = "https://www.linkedin.com/in/fernandommattos/";
const GITHUB_URL = "https://github.com/FernandoMMattos";

const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-[var(--text)] px-6 py-3 font-medium text-[var(--bg)] transition-opacity hover:opacity-85";

const Home = () => {
  return (
    <main className="mx-auto w-full max-w-5xl flex-grow px-5 md:px-6">
      <section className="flex flex-col items-center py-16 text-center md:py-24">
        <Image
          src="https://github.com/FernandoMMattos.png"
          alt="Portrait of Fernando Mattos"
          width={160}
          height={160}
          preload
          className="mb-8 h-32 w-32 rounded-full object-cover md:h-40 md:w-40"
        />
        <h1 className="text-5xl font-semibold tracking-tight text-balance md:text-7xl">
          Fernando Mattos
        </h1>
        <p className="mt-3 text-2xl font-medium tracking-tight text-[var(--text-secondary)] md:text-3xl">
          Full Stack Developer in Dublin
        </p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-[var(--text-secondary)]">
          I build clean, user-friendly web apps with React, Next.js and Node.js,
          often to fix problems I run into myself.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Link href="/projects" className={primaryButton}>
            View projects
          </Link>
          <Link href={LINKEDIN_URL} target="_blank" className={textLink}>
            Get in touch
            <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
      </section>

      <section aria-labelledby="featured-heading">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="featured-heading"
            className="text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Featured work
          </h2>
          <Link href="/projects" className={`${textLink} shrink-0`}>
            See all
            <ChevronRight size={18} aria-hidden />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <ProjectCard
            wide
            eager
            heading="h3"
            title="Bus Alarm"
            description="Knows my shifts, the timetable and live delays, and sets my alarm for the latest bus that still gets me to work on time."
            links={[{ label: "How I built it", href: "/projects/bus-alarm" }]}
            image={{
              src: "/projects/bus-alarm-mobile.webp",
              alt: "Bus Alarm week planner with a morning, evening or off choice for each day",
              device: "phone",
            }}
          />
          <ProjectCard
            heading="h3"
            title="Dublin Rentals"
            description="Find a home or list one. A full stack rental site."
            links={[
              {
                label: "View code",
                href: "https://github.com/FernandoMMattos/house-renting",
              },
            ]}
            image={{
              src: "/projects/dublin-rentals-desktop.webp",
              alt: "Dublin Rentals home page with a search bar and recent listings",
              device: "desktop",
            }}
          />
          <ProjectCard
            heading="h3"
            title="POS System"
            description="The till at my old job was buggy, so I rebuilt it for fun."
            links={[
              {
                label: "Try it live",
                href: "https://toast-system-clone.vercel.app",
              },
            ]}
            image={{
              src: "/projects/rd-desktop.webp",
              alt: "POS System order screen with drink buttons and a running total",
              device: "desktop",
            }}
          />
        </div>
      </section>

      <section className="flex flex-col items-center py-20 text-center md:py-28">
        <h2 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
          Let’s build something.
        </h2>
        <p className="mt-4 max-w-md text-lg text-balance text-[var(--text-secondary)]">
          I’m looking for a developer role where I can keep growing.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Link href={LINKEDIN_URL} target="_blank" className={primaryButton}>
            Message me on LinkedIn
          </Link>
          <Link href={GITHUB_URL} target="_blank" className={textLink}>
            GitHub
            <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
