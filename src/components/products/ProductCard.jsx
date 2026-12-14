import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import publicAsset from "../../utils/publicAsset";

function ProductCard({ product }) {
  const { lang } = useParams();
  const { t } = useTranslation();

  const language = lang === "en" ? "en" : "ka";

  const productName =
    product.name?.[language] ?? product.name?.ka ?? product.name?.en ?? "";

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
      onClick={() => {
        sessionStorage.setItem("productsScrollPosition", window.scrollY);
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
          <div className="product-card__placeholder">{product.model}</div>
        )}
      </div>

      <div className="product-card__content">
        <p className="product-card__brand">
          <span>{t("products.brand")}:</span> {product.brand}
        </p>

        <h3 className="product-card__name">{productName}</h3>

        <p className="product-card__model">
          <span>{t("products.model")}:</span> {product.model}
        </p>

        <div className="product-card__price">
          <span>{t("products.price")}</span>
          <strong>{formattedPrice}</strong>
        </div>

        <span className="product-card__details">
          {t("products.viewDetails")}
          <img
            src={publicAsset('/images/arrow.svg')}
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
