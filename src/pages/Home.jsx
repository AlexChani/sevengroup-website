import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useNavigationType, useLocation, useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();

  useEffect(() => {
    const statePosition = location.state?.restoreScrollY;
    const savedPosition = sessionStorage.getItem("productsScrollPosition");

    const shouldRestoreFromState =
      typeof statePosition === "number" && Number.isFinite(statePosition);

    const shouldRestoreFromHistory =
      navigationType === "POP" && savedPosition !== null;

    if (!shouldRestoreFromState && !shouldRestoreFromHistory) return;

    const position = shouldRestoreFromState
      ? statePosition
      : Number(savedPosition);

    if (!Number.isFinite(position)) return;

    // Browser Back returns to the language of the previous history entry.
    // Replace that entry with the language most recently selected on the product page.
    if (shouldRestoreFromHistory) {
      const returnLanguage = sessionStorage.getItem("productsReturnLanguage");

      if (
        (returnLanguage === "ka" || returnLanguage === "en") &&
        returnLanguage !== language
      ) {
        navigate(`/${returnLanguage}`, {
          replace: true,
          state: { restoreScrollY: position },
        });
        return;
      }
    }

    let cancelled = false;
    let firstFrame;
    let secondFrame;

    const restorePosition = () => {
      if (cancelled) return;

      let anchor = null;
      const savedAnchor = sessionStorage.getItem("productsScrollAnchor");

      if (savedAnchor) {
        try {
          anchor = JSON.parse(savedAnchor);
        } catch {
          anchor = null;
        }
      }

      const anchorCard = anchor?.slug
        ? Array.from(document.querySelectorAll("[data-product-slug]")).find(
            (element) => element.dataset.productSlug === anchor.slug
          )
        : null;

      let targetPosition = position;

      if (anchorCard && Number.isFinite(anchor.top)) {
        const currentTop = anchorCard.getBoundingClientRect().top;
        targetPosition = window.scrollY + currentTop - anchor.top;
      }

      // Prevent the site's global smooth-scroll setting from animating restoration.
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, targetPosition);
      root.style.scrollBehavior = previousBehavior;
    };

    const scheduleRestore = () => {
      if (cancelled) return;

      firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(restorePosition);
      });
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleRestore);
    } else {
      scheduleRestore();
    }

    return () => {
      cancelled = true;
      if (firstFrame) cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [
    navigationType,
    location.key,
    location.state?.restoreScrollY,
    language,
    navigate,
  ]);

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
