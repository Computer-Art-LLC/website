import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, type Credit } from "@/lib/projects";
import { Label, Stretched, Tags, Window, container, edge, pill, pillText } from "@/components/ui";
import { Collage } from "@/components/collage";

// Static export: only the slugs listed here exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.title} — Computer Art, LLC` } : {};
}

/** Bold stretched role label over plain white names and notes. */
function Credits({ credits }: { credits: Credit[] }) {
  return (
    <dl className="flex flex-col gap-6">
      {credits.map((c) => (
        <div key={c.role} className="flex flex-col gap-0.5 text-lg leading-snug">
          <dt className="pb-1">
            <Label>{c.role}</Label>
          </dt>
          {[...c.names, ...(c.notes ?? [])].map((n, j) => (
            <dd key={j}>{n}</dd>
          ))}
        </div>
      ))}
    </dl>
  );
}

/** Additional credits: role on the left, names stacked on the right. */
function MoreCredits({ credits }: { credits: Credit[] }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-4 text-lg leading-snug">
      {credits.map((c) => (
        <div key={c.role} className="contents">
          <dt className="relative top-[2px]">
            <Label>{c.role}</Label>
          </dt>
          <dd className="flex flex-col">
            {[...c.names, ...(c.notes ?? [])].map((n, j) => (
              <span key={j}>{n}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <header className="border-b border-white/20">
        <div className={`${edge} flex items-center justify-between gap-4 pb-4 pt-7`}>
          <Link href="/" className="text-[var(--lime)]">
            <Stretched className="text-2xl sm:text-3xl">Computer Art, LLC</Stretched>
          </Link>
        </div>
      </header>

      <main className={`${container} pb-28 pt-16 sm:pt-24`}>
        <h1 className="pb-8 text-[var(--lime)]">
          <Stretched className="text-4xl leading-none sm:text-7xl">{p.title}</Stretched>
        </h1>
        <Tags year={p.year} tags={p.tags} />

        <div className="mt-12">
          <Collage main={{ title: p.window, shot: p.cover }} extras={p.collage} />
        </div>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-5 lg:col-span-7">
            {p.body.map((para, j) => (
              <p key={j} className="text-xl leading-relaxed">
                {para}
              </p>
            ))}
            {p.links.length > 0 && (
              <p className="flex flex-wrap gap-1.5 pt-2">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${pill} border border-[var(--lime)] text-[var(--lime)] transition-colors hover:bg-[var(--lime)] hover:text-[var(--blue)]`}
                  >
                    <span className={pillText}>{l.label} ↗</span>
                  </a>
                ))}
              </p>
            )}
          </div>

          <aside className="flex flex-col gap-10 border-t border-white/20 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-1">
            <Credits credits={p.credits} />
            {p.extraCredits && <MoreCredits credits={p.extraCredits} />}
          </aside>
        </div>

        <figure className="mt-24">
          <ul className="grid grid-cols-2 gap-2 sm:gap-3">
            {p.gallery.map((s) => (
              <li key={s.src} className={s.wide ? "col-span-2" : ""}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  sizes={s.wide ? "(min-width: 1280px) 1150px, 100vw" : "(min-width: 1280px) 575px, 50vw"}
                  className="block aspect-[16/10] h-auto w-full object-cover"
                />
              </li>
            ))}
          </ul>
          {p.galleryCaption && (
            <figcaption className="pt-3 text-right text-lg">{p.galleryCaption}</figcaption>
          )}
        </figure>

        {p.audience && (
          <section className="mt-28">
            <h2 className="pb-6 text-[var(--lime)]">
              <Stretched className="text-4xl leading-none sm:text-5xl">{p.audience.heading}</Stretched>
            </h2>
            <p className="max-w-2xl pb-10 text-xl leading-relaxed">{p.audience.intro}</p>
            <ul className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
              {p.audience.items.map((a) => (
                <li key={a.shot.src} className="flex flex-col gap-3">
                  <Window
                    title={`logo_${a.by}.png`}
                    shot={a.shot}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    imageClassName="aspect-square object-contain"
                  />
                  <p className="text-lg leading-snug">
                    <Label>by {a.by}</Label>
                    <br />
                    {a.where}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {next.slug !== p.slug && (
          <Link
            href={`/projects/${next.slug}/`}
            className="group mt-24 flex flex-col items-end gap-3 text-right"
          >
            <Label>Next project</Label>
            <span className="text-[var(--lime)] underline-offset-8 group-hover:underline">
              <Stretched className="text-3xl sm:text-5xl">{next.title} →</Stretched>
            </span>
          </Link>
        )}
      </main>
    </>
  );
}
