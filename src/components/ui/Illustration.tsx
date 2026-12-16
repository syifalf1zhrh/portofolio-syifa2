import Image from "next/image";

type IllustrationName = "desk" | "network" | "projects" | "cloud-ai" | "mail";

const sources: Record<IllustrationName, string> = {
  desk: "/images/illustrations/desk.svg",
  network: "/images/illustrations/network.svg",
  projects: "/images/illustrations/projects.svg",
  "cloud-ai": "/images/illustrations/cloud-ai.svg",
  mail: "/images/illustrations/mail.svg",
};

const alts: Record<IllustrationName, string> = {
  desk: "Line drawing of a laptop and a small desk lamp",
  network: "Line drawing of a network router with signal waves",
  projects: "Line drawing of stacked project folders and documents",
  "cloud-ai": "Line drawing of a cloud with sparkling stars",
  mail: "Line drawing of an envelope with a wax seal",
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
        width={320}
        height={220}
        className="h-auto w-full bw-image"
      />
    </span>
  );
}
