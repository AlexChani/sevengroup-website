import { useParams, useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import products from "../data/products";
import ContactForm from "../components/contact/ContactForm";
import SpecificationsTable from "../components/products/SpecificationsTable";
import publicAsset from "../utils/publicAsset";
import "./ProductDetails.css";

function ProductDetails() {
  const { slug, lang } = useParams();
  const { t } = useTranslation();
  const language = lang === "en" ? "en" : "ka";

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="container">
        <h1>Product not found</h1>
        <Link to={`/${language}#products`}>← {t("products.back")}</Link>
      </div>
    );
  }

  const navigate = useNavigate();

  function handleBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate(`/${language}#products`);
    }
  }

  const documents = Object.entries(product.documents ?? {});

  const gallery = product?.gallery?.length
    ? product.gallery
    : product?.image
    ? [product.image]
    : [];

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [slug]);

  const activeImage = gallery[activeImageIndex] ?? gallery[0];

  return (
    <>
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
                <p className="product-details__brand">{product.brand}</p>
                <p className="product-details__model">{product.model}</p>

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
        <div className="contact-form-gap"></div>
        <ContactForm product={product} />
      </section>
    </>
  );
}

export default ProductDetails;
