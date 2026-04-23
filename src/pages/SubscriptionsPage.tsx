import clsx from "clsx";
import { useCallback, useState } from "react";
import { productAssets } from "../data/assets";
import { useAutoplayCarousel } from "../hooks/useAutoplayCarousel";
import "../styles/SubscriptionsPage.css";

const HERO_SLIDE_MS = 5200;

const SUBSCRIPTION_HERO_SLIDES = [
  {
    id: "fresh",
    heading: "Benefits",
    text: "Fresh roast, every time. We roast weekly in small batches. You get peak flavor, not old stock.",
  },
  {
    id: "flex",
    heading: "Your schedule",
    text: "Skip a delivery, pause, or cancel anytime—no lock-in. You stay in control of every shipment.",
  },
  {
    id: "trace",
    heading: "Full transparency",
    text: "Roast date on every bag. Know exactly what you’re brewing and how fresh it is.",
  },
  {
    id: "ship",
    heading: "Fast delivery",
    text: "Ships in 24–48h with tracking by email. Straight from our roastery to your door.",
  },
  {
    id: "variety",
    heading: "Made for you",
    text: "Choose coffee, grind, and bag size—then adjust whenever your taste or routine changes.",
  },
] as const;

const {
  espressoBlend500g,
  colombia250g,
  singleOriginEthiopia250g,
  singleOriginBrazilia250g,
} = productAssets;

const FREQUENCIES = [
  { id: "2w" as const, label: "Every 2 weeks" },
  { id: "monthly" as const, label: "Monthly" },
  { id: "6w" as const, label: "Every 6 weeks" },
];

const SIZES = [
  { id: "250" as const, label: "250gr" },
  { id: "500" as const, label: "500 g" },
  { id: "1kg" as const, label: "1kg" },
];

const GRIND_OPTIONS = [
  { id: "whole" as const, label: "Whole bean" },
  { id: "espresso" as const, label: "Espresso" },
  { id: "moka" as const, label: "Moka filter" },
];

const COFFEES = [
  {
    id: "espresso-blend-500",
    title: "Espresso Blend 500gr",
    priceRon: 179,
    image: espressoBlend500g,
    alt: "Espresso Blend 500g",
  },
  {
    id: "colombia-250",
    title: "Colombia Single Origin 250gr",
    priceRon: 169,
    image: colombia250g,
    alt: "Colombia single origin 250g",
  },
  {
    id: "ethiopia-250",
    title: "Ethiopia Single Origin 250gr",
    priceRon: 189,
    image: singleOriginEthiopia250g,
    alt: "Ethiopia single origin 250g",
  },
];

const PACKAGE_CARDS = [
  {
    id: "pkg-espresso-500",
    popular: true,
    title: "Espresso Blend 500gr",
    desc: "Bold, balanced daily espresso—our house signature.",
    priceRon: 179,
    tag: "Espresso Blend",
    image: espressoBlend500g,
    imageAlt: "Espresso Blend 500g coffee bag",
  },
  {
    id: "pkg-colombia-250",
    popular: false,
    title: "Colombia Single Origin 250gr",
    desc: "Caramel sweetness and clean citrus—great for filter or pour-over.",
    priceRon: 169,
    tag: "Colombia",
    image: colombia250g,
    imageAlt: "Colombia single origin 250g coffee bag",
  },
  {
    id: "pkg-ethiopia-250",
    popular: false,
    title: "Ethiopia Single Origin 250gr",
    desc: "Floral aromatics and bright fruit—light roast character.",
    priceRon: 189,
    tag: "Ethiopia",
    image: singleOriginEthiopia250g,
    imageAlt: "Ethiopia single origin 250g coffee bag",
  },
  {
    id: "pkg-brazil-250",
    popular: false,
    title: "Brazil Single Origin 250gr",
    desc: "Nutty, chocolatey body—easygoing and crowd-pleasing.",
    priceRon: 165,
    tag: "Brazil",
    image: singleOriginBrazilia250g,
    imageAlt: "Brazil single origin 250g coffee bag",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    id: "step-plan",
    title: "Build your plan",
    text: "Pick coffee, bag size, grind, and how often you want deliveries—right on this page.",
  },
  {
    id: "step-roast",
    title: "We roast & ship",
    text: "Your order joins our next roast. We pack it fresh and send tracking by email within 24–48h.",
  },
  {
    id: "step-enjoy",
    title: "Enjoy & adjust",
    text: "Brew at home. Skip a shipment, pause, or switch coffee anytime from your account.",
  },
] as const;

