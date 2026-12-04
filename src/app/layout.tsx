import type { Metadata } from "next";
import Image from "next/image";
import { Stretched, edge } from "@/components/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "Computer Art, LLC",
  description:
    "Computer Art, LLC — creative business for computers & artists, by viola he and Jame Coyne.",
};

const contact = [
  { label: "viola@computerart.llc", href: "mailto:viola@computerart.llc" },
  { label: "jame@computerart.llc", href: "mailto:jame@computerart.llc" },
  { label: "@computerartllc", href: "https://www.instagram.com/computerartllc" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full text-white selection:bg-[var(--lime)] selection:text-[var(--blue)]">
        {children}
        <footer className="border-t border-white/20 pb-3 pt-5">
          <div
            className={`${edge} flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left`}
          >
            <div className="flex items-center gap-3">
              <Image
                src="/sketch.png"
                alt="Hand, heart, and computer sketch"
                width={688}
                height={546}
                className="h-auto w-10 opacity-80 invert"
              />
              <Stretched className="text-2xl text-[var(--lime)]">Computer Art, LLC</Stretched>
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {contact.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="text-lg underline underline-offset-4 hover:text-[var(--lime)]"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
