import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { phoneFrame, textLink } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Bus Alarm",
  description:
    "How Fernando Mattos built an iPhone alarm that knows his shifts, the timetable and live bus delays.",
};

const CODE_URL = "https://github.com/FernandoMMattos/dublin-bus-times";

const steps = [
  {
    title: "I pick my shifts",
    text: "A small web app has one row for each day: Morning, Evening or Off.",
  },
  {
    title: "The server plans the trip",
    text: "It compares every journey I could take, adds the walk at both ends, and picks the one that lets me leave latest.",
  },
  {
    title: "My phone sets the alarm",
    text: "Before each shift, an iOS Shortcut asks the server when to leave and sets an alarm for that minute.",
  },
  {
    title: "It keeps watching",
    text: "The server checks the plan again every minute. If the bus is cancelled or I need to leave earlier, I get a notification that moves the alarm when I tap it.",
  },
];

const decisions = [
  {
    title: "A wrong alarm is worse than an early one",
    text: "If a bus is running early, the alarm moves earlier. If it’s running late, the alarm stays put, because the bus may catch up.",
  },
  {
    title: "It works without live data",
    text: "If the live feed is down, the plan uses the timetable and says so. If a nightly timetable update fails, the old one stays in place.",
  },
  {
    title: "Some buses leave at 25:10",
    text: "Timetable files count past midnight, so 25:10 belongs to the day before. Times are counted in a way that stays correct when the clocks change.",
  },
  {
    title: "Private by default",
    text: "People sign in with passkeys, so there’s no password to steal. The phone’s key can only ask when to leave, not read or change anything.",
  },
];

const heading = "text-2xl font-semibold tracking-tight md:text-3xl";

const BusAlarm = () => {
  return (
    <main className="mx-auto w-full max-w-3xl flex-grow px-5 md:px-6">
      <header className="flex flex-col items-center py-14 text-center md:py-20">
        <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
          Bus Alarm
        </h1>
        <p className="mt-4 max-w-lg text-xl leading-relaxed text-balance text-[var(--text-secondary)]">
          An alarm for the latest bus or Luas that still gets me to work on
          time.
        </p>
        <p className="mt-4 text-sm text-[var(--text-secondary)]">
          Python · FastAPI · React · TypeScript · SQLite · Fly.io
        </p>
        <Link
          href={CODE_URL}
          target="_blank"
          className={`${textLink} mt-5`}
          aria-label="View the Bus Alarm code on GitHub"
        >
          View code
          <ArrowUpRight size={18} aria-hidden />
        </Link>
      </header>

      <div className="overflow-hidden rounded-3xl bg-[var(--surface)] px-6 pt-12">
        <div className={`mx-auto h-[27rem] w-72 max-w-full ${phoneFrame}`}>
          <div className="relative h-full w-full">
            <Image
              src="/projects/bus-alarm-mobile.webp"
              alt="The week planner, with Morning, Evening or Off for each day"
              fill
              preload
              sizes="288px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      <section className="mt-14">
        <h2 className={heading}>The problem</h2>
        <p className="mt-4 text-lg leading-relaxed text-pretty">
          I work shifts, so the bus I need changes from day to day. To know when
          to leave, I had to think about the timetable, live delays and the walk
          at both ends. I wanted my phone to work it out for me.
        </p>
      </section>

      <section className="mt-14">
        <h2 className={heading}>How it works</h2>
        <ol className="mt-6 space-y-6">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="flex gap-4">
              <span
                aria-hidden
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] font-semibold text-[var(--accent)]"
              >
                {index + 1}
              </span>
              <div className="pt-1">
                <h3 className="text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-1 text-lg leading-relaxed text-pretty text-[var(--text-secondary)]">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className={heading}>Decisions that mattered</h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {decisions.map(({ title, text }) => (
            <li key={title} className="rounded-3xl bg-[var(--surface)] p-6">
              <h3 className="text-lg font-semibold tracking-tight text-balance">
                {title}
              </h3>
              <p className="mt-2 leading-relaxed text-pretty text-[var(--text-secondary)]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className={heading}>How I keep it reliable</h2>
        <p className="mt-4 text-lg leading-relaxed text-pretty">
          Tests run on every push, and a new version only goes live when they
          all pass. They include signing in and planning a week in a real
          browser, accessibility checks in light and dark mode, and a Lighthouse
          score of 100 in all four categories.
        </p>
      </section>

      <section className="mt-14">
        <h2 className={heading}>What I’d change for more people</h2>
        <p className="mt-4 text-lg leading-relaxed text-pretty">
          It’s built for me and a few coworkers, so it runs on one server with
          one SQLite file. That’s simple and cheap, but if the server fails,
          alarms stop until I restore a backup. For many more people, I’d move
          to managed Postgres on two machines and run the background checks in
          their own worker. It also only works with iPhones, so Android would
          need its own app.
        </p>
      </section>

      <p className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 py-16 text-lg md:py-20">
        <Link href="/projects" className={textLink}>
          All projects
          <ChevronRight size={18} aria-hidden />
        </Link>
      </p>
    </main>
  );
};

export default BusAlarm;
