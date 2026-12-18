import { Link, useParams, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import publicAsset from "../../utils/publicAsset";

function ProductCard({ product }) {
  const { lang } = useParams();
  const { t } = useTranslation();

  const location = useLocation();

  const language = lang === "en" ? "en" : "ka";

  const productName =
    product.name?.[language] ?? product.name?.ka ?? product.name?.en ?? "";

  const brand = typeof product.brand === "string" ? product.brand.trim() : "";

  const model = typeof product.model === "string" ? product.model.trim() : "";

  const formattedPrice =
    typeof product.price === "number"
      ? new Intl.NumberFormat(language === "ka" ? "ka-GE" : "en-US", {
          style: "currency",
          currency: "GEL",
          maximumFractionDigits: 0,
        }).format(product.price)
      : t("products.priceOnRequest");

  return (
    <Link
      to={`/${language}/products/${product.slug}`}
      className="product-card"
      data-product-slug={product.slug}
      state={{
        returnTo: `${location.pathname}${location.search}${location.hash}`,
      }}
      onClick={(event) => {
        // Do not overwrite the current tab's return position for modified clicks.
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        const cardTop = event.currentTarget.getBoundingClientRect().top;

        sessionStorage.setItem(
          "productsScrollPosition",
          String(window.scrollY)
        );
        sessionStorage.setItem(
          "productsScrollAnchor",
          JSON.stringify({ slug: product.slug, top: cardTop })
        );
        sessionStorage.setItem("productsReturnLanguage", language);
      }}
    >
      <div className="product-card__image-wrapper">
        {product.image ? (
          <img
            src={publicAsset(product.image)}
            alt={productName}
            className="product-card__image"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="product-card__placeholder">
            {model || productName}
          </div>
        )}
      </div>

      <div className="product-card__content">
        {brand && (
          <p className="product-card__brand">
            <span>{t("products.brand")}:</span> {brand}
          </p>
        )}

        <h3 className="product-card__name">{productName}</h3>

        {model && (
          <p className="product-card__model">
            <span>{t("products.model")}:</span> {model}
          </p>
        )}

        <div className="product-card__price">
          <span>{t("products.price")}</span>
          <strong>{formattedPrice}</strong>
        </div>

        <span className="product-card__details">
          {t("products.viewDetails")}
          <img
            src={publicAsset("/images/arrow.svg")}
            alt=""
            className="product-card__arrow"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

export default ProductCard;
