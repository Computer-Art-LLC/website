import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { Stretched, Tags, Window, container } from "@/components/ui";

const people = [
  { name: "viola he", handle: "v10101a" },
  { name: "Jame Coyne", handle: "lo.fi.sci.fi" },
];

function Person({ name, handle }: { name: string; handle: string }) {
  return (
    <a
      href={`https://www.instagram.com/${handle}`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[var(--lime)] underline decoration-1 underline-offset-[6px] hover:decoration-2"
    >
      {name}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header>
        <h1 className="sr-only">Computer Art, LLC</h1>
        {/* Wide banner: full width on desktop, a swipeable strip on phones. */}
        <div className="overflow-x-auto sm:overflow-visible">
          <Image
            src="/images/comart.jpg"
            alt="Computer Art, LLC — creative business for computers & artists. viola and Jame posing with laptops among office chairs, with old Mac file icons scattered around."
            width={3200}
            height={1000}
            priority
            sizes="(min-width: 640px) 100vw, 820px"
            className="block h-64 w-auto max-w-none sm:h-auto sm:w-full"
          />
        </div>
      </header>

      <main className={`${container} pb-16`}>
        <p className="mx-auto max-w-3xl py-14 text-center text-2xl leading-snug sm:py-20 sm:text-4xl">
          Computer Art, LLC is a creative services and production company by{" "}
          <Person {...people[0]} /> and <Person {...people[1]} />.
        </p>

        <h2 className="pb-12 text-[var(--lime)]">
          <Stretched className="text-4xl sm:text-6xl">Recent projects</Stretched>
        </h2>

        <ul className="grid gap-20 md:grid-cols-2 md:gap-x-14">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}/`} className="group flex flex-col gap-5">
                <Window
                  title={p.window}
                  shot={p.cover}
                  priority={i === 0}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="transition-[transform,box-shadow] duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[10px_10px_0_rgba(0,0,0,0.35)]"
                />
                <h3 className="pt-5 text-[var(--lime)]">
                  <Stretched className="text-3xl leading-none sm:text-4xl">{p.title}</Stretched>
                </h3>
                <Tags year={p.year} tags={p.tags} />
                <p className="text-lg leading-relaxed">{p.summary}</p>
                <span className="text-lg text-[var(--lime)] underline-offset-4 group-hover:underline">
                  View project →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