/** Maps UI package card index to `subscription_plans.id` from seed (1 Starter, 2 Pro, 3 Barista). */
const PACKAGE_INDEX_TO_PLAN_ID = [1, 2, 3, 3] as const;

const FAQ_ITEMS = [
  {
    q: "Can I change coffee and grind?",
    a: "Yes. Update your coffee, grind, or bag size before each shipment from your account, or contact us and we’ll adjust it for you.",
  },
  {
    q: "Can I skip a delivery?",
    a: "You can skip any upcoming delivery from your subscription dashboard. Your schedule resumes on the next cycle.",
  },
  {
    q: "When am I charged?",
    a: "We charge when each roast batch is allocated to your order—typically 24–48 hours before shipping so you always get fresh coffee.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel or pause your plan with no long-term commitment.",
  },
  {
    q: "Where do you ship?",
    a: "We ship across Romania. Tracking is sent by email once your order leaves our roastery.",
  },
];

export const SubscriptionsPage = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<number>(1);
  const [subscriptionBanner, setSubscriptionBanner] = useState<string | null>(null);

  const subscribeWithPlan = useCallback(async (_planId: number) => {
    setSubscriptionBanner(null);
    setSubscriptionBanner("Thanks — your plan choice is noted for this visit.");
  }, []);

  const [heroSlide, goToHeroSlide] = useAutoplayCarousel(
    SUBSCRIPTION_HERO_SLIDES.length,
    HERO_SLIDE_MS,
  );
  const [frequency, setFrequency] =
    useState<(typeof FREQUENCIES)[number]["id"]>("2w");
  const [size, setSize] = useState<(typeof SIZES)[number]["id"]>("500");
  const [grindId, setGrindId] = useState<(typeof GRIND_OPTIONS)[number]["id"]>(
    "whole",
  );
  const [coffeeId, setCoffeeId] = useState(COFFEES[0].id);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const hero = SUBSCRIPTION_HERO_SLIDES[heroSlide];

  const selectedCoffee = COFFEES.find((c) => c.id === coffeeId) ?? COFFEES[0];
  const freqLabel =
    FREQUENCIES.find((f) => f.id === frequency)?.label ?? FREQUENCIES[0].label;
  const sizeLabel = SIZES.find((s) => s.id === size)?.label ?? SIZES[1].label;
  const grindLabel =
    GRIND_OPTIONS.find((g) => g.id === grindId)?.label ?? GRIND_OPTIONS[0].label;

  const toggleFaq = (index: number) => {
    setFaqOpen((prev) => (prev === index ? null : index));
  };

  return (
    <div className="subscriptions-page">
      <section
        className="subscriptions-hero"
        aria-labelledby="subscriptions-hero-title"
      >
        <div className="subscriptions-hero__stack">
          <div className="subscriptions-hero__copy">
            <div
              className="subscriptions-hero__carousel"
              role="region"
              aria-roledescription="carousel"
              aria-label="Subscription benefits"
              aria-live="polite"
            >
              <div key={hero.id} className="subscriptions-hero__slide-inner">
                <h1
                  id="subscriptions-hero-title"
                  className="subscriptions-hero__title"
                >
                  {hero.heading}
                </h1>
                <p className="subscriptions-hero__subtitle">{hero.text}</p>
              </div>
              <div
                className="subscriptions-hero__dots"
                role="group"
                aria-label="Slides"
              >
                {SUBSCRIPTION_HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`${s.heading} — slide ${i + 1} of ${SUBSCRIPTION_HERO_SLIDES.length}`}
                    aria-current={i === heroSlide ? true : undefined}
                    className={clsx(
                      "subscriptions-hero__dot",
                      i === heroSlide && "is-active",
                    )}
                    onClick={() => goToHeroSlide(i)}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="subscriptions-hero__actions">
            <a
              className="subscriptions-pill subscriptions-pill--hero"
              href="#subscription-packages"
            >
              Choose your plan
            </a>
            <a
              className="subscriptions-pill subscriptions-pill--hero subscriptions-pill--hero-wide"
              href="#subscription-builder"
            >
              Customize first delivery
            </a>
          </div>
          <ul className="subscriptions-hero__trust">
            <li>Roast date on every bag</li>
            <li>Skip any time</li>
            <li>Cancel anytime</li>
          </ul>
        </div>
      </section>

      <section
        id="subscription-builder"
        className="subscriptions-builder-section"
        aria-labelledby="subscription-builder-title"
      >
        <div className="subscriptions-builder">
          <div className="subscriptions-builder__left">
            <header className="subscriptions-builder__head">
              <h2
                id="subscription-builder-title"
                className="subscriptions-builder__title"
              >
                Build your subscription
              </h2>
              <p className="subscriptions-builder__lede">
                Set it once. Adjust anytime.
              </p>
            </header>

            <div className="subscriptions-field">
              <span className="subscriptions-field__label">Frequency:</span>
              <div
                className="subscriptions-seg subscriptions-seg--freq"
                role="group"
                aria-label="Delivery frequency"
              >
                {FREQUENCIES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={clsx(
                      "subscriptions-seg__btn",
                      frequency === f.id && "is-active",
                    )}
                    onClick={() => setFrequency(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="subscriptions-field">
              <span className="subscriptions-field__label">Size:</span>
              <div
                className="subscriptions-seg subscriptions-seg--size"
                role="group"
                aria-label="Bag size"
              >
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={clsx(
                      "subscriptions-seg__btn",
                      size === s.id && "is-active",
                    )}
                    onClick={() => setSize(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="subscriptions-field subscriptions-field--grind">
              <span className="subscriptions-field__label" id="grind-field-label">
                Grind:
              </span>
              <div className="subscriptions-grind-wrap">
                <select
                  id="subscription-grind"
                  className="subscriptions-grind-select"
                  value={grindId}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "whole" || v === "espresso" || v === "moka") {
                      setGrindId(v);
                    }
                  }}
                  aria-labelledby="grind-field-label"
                >
                  {GRIND_OPTIONS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="subscriptions-choose-label">Choose your coffee</p>

            <div className="subscriptions-coffee-panel">
              <div className="subscriptions-coffee-grid">
                {COFFEES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={clsx(
                      "subscriptions-coffee-card",
                      coffeeId === c.id && "is-selected",
                    )}
                    onClick={() => setCoffeeId(c.id)}
                  >
                    <span className="subscriptions-coffee-card__img-wrap">
                      <img src={c.image} alt={c.alt} loading="lazy" />
                    </span>
                    <span className="subscriptions-coffee-card__name">
                      {c.title}
                    </span>
                    <span className="subscriptions-coffee-card__price">
                      {c.priceRon} RON per delivery
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside
            className="subscriptions-builder__aside"
            aria-label="Plan summary"
          >
            <h3 className="subscriptions-aside__title">Your plan</h3>
            <div className="subscriptions-aside__rule" />
            <dl className="subscriptions-aside__list">
              <div>
                <dt>Frequency</dt>
                <dd>{freqLabel}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>{sizeLabel}</dd>
              </div>
              <div>
                <dt>Grind</dt>
                <dd>{grindLabel}</dd>
              </div>
              <div>
                <dt>Coffee</dt>
                <dd>{selectedCoffee.title}</dd>
              </div>
            </dl>
            <div className="subscriptions-aside__rule subscriptions-aside__rule--thick" />
            <p className="subscriptions-aside__total-label">Total today</p>
            <p className="subscriptions-aside__total-price">
              {selectedCoffee.priceRon} RON per delivery
            </p>
            {subscriptionBanner ? (
              <p className="subscriptions-aside__fineprint" style={{ marginBottom: "0.5rem" }}>
                {subscriptionBanner}
              </p>
            ) : null}
            <button
              type="button"
              className="subscriptions-start-btn"
              onClick={() => void subscribeWithPlan(selectedPlanId)}
            >
              Start subscription
            </button>
            <p className="subscriptions-aside__fineprint">
              Ships in 24 to 48h. Tracking by email.
            </p>
          </aside>
        </div>
      </section>

      <section
        id="subscription-packages"
        className="subscriptions-packages"
        aria-labelledby="subscription-packages-title"
      >
        <div className="subscriptions-packages__bar">
          <a
            href="#subscription-how"
            className="subscriptions-packages__link-left"
          >
            How it works
          </a>
          <h2
            id="subscription-packages-title"
            className="subscriptions-packages__heading"
          >
            Packages
          </h2>
          <a
            href="#subscription-packages-grid"
            className="subscriptions-packages__link-right"
          >
            Compare plans →
          </a>
        </div>
        <p className="subscriptions-packages__subtitle">
          Choose a ready plan. Customize later.
        </p>
        <div
          id="subscription-packages-grid"
          className="subscriptions-packages__grid"
        >
          {PACKAGE_CARDS.map((p, index) => (
            <article key={p.id} className="subscriptions-package-card">
              {p.popular ? (
                <span className="subscriptions-package-card__badge">
                  Most popular
                </span>
              ) : null}
              <div className="subscriptions-package-card__inner">
                <span className="subscriptions-package-card__img-wrap">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    className="subscriptions-package-card__img"
                    loading="lazy"
                  />
                </span>
                <div className="subscriptions-package-card__body">
                  <h3 className="subscriptions-package-card__title">
                    {p.title}
                  </h3>
                  <p className="subscriptions-package-card__desc">{p.desc}</p>
                  <p className="subscriptions-package-card__price">
                    {p.priceRon} RON per delivery
                  </p>
                  <span className="subscriptions-package-card__tag">
                    {p.tag}
                  </span>
                  <button
                    type="button"
                    className="subscriptions-pill subscriptions-pill--hero"
                    style={{ marginTop: "0.75rem", width: "100%" }}
                    onClick={() => {
                      const planId = PACKAGE_INDEX_TO_PLAN_ID[index] ?? 1;
                      setSelectedPlanId(planId);
                      setSubscriptionBanner(
                        `Plan #${planId} selected — press “Start subscription” to confirm.`
                      );
                    }}
                  >
                    Use this plan
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="subscription-how"
        className="subscriptions-how"
        aria-labelledby="subscription-how-title"
      >
        <h2 id="subscription-how-title" className="subscriptions-how__title">
          How it works
        </h2>
        <div className="subscriptions-how__grid">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.id} className="subscriptions-how-card">
              <h3 className="subscriptions-how-card__title">{step.title}</h3>
              <p className="subscriptions-how-card__text">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="subscriptions-faq-wrap"
        aria-labelledby="subscriptions-faq-title"
      >
        <h2 id="subscriptions-faq-title" className="subscriptions-faq__heading">
          FAQ
        </h2>
        <div className="subscriptions-faq">
          {FAQ_ITEMS.map((item, index) => {
            const open = faqOpen === index;
            return (
              <div key={item.q} className="subscriptions-faq__item">
                <button
                  type="button"
                  className="subscriptions-faq__question"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={open}
                >
                  <span>{item.q}</span>
                  <span className="subscriptions-faq__icon" aria-hidden>
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open ? (
                  <div
                    className="subscriptions-faq__answer"
                    id={`faq-answer-${index}`}
                  >
                    {item.a}
                  </div>
                ) : null}
                {index < FAQ_ITEMS.length - 1 ? (
                  <div className="subscriptions-faq__divider" aria-hidden />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
