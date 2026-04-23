import { AboutFaqCarousel } from "../components/about/AboutFaqCarousel";
import { AboutHeroSection } from "../components/about/AboutHeroSection";
import {
  aboutDifferenceParagraph,
  aboutOurStory,
  aboutTestimonials,
} from "../data/aboutPageContent";
import { aboutMountainsSplit, aboutStoryBandBg } from "../data/assets";
import "../styles/AboutPage.css";

const DiffIconSun = () => (
  <svg className="about-diff__icon" viewBox="0 0 48 48" aria-hidden="true">
    <circle
      cx="24"
      cy="24"
      r="10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M24 6v4M24 38v4M6 24h4M38 24h4M11.6 11.6l2.8 2.8M33.6 33.6l2.8 2.8M11.6 36.4l2.8-2.8M33.6 14.4l2.8-2.8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const DiffIconRain = () => (
  <svg className="about-diff__icon" viewBox="0 0 48 48" aria-hidden="true">
    <path
      d="M36 30h4a6 6 0 000-12h-.3a8 8 0 00-15.1-3.2A6 6 0 0012 20a6 6 0 006 10h2"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M14 38l2-6M22 40l2-6M30 38l2-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const DiffIconMountainAir = () => (
  <svg
    className="about-diff__icon about-diff__icon--last"
    viewBox="0 0 48 48"
    aria-hidden="true"
  >
    <path
      d="M24 10L15 22h18L24 10M24 22L12 34h24L24 22M24 34L10 44h28L24 34M24 44v4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="about-hero-bleed">
        <AboutHeroSection />
      </div>

      <section
        className="about-story-band"
        style={{ backgroundImage: `url(${aboutStoryBandBg})` }}
        aria-labelledby="about-story-heading"
      >
        <div className="about-story">
          <div className="about-story__eclipse2text">
            <div className="about-story__ellipse2" aria-hidden="true" />
            <div className="about-story__copy">
              <h2 id="about-story-heading" className="about-story__title">
                {aboutOurStory.title}
              </h2>
              <p className="about-story__p">{aboutOurStory.body}</p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="about-testimonials-band"
        aria-labelledby="about-testimonials-heading"
      >
        <div className="about-testimonials-inner">
          <h2
            id="about-testimonials-heading"
            className="about-testimonials__title"
          >
            Real Voices. Don&apos;t just take our word for it.
          </h2>
          <div className="about-testimonials__grid">
            {aboutTestimonials.map((t) => (
              <figure key={t.line} className="about-testimonial-card">
                <div className="about-testimonial-card__panel">
                  <figcaption className="about-testimonial-card__byline">
                    {t.line}
                  </figcaption>
                  <blockquote className="about-testimonial-card__quote">
                    <p>{t.quote}</p>
                  </blockquote>
                </div>
                <div
                  className="about-testimonial-card__stars"
                  aria-hidden="true"
                >
                  ★★★★
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        className="about-split-band"
        aria-label="The Altitude Difference and FAQ"
      >
        <div className="about-split about-split--immersive">
          <div className="about-split__blend" aria-hidden="true">
            <div className="about-split__ellipse" />
            <div className="about-split__mountains">
              <img
                src={aboutMountainsSplit}
                alt=""
                className="about-split__mountains-img"
                decoding="async"
              />
            </div>
          </div>
          <div className="about-split__grid">
            <div className="about-split__diff">
              <h2 className="about-split__diff-title">
                The Altitude Difference
              </h2>
              <p className="about-diff-paragraph">{aboutDifferenceParagraph}</p>
              <div className="about-diff-icons" aria-hidden="true">
                <DiffIconSun />
                <DiffIconRain />
                <DiffIconMountainAir />
              </div>
            </div>
            <div className="about-split__faq">
              <AboutFaqCarousel />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
