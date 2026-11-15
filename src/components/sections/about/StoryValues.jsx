import Container from "@/components/shared/Container";
import QuoteCard from "@/components/cards/QuoteCard";
import { story as defaultStory } from "@/data/about";

export default function StoryValues({ story = defaultStory }) {
  const [paragraph1, paragraph2] = story.paragraphs;

  return (
    <section id="story" aria-labelledby="story-heading" className="scroll-mt-20 bg-black py-16 md:py-20 lg:py-28">
      <Container className="lg:grid lg:grid-cols-12 lg:gap-8">
        <h2
          id="story-heading"
          className="font-display text-2xl font-bold text-white md:text-4xl lg:col-span-5 lg:text-5xl"
        >
          <span className="lg:hidden">{story.title.join(" ")}</span>
          <span className="hidden lg:inline">
            {story.title.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </span>
        </h2>

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-ink lg:col-span-7 lg:mt-0 lg:text-base">
          <p>{paragraph1}</p>

          <QuoteCard quote={story.quote} />

          <p>{paragraph2}</p>

          <div>
            <p>{story.valuesIntro}</p>
            <ul className="mt-1 list-disc space-y-0 pl-6">
              {story.values.map((value) => (
                <li key={value.name}>
                  <span className="font-normal text-white">{value.name}:</span> {value.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
