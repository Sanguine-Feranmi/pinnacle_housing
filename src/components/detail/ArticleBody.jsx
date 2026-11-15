import ArticleSection from "@/components/detail/ArticleSection";

export default function ArticleBody({ sections, articleRef }) {
  return (
    <article ref={articleRef}>
      {sections.map((section, i) => (
        <ArticleSection key={section.id} section={section} isFirst={i === 0} />
      ))}
    </article>
  );
}
