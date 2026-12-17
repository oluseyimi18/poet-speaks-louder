import Image from "next/image";
import Reveal from "./Reveal";
import { founderBio } from "@/lib/content";

export default function Founder() {
  return (
    <section id="founder" aria-labelledby="founder-title" className="wrap scroll-mt-20 section-py">
      <Reveal>
        <p className="eyebrow text-clay">Leadership</p>
        <h2 id="founder-title" className="mt-5 text-5xl leading-[0.95] md:text-7xl">
          About <em className="text-flame">the Founder</em>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <Reveal className="relative min-h-[32rem] overflow-hidden rounded-sm bg-[#eadfd2]">
          <Image
            src="/photos/dr-fortunate.jpg"
            alt="Dr. Fortunate, founder of Poets Speak Louder"
            fill
            sizes="(min-width: 1024px) 36vw, 100vw"
            className="object-cover object-center"
          />
        </Reveal>
        <Reveal className="lg:py-4">
          {founderBio.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-muted-foreground mt-6 text-base leading-[1.9] first:mt-0 md:text-lg">
              {paragraph}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
