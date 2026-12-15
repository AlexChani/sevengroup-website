import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useNavigationType } from "react-router-dom";
import useHomeNavigation from "../hooks/useHomeNavigation";
import products from "../data/products";
import ProductGrid from "../components//products/ProductGrid";
import ContactForm from "../components/contact/ContactForm";
import publicAsset from "../utils/publicAsset";
import "./Home.css";

function Home() {
  const { t } = useTranslation();
  const { language, goToSection } = useHomeNavigation();

  const navigationType = useNavigationType();

  useEffect(() => {
    const savedPosition = sessionStorage.getItem("productsScrollPosition");

    if (savedPosition === null) return;

    sessionStorage.removeItem("productsScrollPosition");

    if (navigationType !== "POP") return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const root = document.documentElement;
        const previousBehavior = root.style.scrollBehavior;

        root.style.scrollBehavior = "auto";
        window.scrollTo(0, Number(savedPosition));
        root.style.scrollBehavior = previousBehavior;
      });
    });
  }, [navigationType]);

  return (
    <>
      <section className="hero" id="home" aria-labelledby="hero-heading">
        <div className="hero-texts">
          <div className="eyebrow">
            <div className="line"></div>
            <p>{t("home.eyebrow")}</p>
          </div>
          <h1 id="hero-heading">{t("home.title")}</h1>
          <p className="hero-description">{t("home.description")}</p>
          <div className="hero-buttons">
            <a
              className="hero-explore"
              href={`/${language}#products`}
              onClick={(e) => {
                e.preventDefault();
                goToSection("products");
              }}
            >
              {t("home.explore")}
              <img src={publicAsset("/images/arrow.svg")} alt="" />
            </a>
            <a
              className="hero-contact"
              href={`/${language}#contact`}
              onClick={(e) => {
                e.preventDefault();
                goToSection("contact");
              }}
            >
              {t("home.contact")}
            </a>
          </div>
        </div>

        <img
          src={publicAsset("/images/heroImage.jpg")}
          alt="hero-image"
          className="hero-image"
        />
      </section>

      <section
        className="products-section"
        id="products"
        aria-labelledby="home-products-heading"
      >
        <p className="section-eyebrow">{t("home.catalogue")}</p>
        <h2 id="home-products-heading">{t("home.products")}</h2>
        <p className="section-description">{t("home.products-description")}</p>
        <div className="products-container">
          <ProductGrid products={products} />
        </div>
      </section>

      <section
        className="about-section"
        id="about"
        aria-labelledby="home-about-heading"
      >
        <div>
          <p className="section-eyebrow">{t("home.about")}</p>
          <h3 id="home-about-heading">{t("home.about-title")}</h3>
        </div>
        <p className="section-description">{t("home.about-description")}</p>
      </section>

      <section
        className="contact-section"
        id="contact"
        aria-labelledby="home-contact-heading"
      >
        <p className="contact-section-eyebrow">{t("home.contact-eyebrow")}</p>
        <h4 id="home-contact-heading">{t("home.contact-title")}</h4>
        <p className="contact-section-description">
          {t("home.contact-description")}
        </p>
        <div className="contact-form-gap"></div>
        <ContactForm />
      </section>
    </>
  );
}

export default Home;
