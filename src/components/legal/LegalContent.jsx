import Container from "@/components/shared/Container";
import LegalBlock from "@/components/legal/LegalBlock";

export default function LegalContent({ blocks }) {
  return (
    <section className="bg-black">
      <Container>
        <article aria-labelledby="legal-title" className="pt-6 pb-16 lg:mx-auto lg:max-w-[820px] lg:pt-8 lg:pb-20">
          {blocks.map((block, i) => {
            const previousType = i > 0 ? blocks[i - 1].type : null;
            const compact =
              (previousType === "h2" && block.type === "h3") || (previousType === "h3" && block.type === "h4");

            return <LegalBlock key={block.id ?? i} block={block} compact={compact} />;
          })}
        </article>
      </Container>
    </section>
  );
}
