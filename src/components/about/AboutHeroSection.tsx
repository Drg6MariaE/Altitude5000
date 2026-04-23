import { aboutHeroCopy } from "../../data/aboutPageContent";
import { aboutHeroSlides } from "../../data/assets";
import { useAutoplayCarousel } from "../../hooks/useAutoplayCarousel";

const SLIDE_MS = 6500;

export const AboutHeroSection = () => {
  const n = Math.min(aboutHeroSlides.length, aboutHeroCopy.length);
  const slides = aboutHeroSlides.slice(0, n);
  const copy = aboutHeroCopy.slice(0, n);
  const [active] = useAutoplayCarousel(n, SLIDE_MS);

  /* Active slide last in DOM so it stacks above during opacity crossfade (esp. wrap 3→0). */
  const slideOrder = slides
    .map((slide, i) => ({ slide, i }))
    .sort((a, b) => {
      if (a.i === active) return 1;
      if (b.i === active) return -1;
      return a.i - b.i;
    });

  const copyOrder = copy
    .map((block, i) => ({ block, i }))
    .sort((a, b) => {
      if (a.i === active) return 1;
      if (b.i === active) return -1;
      return a.i - b.i;
    });

  return (
    <section className="about-hero" aria-labelledby="about-hero-heading">
      <div className="about-hero__media">
        {slideOrder.map(({ slide, i }) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={
              i === active ? "about-hero__photo about-hero__photo--active" : "about-hero__photo"
            }
            aria-hidden={i !== active}
            decoding="async"
          />
        ))}
      </div>

      <div className="about-hero__eclipse" aria-live="polite">
        <div className="about-hero__eclipse-fill">
          {copyOrder.map(({ block, i }) => (
            <div
              key={block.title}
              className={
                i === active
                  ? "about-hero__copy-slide about-hero__copy-slide--active"
                  : "about-hero__copy-slide"
              }
              aria-hidden={i !== active}
            >
              <h2 id={i === active ? "about-hero-heading" : undefined} className="about-hero__title">
                {block.title}
              </h2>
              <p className="about-hero__body">{block.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
