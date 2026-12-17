import Reveal, { RevealGroup, RevealItem } from "./Reveal";

const testimonials = [
  {
    quote:
      "Coming into the bootcamp, I expected to simply sharpen my writing skills and maybe pick up a few new techniques. But what I received was so much more. It far exceeded my expectations. I didn't just grow as a writer. I grew spiritually, emotionally, and in confidence.",
    location: "New Jersey, USA",
  },
  {
    quote:
      "I looked forward to each session with limitless expectations because each session comes with fresh challenges and knowledge. This bootcamp should have no end—only pauses. It is not just a class, it's a potter's house where souls and hearts are being molded and crafted beautifully for good works.",
    location: "Lagos, Nigeria",
  },
  {
    quote:
      "The spoken word lessons were power packed and insightful. My knowledge bank was expanded, my skill was refined, and I learned more about the Bible. The bootcamp helped with my delivery and made me more confident and dedicated to the work God called me to do.",
    location: "Peterborough, England",
  },
  {
    quote:
      "The community felt like a family. Even those you know are more advanced don't make you feel even a bit little of yourself. Everyone was just so great, and I got to learn a lot from all the participants and make great friends.",
    location: "Molyko-Buea, Cameroon",
  },
  {
    quote:
      "I learned how to use more descriptive writing and explore different poetic forms. I was taught not only how to be creative in writing, but also in delivery. I am concluding the bootcamp a better, more intentional communicator.",
    location: "Virginia, USA",
  },
  {
    quote:
      "The assignments led me on a deeper walk with Jesus. I sought the Lord for assignments that led my quest to learning more about Him through His word. Poets Speak Louder has caused me to be freer and accepting of my gift.",
    location: "New York City, USA",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="grain bg-ink text-ink-foreground scroll-mt-20 section-py">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-flame">Bootcamp Testimonials</p>
          <h2 id="testimonials-title" className="mt-5 max-w-5xl text-5xl leading-[0.95] md:text-7xl">
            Voices shaped <em className="text-flame">by the experience.</em>
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-px bg-ink-foreground/15 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial) => (
            <RevealItem key={testimonial.location} className="bg-ink p-7 md:p-8">
              <span aria-hidden="true" className="font-display text-6xl leading-none text-flame">“</span>
              <blockquote className="mt-2 text-lg leading-[1.75] text-ink-foreground/85">
                {testimonial.quote}
              </blockquote>
              <p className="mt-7 border-t border-ink-foreground/15 pt-5 text-sm font-bold text-amber">
                PSL Bootcamp Participant
              </p>
              <p className="mt-1 text-xs text-ink-foreground/55">{testimonial.location}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
