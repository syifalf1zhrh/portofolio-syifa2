import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function ProjectImage({ src, alt, className = "", priority = false, sizes = "(max-width: 1024px) 100vw, 50vw" }: Props) {
  const safe = src || "/images/projects/placeholder-generic.svg";
  return (
    <div className={`relative overflow-hidden bg-paper-deep ${className}`}>
      <Image src={safe} alt={alt} fill className="object-cover" sizes={sizes} priority={priority} />
    </div>
  );
}