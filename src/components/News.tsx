import Reveal from "./Reveal";

type NewsItem = {
  date: string;
  dateTime: string;
  title: string;
  accent: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
};

const items: NewsItem[] = [
  {
    date: "11 December 2026",
    dateTime: "2026-12-11",
    title: "Speaking in Limassol on agents across businesses",
    accent: "Limassol",
    paragraphs: [
      "Alexander Papacosta spoke at an X AI community event in Limassol, Cyprus, on Friday 11 December 2026.",
      "It was a Grok bot community meetup. The talk was about using agents to run multiple businesses in different sectors.",
    ],
    image: "/limassol-grok-meetup.jpg",
    imageAlt:
      "Alexander Papacosta presenting at a Grok bot community meetup in Limassol, pointing at a slide titled THE STACK",
  },
];

function titleWithAccent(title: string, accent: string) {
  const at = title.indexOf(accent);
  if (at === -1) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="text-gold">{accent}</span>
      {title.slice(at + accent.length)}
    </>
  );
}

export default function News() {
  return (
    <section id="news" className="py-24 lg:py-32 border-t border-white/8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-20">
        {items.map((item, i) => (
          <article
            key={item.dateTime}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start"
          >
            <div>
              {i === 0 && (
                <Reveal>
                  <p className="text-gold text-xs tracking-[0.28em] uppercase mb-4">News</p>
                </Reveal>
              )}
              <Reveal delay={0.08}>
                <time
                  dateTime={item.dateTime}
                  className="block text-sm tracking-wide text-ivory/45 mb-4"
                >
                  {item.date}
                </time>
              </Reveal>
              <Reveal delay={0.14}>
                <h2 className="font-sans font-semibold tracking-tight text-3xl md:text-4xl mb-6 leading-tight">
                  {titleWithAccent(item.title, item.accent)}
                </h2>
              </Reveal>
              {item.paragraphs.map((paragraph, p) => (
                <Reveal key={paragraph} delay={0.2 + p * 0.06}>
                  <p
                    className={`text-ivory/65 leading-relaxed ${
                      p === 0 ? "text-lg mb-4" : "mb-4 last:mb-0"
                    }`}
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal direction={i % 2 === 0 ? "right" : "left"}>
              <div className="overflow-hidden border border-white/10 bg-navy">
                <img src={item.image} alt={item.imageAlt} className="w-full h-auto" />
              </div>
            </Reveal>
          </article>
          ))}
      </div>
    </section>
  );
}
