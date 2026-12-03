import Image from "next/image";
import type { Shot } from "@/lib/projects";

/** Shared page width + side padding so header, content and footer line up. */
export const container = "mx-auto w-full max-w-7xl px-5 sm:px-10 lg:px-16";

/** Tall, squeezed Times, like the type in the banner. */
export function Stretched({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`inline-block origin-bottom scale-y-[1.45] tracking-[-0.03em] ${className}`}>
      {children}
    </span>
  );
}

/** Full-bleed header/footer rows: edge to edge with a modest gutter. */
export const edge = "w-full px-5 sm:px-8";

/** Pill shape + bold stretched text, shared by tags and link buttons. */
export const pill = "inline-block rounded-full px-3 pb-[5px] pt-[5px] text-[15px] font-bold leading-none";
export const pillText = "inline-block scale-y-[1.3] tracking-[-0.01em]";

/** Small bold stretched label (credit roles, "Next project", etc.). */
export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block origin-bottom scale-y-[1.3] text-[15px] font-bold tracking-[-0.01em] ${className}`}>
      {children}
    </span>
  );
}

/** Year and tags as pills, in bold stretched Times to match the headings. */
export function Tags({ year, tags }: { year: string; tags: string[] }) {
  const text = pillText;
  return (
    <ul className="flex flex-wrap gap-1.5">
      <li className={`${pill} border border-[var(--lime)] bg-[var(--lime)] text-[var(--blue)]`}>
        <span className={text}>{year}</span>
      </li>
      {tags.map((t) => (
        <li key={t} className={`${pill} border border-white/70 text-white`}>
          <span className={text}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** A little Aqua-ish window frame around a picture. */
export function Window({
  title,
  shot,
  priority = false,
  sizes,
  className = "",
  imageClassName = "aspect-[16/10] object-cover",
  barProps,
}: {
  title: string;
  shot: Shot;
  priority?: boolean;
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** Extra props for the title bar (e.g. drag handlers). */
  barProps?: React.HTMLAttributes<HTMLElement>;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-md border border-black/30 bg-white shadow-[6px_6px_0_rgba(0,0,0,0.35)] ${className}`}
    >
      <figcaption
        {...barProps}
        className={`flex items-center gap-1.5 border-b border-black/20 bg-gradient-to-b from-neutral-100 to-neutral-300 px-2.5 py-1.5 text-xs text-neutral-700 ${barProps?.className ?? ""}`}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate">{title}</span>
      </figcaption>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        priority={priority}
        sizes={sizes}
        draggable={false}
        className={`block h-auto w-full ${imageClassName}`}
      />
    </figure>
  );
}
