import { aboutFaqItems } from "../../data/aboutPageContent";
import { useAutoplayCarousel } from "../../hooks/useAutoplayCarousel";

const FAQ_MS = 8000;

export const AboutFaqCarousel = () => {
  const n = aboutFaqItems.length;
  const [active] = useAutoplayCarousel(n, FAQ_MS);

  return (
    <div className="about-faq-block">
      <h2 className="about-faq-block__title" id="about-faq-heading">
        Most Asked Questions
      </h2>
      <div className="about-faq-block__content" aria-live="polite">
        <div className="about-faq-eclipse__inner">
          {aboutFaqItems.map((item, i) => (
            <article
              key={item.question}
              className={
                i === active
                  ? "about-faq-panel about-faq-panel--active"
                  : "about-faq-panel"
              }
              aria-hidden={i !== active}
            >
              <h3 className="about-faq-panel__q">{item.question}</h3>
              <p className="about-faq-panel__a">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
