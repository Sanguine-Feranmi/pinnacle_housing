import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import BackLink from "@/components/detail/BackLink";
import FourPetalFlower from "@/components/shared/icons/FourPetalFlower";
import NewsCard from "@/components/cards/NewsCard";

export default function RecentArticles({ posts }) {
  if (posts.length === 0) return null;

  return (
    <section className="mt-24 bg-black pb-20 lg:mt-36 lg:pb-24">
      <Container>
        <div className="border-t border-[#2A2A2A]" />
      </Container>

      <Container className="pt-16 lg:pt-20">
        <div className="mb-8 lg:hidden">
          <BackLink href="/news" label="Back to all News" />
        </div>

        <SectionHeader
          icon={<FourPetalFlower />}
          title="Recent Articles"
          action={<BackLink href="/news" label="Back to all News" className="hidden lg:inline-flex" />}
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
          {posts.map((post) => (
            <li key={post.id}>
              <NewsCard
                item={post}
                imageAspectClassName="aspect-[1/1] md:aspect-[1.6/1] lg:aspect-[2/1]"
                titleClassName="mt-3 font-display text-lg text-white md:line-clamp-2 lg:line-clamp-none"
                readMoreLabel="Read more..."
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
