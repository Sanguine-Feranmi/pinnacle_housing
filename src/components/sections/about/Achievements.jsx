import Container from "@/components/shared/Container";
import StackedDiamonds from "@/components/shared/icons/StackedDiamonds";
import StatCard from "@/components/cards/StatCard";
import AwardCard from "@/components/cards/AwardCard";
import { achievements as defaultAchievements } from "@/data/about";

export default function Achievements({ achievements = defaultAchievements }) {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="bg-black py-16 text-center md:py-20 lg:py-28"
    >
      <Container>
        <div className="flex items-center justify-center gap-4">
          <h2
            id="achievements-heading"
            className="font-display text-2xl font-bold text-white md:text-4xl lg:text-5xl"
          >
            Our<br className="md:hidden" /> Achievements
          </h2>
          <StackedDiamonds />
        </div>
        <p className="mx-auto mt-4 max-w-[520px] text-sm text-ink">{achievements.description}</p>

        <div className="mt-12 lg:px-4">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {achievements.stats.map((stat) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
          <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-3">
            {achievements.awards.map((award) => (
              <AwardCard key={award.year + award.label} year={award.year} label={award.label} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
