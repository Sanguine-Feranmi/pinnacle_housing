export default function SubServiceBlock({ subService }) {
  return (
    <article>
      <h3 className="font-display text-xl font-bold text-white md:text-2xl lg:text-3xl">{subService.title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-ink lg:text-base">{subService.description}</p>
      <img
        src={subService.image}
        alt={subService.imageAlt}
        loading="lazy"
        className="mt-4 aspect-[7/5] w-full rounded-xl object-cover md:aspect-[2/1] lg:aspect-[2.1/1]"
      />
    </article>
  );
}
