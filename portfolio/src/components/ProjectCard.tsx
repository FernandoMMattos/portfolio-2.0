import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export const textLink =
  "inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline";

export const phoneFrame =
  "overflow-hidden rounded-t-[2rem] border-x-[6px] border-t-[6px] border-zinc-700 bg-black shadow-2xl";

type ProjectCardProps = {
  title: string;
  description: string;
  /** Links starting with "/" stay on this site; others open a new tab. */
  links: { label: string; href: string }[];
  tech?: string[];
  image: { src: string; alt: string; device: "phone" | "desktop" };
  /** Full grid width, with the text beside the screenshot on larger screens. */
  wide?: boolean;
  /** Load the screenshot straight away. Use for the first card on a page. */
  eager?: boolean;
  heading?: "h2" | "h3";
};

const ProjectCard = ({
  title,
  description,
  links,
  tech,
  image,
  wide = false,
  eager = false,
  heading: Heading = "h2",
}: ProjectCardProps) => {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl bg-[var(--surface)] pt-10 text-center ${
        wide
          ? "md:col-span-2 md:grid md:grid-cols-2 md:items-center md:pt-0 md:text-left"
          : ""
      }`}
    >
      <div className={`px-6 ${wide ? "md:py-14 md:pr-4 md:pl-12" : ""}`}>
        <Heading
          className={`font-semibold tracking-tight ${
            wide ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
          }`}
        >
          {title}
        </Heading>
        <p
          className={`mx-auto mt-3 max-w-xs text-lg text-pretty text-[var(--text-secondary)] ${
            wide ? "md:mx-0 md:max-w-sm" : ""
          }`}
        >
          {description}
        </p>
        {tech && (
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            {tech.join(" · ")}
          </p>
        )}
        <div
          className={`mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 ${
            wide ? "md:justify-start" : ""
          }`}
        >
          {links.map(({ label, href }) => {
            const internal = href.startsWith("/");
            const Icon = internal ? ChevronRight : ArrowUpRight;
            return (
              <Link
                key={href}
                href={href}
                target={internal ? undefined : "_blank"}
                className={textLink}
                aria-label={`${label}: ${title}`}
              >
                {label}
                <Icon size={18} aria-hidden />
              </Link>
            );
          })}
        </div>
      </div>

      {/* mt-auto lines the screenshots up when a neighbour has more text */}
      <div className={`mt-auto pt-10 ${wide ? "md:self-end md:pt-12" : ""}`}>
        {image.device === "phone" ? (
          <div className={`mx-auto h-80 w-60 ${phoneFrame}`}>
            <div className="relative h-full w-full">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading={eager ? "eager" : "lazy"}
                sizes="240px"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : (
          <div className="relative ml-6 h-80 overflow-hidden rounded-tl-2xl shadow-2xl md:ml-10">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="565px"
              className="object-cover object-left-top"
            />
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
