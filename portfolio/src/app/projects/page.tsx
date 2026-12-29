import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCard, { textLink } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web apps built by Fernando Mattos, from a rental platform to an alarm that knows the bus timetable.",
};

const Projects = () => {
  return (
    <main className="mx-auto w-full max-w-5xl flex-grow px-5 md:px-6">
      <header className="flex flex-col items-center py-14 text-center md:py-20">
        <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
          Projects
        </h1>
        <p className="mt-4 max-w-lg text-xl leading-relaxed text-balance text-[var(--text-secondary)]">
          From a rental platform to an alarm that knows the bus timetable.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <ProjectCard
          wide
          eager
          title="Dublin Rentals"
          description="Landlords post listings with photos and a location. Renters search by area, price and room type."
          tech={["Next.js", "NestJS", "Prisma", "AWS EC2"]}
          // No live demo: the AWS hosting has ended. Add a "Live demo" link
          // here once the project is running somewhere else.
          links={[
            {
              label: "View code",
              href: "https://github.com/FernandoMMattos/house-renting",
            },
          ]}
          image={{
            src: "/projects/dublin-rentals-mobile.webp",
            alt: "Dublin Rentals home page with a search bar and recent listings",
            device: "phone",
          }}
        />
        <ProjectCard
          wide
          title="Bus Alarm"
          description="Sets my alarm for the latest bus or Luas that still gets me to work on time, live delays included."
          tech={["Python", "FastAPI", "React", "Fly.io"]}
          links={[
            { label: "How I built it", href: "/projects/bus-alarm" },
            {
              label: "View code",
              href: "https://github.com/FernandoMMattos/dublin-bus-times",
            },
          ]}
          image={{
            src: "/projects/bus-alarm-mobile.webp",
            alt: "Bus Alarm week planner with a morning, evening or off choice for each day",
            device: "phone",
          }}
        />
        <ProjectCard
          wide
          title="POS System"
          description="The till at my old job was buggy, so I rebuilt it for fun."
          tech={["Next.js"]}
          links={[
            {
              label: "Live demo",
              href: "https://toast-system-clone.vercel.app",
            },
            {
              label: "View code",
              href: "https://github.com/FernandoMMattos/Toast-system-clone",
            },
          ]}
          image={{
            src: "/projects/rd-desktop.webp",
            alt: "POS System order screen with drink buttons and a running total",
            device: "desktop",
          }}
        />
        <ProjectCard
          wide
          title="Cl00things"
          description="A clothing wishlist where you can save, filter and organise the pieces you want."
          tech={["Next.js", "Firebase"]}
          links={[
            { label: "Live demo", href: "https://cl00things.vercel.app" },
            {
              label: "View code",
              href: "https://github.com/FernandoMMattos/cl00things",
            },
          ]}
          image={{
            src: "/projects/cl00things-desktop.webp",
            alt: "Cl00things wishlist with filters and a section for each type of clothing",
            device: "desktop",
          }}
        />
      </div>

      <p className="py-16 text-center text-lg md:py-20">
        <Link
          href="https://github.com/FernandoMMattos"
          target="_blank"
          className={textLink}
        >
          More on GitHub
          <ArrowUpRight size={18} aria-hidden />
        </Link>
      </p>
    </main>
  );
};

export default Projects;
