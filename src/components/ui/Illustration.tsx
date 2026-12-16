import Image from "next/image";

export type IllustrationName =
  | "desk"
  | "network"
  | "projects"
  | "cloud-ai"
  | "mail"
  | "sleeping"
  | "coffee"
  | "books"
  | "terminal"
  | "clock"
  | "person-typing"
  | "server"
  | "mouse"
  | "magnifier"
  | "sticky"
  | "lightbulb"
  | "headphones"
  | "plant"
  | "cable"
  | "globe"
  | "megaphone"
  | "phone";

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
  "person-typing": "/images/illustrations/person-typing.svg",
  server: "/images/illustrations/server.svg",
  mouse: "/images/illustrations/mouse.svg",
  magnifier: "/images/illustrations/magnifier.svg",
  sticky: "/images/illustrations/sticky.svg",
  lightbulb: "/images/illustrations/lightbulb.svg",
  headphones: "/images/illustrations/headphones.svg",
  plant: "/images/illustrations/plant.svg",
  cable: "/images/illustrations/cable.svg",
  globe: "/images/illustrations/globe.svg",
  megaphone: "/images/illustrations/megaphone.svg",
  phone: "/images/illustrations/phone.svg",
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
  "person-typing": "Line drawing of a person typing on a laptop",
  server: "Line drawing of a server rack",
  mouse: "Line drawing of a computer mouse",
  magnifier: "Line drawing of a magnifying glass over a document",
  sticky: "Line drawing of stacked sticky notes",
  lightbulb: "Line drawing of a light bulb with rays",
  headphones: "Line drawing of headphones",
  plant: "Line drawing of a small potted plant",
  cable: "Line drawing of a network cable plug",
  globe: "Line drawing of a globe on a stand",
  megaphone: "Line drawing of a megaphone",
  phone: "Line drawing of a telephone",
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
