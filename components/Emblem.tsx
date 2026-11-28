import Image from "next/image";

type Props = { className?: string; withText?: boolean; uid?: string };

/**
 * School logo (public/logo.webp). To change the logo everywhere on the site,
 * replace that one file. `withText` / `uid` are kept for compatibility.
 */
export const LOGO_SRC = "/logo.webp";

export default function Emblem({ className = "h-12 w-12" }: Props) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <Image src={LOGO_SRC} alt="School logo" fill sizes="(min-width: 640px) 384px, 200px" className="object-contain" />
    </span>
  );
}
