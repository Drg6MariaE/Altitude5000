import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { productAssets } from "../data/assets";
import "../styles/HomePage.css";

const featuredCards = [
  {
    title: "Livrare rapidă",
    description: "Transport gratuit pentru comenzi peste 150 lei.",
  },
  {
    title: "Prajita saptamanal",
    description: "Boabe prăjite în loturi mici pentru prospețime maximă.",
  },
  {
    title: "Origini selectate",
    description: "Cafea provenită din ferme mici, certificate.",
  },
  {
    title: "Profil aromatic clar",
    description: "Fără amărăciune, doar arome curate și echilibrate.",
  },
  {
    title: "Abonamente flexibile",
    description: "Alegi frecvența de livrare și poți modifica oricând.",
  },
  {
    title: "Macinare la alegere",
    description: "Primești cafeaua boabe sau măcinată exact pentru metoda ta.",
  },
  {
    title: "Calitate constantă",
    description:
      "Controlăm fiecare lot pentru gust echilibrat, de fiecare dată.",
  },
  {
    title: "Suport dedicat",
    description: "Te ajutăm rapid să alegi cafeaua potrivită profilului tău.",
  },
];

export const HomePage = () => {
  return (
    <Container>
      <section className="hero-layout home-hero">
        <article className="home-hero-panel">
          <h1 className="home-hero-title home-hero-title-mobile">
            Cafea artizanală din <br></br> surse atent selecționate.
          </h1>
          <div className="home-hero-media">
            <img
              src={productAssets.productMain}
              alt="Pachet de cafea Altitude5000"
              className="home-hero-image"
            />
            <div className="home-hero-cta home-hero-cta-desktop">
              <Link to="/shop">
                <Button>Buy now</Button>
              </Link>
            </div>
          </div>
          <div className="home-hero-copy-wrap">
            <h1 className="home-hero-title home-hero-title-desktop">
              Cafea artizanală din <br></br> surse atent selecționate.
            </h1>
            <h4 className="home-hero-subtitle">
              Lucrăm direct cu ferme certificate <br></br>și prăjim săptămânal.
            </h4>
            <ul className="home-hero-list text-muted">
              <li>Origini: Etiopia, Columbia, Brazilia, Guatemala.</li>
              <li>Note: ciocolată, nuci, citrice, caramel.</li>
              <li>Măcinare: boabe, espresso, moka, filtru.</li>
              <li>Gramaje: 250 g, 500 g, 1 kg.</li>
            </ul>
            <div className="home-hero-cta home-hero-cta-mobile">
              <Link to="/shop">
                <Button>Buy now</Button>
              </Link>
            </div>
          </div>
        </article>
      </section>

      <section className="home-next-panel home-featured">
        <div className="home-featured-content">
          <h1 className="home-featured-title">Beneficii recomandate</h1>
          <h1 className="home-featured-subtitle">
            Cafea peoaspata, fara griji.
          </h1>
          <h4 className="home-featured-description">
            Primești cafeaua preferată la intervalul ales. Fără comenzi
            repetate. Fără griji.
          </h4>
          <div className="home-featured-cta">
            <Link to="/subscriptions">
              <Button>Vezi abonamentele</Button>
            </Link>
          </div>
        </div>
        <div className="home-featured-cards" aria-label="Beneficii carousel">
          <div className="home-featured-cards-track">
            {[...featuredCards, ...featuredCards, ...featuredCards].map(
              (card, index) => (
                <div
                  key={`featured-card-${index}`}
                  className="home-featured-card"
                  aria-hidden={index >= featuredCards.length}
                >
                  <h3 className="home-featured-card-title">{card.title}</h3>
                  <p className="home-featured-card-description">
                    {card.description}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="home-most-wanted">
          <h2 className="home-most-wanted-title">Cele mai căutate produse.</h2>
          <p className="home-most-wanted-subtitle">
            Alegi rapid cafeaua pe care o comandă clienții cel mai des. Prăjim
            săptămânal. Livrăm în 24 48h.
          </p>
          <div className="home-most-wanted-cta">
            <Link to="/shop">
              <Button>Buy now</Button>
            </Link>
          </div>
          <div className="home-most-wanted-images">
            <img
              src={productAssets.espressoBlend1kg}
              alt="Espresso blend 1kg"
              className="home-most-wanted-img home-most-wanted-espresso-1kg"
            />
            <img
              src={productAssets.espressoBlend250g}
              alt="Espresso blend 250g"
              className="home-most-wanted-img home-most-wanted-espresso-250g"
            />
            <img
              src={productAssets.samplePack3x50}
              alt="Sample pack 3x50g"
              className="home-most-wanted-img home-most-wanted-sample"
            />
            <img
              src={productAssets.colombia250g}
              alt="Single origin Colombia 250g"
              className="home-most-wanted-img home-most-wanted-colombia-250g"
            />
            <img
              src={productAssets.brazilia1kg}
              alt="Brazilia 1kg"
              className="home-most-wanted-img home-most-wanted-brazilia-1kg"
            />
          </div>
        </div>
      </section>
      <section className="home-aboutus-teaser">
        <div className="home-aboutus-teaser-content">
          <h2 className="home-aboutus-teaser-title">Povestea noastra</h2>
          <p className="home-aboutus-teaser-description">
            Altitude 5000 s-a născut din respect pentru cafeaua crescută la
            altitudine. Alegem boabe provenite din zone înalte, unde clima și
            solul dau naștere unor arome curate și echilibrate. Prăjim în loturi
            mici, cu grijă pentru fiecare detaliu.
          </p>
          <Link to="/about">
            <Button>about us</Button>
          </Link>
        </div>
        <div className="home-aboutus-teaser-media">
          <div className="home-aboutus-teaser-image">
            <img src={productAssets.aboutusTeaser} alt="About us teaser" />
          </div>
          <div className="home-aboutus-teaser-image-top">
            <img src={productAssets.aboutusTeaserTop} alt="Coffee farm" />
          </div>
          <div className="home-aboutus-teaser-image-bottom">
            <img
              src={productAssets.aboutusTeaserBottom}
              alt="Coffee roasting"
            />
          </div>
        </div>
        <div className="home-aboutus-mobile-carousel">
          <div className="home-aboutus-mobile-track">
            <div className="home-aboutus-mobile-slide home-aboutus-mobile-slide-main">
              <img src={productAssets.aboutusTeaser} alt="About us teaser" />
            </div>
            <div className="home-aboutus-mobile-slide home-aboutus-mobile-slide-top">
              <img src={productAssets.aboutusTeaserTop} alt="Coffee farm" />
            </div>
            <div className="home-aboutus-mobile-slide home-aboutus-mobile-slide-bottom">
              <img
                src={productAssets.aboutusTeaserBottom}
                alt="Coffee roasting"
              />
            </div>

            <div
              className="home-aboutus-mobile-slide home-aboutus-mobile-slide-main"
              aria-hidden="true"
            >
              <img src={productAssets.aboutusTeaser} alt="" />
            </div>
            <div
              className="home-aboutus-mobile-slide home-aboutus-mobile-slide-top"
              aria-hidden="true"
            >
              <img src={productAssets.aboutusTeaserTop} alt="" />
            </div>
            <div
              className="home-aboutus-mobile-slide home-aboutus-mobile-slide-bottom"
              aria-hidden="true"
            >
              <img src={productAssets.aboutusTeaserBottom} alt="" />
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};
