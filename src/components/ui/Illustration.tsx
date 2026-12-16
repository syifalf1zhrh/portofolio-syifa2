import Image from "next/image";

type IllustrationName =
  | "desk"
  | "network"
  | "projects"
  | "cloud-ai"
  | "mail"
  | "sleeping"
  | "coffee"
  | "books"
  | "terminal"
  | "clock";

const sources: Record<IllustrationName, string> = {
  desk: "/images/illustrations/desk.svg",
  network: "/images/illustrations/network.svg",
  projects: "/images/illustrations/projects.svg",
  "cloud-ai": "/images/illustrations/cloud-ai.svg",
  mail: "/images/illustrations/mail.svg",
  sleeping: "/images/illustrations/sleeping.svg",
  coffee: "/images/illustrations/coffee.svg",
  books: "/images/illustrations/books.svg",
  terminal: "/images/illustrations/terminal.svg",
  clock: "/images/illustrations/clock.svg",
};

const alts: Record<IllustrationName, string> = {
  desk: "Line drawing of a laptop and a small desk lamp",
  network: "Line drawing of a network router with signal waves",
  projects: "Line drawing of stacked project folders and documents",
  "cloud-ai": "Line drawing of a cloud with sparkling stars",
  mail: "Line drawing of an envelope with a wax seal",
  sleeping: "Line drawing of a person asleep on top of a stack of notes",
  coffee: "Line drawing of a coffee cup with steam",
  books: "Line drawing of a stack of books with a bookmark",
  terminal: "Line drawing of a code terminal window",
  clock: "Line drawing of an alarm clock",
};

export function Illustration({
  name,
  className = "",
}: {
  name: IllustrationName;
  className?: string;
}) {
  return (
    <span className={`illustration ${className}`}>
      <Image
        src={sources[name]}
        alt={alts[name]}
        width={360}
        height={190}
        className="h-auto w-full bw-image"
      />
    </span>
  );
}
