import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useNavigationType, useLocation } from "react-router-dom";
import useHomeNavigation from "../hooks/useHomeNavigation";
import products from "../data/products";
import ProductGrid from "../components//products/ProductGrid";
import ContactForm from "../components/contact/ContactForm";
import publicAsset from "../utils/publicAsset";
import ContactInfo from "../components/contact/ContactInfo";
import "./Home.css";

import SEO, { getAbsoluteUrl } from "../components/SEO";

function Home() {
  const { t } = useTranslation();
  const { language, goToSection } = useHomeNavigation();

  const pageTitle =
    language === "ka"
      ? "Seven Group | სახანძრო უსაფრთხოების აღჭურვილობა საქართველოში"
      : "Seven Group | Fire Safety Equipment Supplier in Georgia";

  const pageDescription = t("home.description");

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${getAbsoluteUrl("ka")}#organization`,
    name: "Seven Group",
    url: getAbsoluteUrl("ka"),
    logo: getAbsoluteUrl("images/SevenGroupIcon.jpg"),
    description: pageDescription,
  };

  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const statePosition = location.state?.restoreScrollY;
    const savedPosition = sessionStorage.getItem("productsScrollPosition");

    const shouldRestoreFromState =
      navigationType === "REPLACE" &&
      typeof statePosition === "number";

    const shouldRestoreFromHistory =
      navigationType === "POP" && savedPosition !== null;

    if (!shouldRestoreFromState && !shouldRestoreFromHistory) {
      return;
    }

    const position = shouldRestoreFromState
      ? statePosition
      : Number(savedPosition);

    if (!Number.isFinite(position)) return;

    sessionStorage.removeItem("productsScrollPosition");

    let secondFrame;

    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        const root = document.documentElement;
        const previousBehavior = root.style.scrollBehavior;

        root.style.scrollBehavior = "auto";
        window.scrollTo(0, position);
        root.style.scrollBehavior = previousBehavior;
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [navigationType, location.key, location.state?.restoreScrollY]);

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        path={language}
        alternateKa="ka"
        alternateEn="en"
        image="images/heroImage.jpg"
        imageAlt={t("home.heroImageAlt")}
        locale={language === "ka" ? "ka_GE" : "en_US"}
        structuredData={organizationSchema}
      />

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
          alt={t("home.heroImageAlt")}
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
          <h2 id="home-about-heading">{t("home.about-title")}</h2>
        </div>
        <p className="section-description">{t("home.about-description")}</p>
      </section>

      <section
        className="contact-section"
        id="contact"
        aria-labelledby="home-contact-heading"
      >
        <p className="contact-section-eyebrow">{t("home.contact-eyebrow")}</p>

        <h2 id="home-contact-heading">{t("home.contact-title")}</h2>

        <p className="contact-section-description">
          {t("home.contact-description")}
        </p>

        <div className="contact-section__content">
          <ContactInfo variant="section" />

          <div className="contact-section__form">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
