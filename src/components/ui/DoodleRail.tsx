import { Illustration, type IllustrationName } from "@/components/ui/Illustration";

export function DoodleRail({
  names,
  side = "right",
  className = "",
}: {
  names: IllustrationName[];
  side?: "left" | "right";
  className?: string;
}) {
  return (
    <div className={`doodle-rail ${side === "left" ? "doodle-rail--left" : ""} ${className}`} aria-hidden="true">
      {names.map((name, i) => (
        <Illustration
          key={`${name}-${i}`}
          name={name}
          className={`doodle-rail-item doodle-rail-item--${i % 3}`}
        />
      ))}
    </div>
  );
}
