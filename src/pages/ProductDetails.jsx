import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import products from "../data/products";
import ContactForm from "../components/contact/ContactForm";
import SpecificationsTable from "../components/products/SpecificationsTable";
import publicAsset from "../utils/publicAsset";
import ContactInfo from "../components/contact/ContactInfo";
import "./ProductDetails.css";

import SEO from "../components/SEO";

function ProductDetails() {
  const { slug, lang } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const language = lang === "en" ? "en" : "ka";

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const product = products.find((item) => item.slug === slug);

  const documents = Object.entries(product?.documents ?? {});

  const gallery = product?.gallery?.length
    ? product.gallery
    : product?.image
    ? [product.image]
    : [];

  useEffect(() => {
    setActiveImageIndex(0);

    // A directly opened product has no catalogue entry to restore to.
    if (typeof location.state?.returnTo !== "string") {
      sessionStorage.removeItem("productsScrollPosition");
      sessionStorage.removeItem("productsScrollAnchor");
      sessionStorage.removeItem("productsReturnLanguage");
    }
  }, [slug, location.state?.returnTo]);

  if (!product) {
    return (
      <>
        <SEO
          title={`${t("products.notFound")} | Seven Group`}
          description={t("products.notFoundDescription")}
          path={`${language}/products/${slug}`}
          noIndex
        />

        <div className="container">
          <h1 className="product-not-found">{t("products.notFound")}</h1>
          <Link to={`/${language}#products`}>← {t("products.back")}</Link>
        </div>
      </>
    );
  }

  const activeImage = gallery[activeImageIndex] ?? gallery[0];

  const brand = typeof product.brand === "string" ? product.brand.trim() : "";

  const model = typeof product.model === "string" ? product.model.trim() : "";

  const productIdentifier = model ? ` (${model})` : "";

  const productPageTitle = `${product.name[language]}${productIdentifier} | Seven Group`;

  const productPageDescription = `${product.name[language]}${productIdentifier}. ${product.description[language]}`;

  function handleBack() {
    const hasReturnLocation = typeof location.state?.returnTo === "string";

    if (hasReturnLocation) {
      // The clicked product saved the scroll position. Keep the latest language
      // selected on this page, then return to the actual previous history entry.
      sessionStorage.setItem("productsReturnLanguage", language);
      navigate(-1);
      return;
    }

    // A directly opened product has no catalogue history entry to restore.
    sessionStorage.removeItem("productsScrollPosition");
    sessionStorage.removeItem("productsScrollAnchor");
    sessionStorage.removeItem("productsReturnLanguage");
    navigate(`/${language}#products`, { replace: true });
  }

  return (
    <>
      <SEO
        title={productPageTitle}
        description={productPageDescription}
        path={`${language}/products/${product.slug}`}
        alternateKa={`ka/products/${product.slug}`}
        alternateEn={`en/products/${product.slug}`}
        image={product.image || "images/heroImage.jpg"}
        imageAlt={product.name[language]}
        locale={language === "ka" ? "ka_GE" : "en_US"}
      />

      <section className="product-details">
        <div className="product-details__container">
          <button
            className="product-details__back"
            onClick={handleBack}
            type="button"
          >
            <img src={publicAsset("/images/back-arrow.svg")} alt="" />
            {t("products.back")}
          </button>

          <div className="product-details__content">
            {gallery.length > 0 && (
              <div className="product-gallery">
                <div className="product-details__image-wrapper">
                  <img
                    src={publicAsset(activeImage)}
                    alt={product.name[language]}
                    className="product-details__image"
                  />
                </div>

                {gallery.length > 1 && (
                  <div className="product-gallery__thumbnails">
                    {gallery.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        className={`product-gallery__thumbnail ${
                          activeImageIndex === index ? "active" : ""
                        }`}
                        onClick={() => setActiveImageIndex(index)}
                        aria-label={`View image ${index + 1}`}
                        aria-pressed={activeImageIndex === index}
                      >
                        <img src={publicAsset(image)} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="product-details__right-column">
              <div className="product-details__info">
                <h1>{product.name[language]}</h1>

                {brand && <p className="product-details__brand">{brand}</p>}

                {model && <p className="product-details__model">{model}</p>}

                <h2 className="product-details__price">
                  {typeof product.price === "number"
                    ? new Intl.NumberFormat(
                        language === "ka" ? "ka-GE" : "en-US",
                        {
                          style: "currency",
                          currency: "GEL",
                          maximumFractionDigits: 0,
                        }
                      ).format(product.price)
                    : t("products.priceOnRequest")}
                </h2>

                <p className="section-description">
                  {product.description[language]}
                </p>

                <div className="product-details__actions">
                  <a href="#contact" className="product-details__quote">
                    {t("products.requestQuote")}
                    <img src={publicAsset("/images/arrow.svg")} alt="" />
                  </a>

                  <a
                    href="#specifications"
                    className="product-details__technical"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById("specifications")
                        ?.scrollIntoView({
                          behavior: "smooth",
                        });
                    }}
                  >
                    {t("products.technicalInformation")}
                  </a>
                </div>

                {documents.length > 0 && (
                  <section className="product-downloads">
                    <h2>{t("products.datasheets")}</h2>

                    {documents.map(([documentLanguage, filePath]) => (
                      <a
                        key={documentLanguage}
                        href={publicAsset(filePath)}
                        download
                        className="product-downloads__link"
                      >
                        <img src={publicAsset("/images/download.svg")} alt="" />
                        <span>{t("products.downloadDatasheet")}</span>
                        <span>
                          ({documentLanguage === "ka" ? "ქართული" : "English"})
                        </span>
                      </a>
                    ))}
                  </section>
                )}
              </div>

              <section className="product-specifications" id="specifications">
                <h2>{t("products.specifications")}</h2>
                <SpecificationsTable
                  specifications={product.specifications}
                  language={language}
                />
              </section>
            </div>
          </div>
        </div>
      </section>

      <section
        className="contact-section"
        id="contact"
        aria-labelledby="products-contact-heading"
      >
        <p className="contact-section-eyebrow">
          {t("products.contact-eyebrow")}
        </p>

        <h4 id="products-contact-heading">{t("products.contact-title")}</h4>

        <p className="contact-section-description">
          {t("products.contact-description")}
        </p>

        <div className="contact-section__content">
          <ContactInfo variant="section" />

          <div className="contact-section__form">
            <ContactForm product={product} />
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetails;
