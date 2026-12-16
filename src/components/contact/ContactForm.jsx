import { useId, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm, ValidationError } from "@formspree/react";
import publicAsset from "../../utils/publicAsset";
import products from "../../data/products";
import "./ContactForm.css";

const FORM_ID = "mwlbblgr";
const OTHER_PRODUCT = "__other__";

function getProductName(product, language) {
  return product.name?.[language] ?? product.name?.en ?? product.name?.ka ?? "";
}

function ContactForm({ product }) {
  const { lang } = useParams();
  const { t } = useTranslation();

  const language = lang === "en" ? "en" : "ka";
  const idPrefix = useId();
  const nextRowId = useRef(2);

  const [state, handleSubmit, reset] = useForm(FORM_ID);

  const [requestedProducts, setRequestedProducts] = useState(() =>
    product
      ? [
          {
            id: 1,
            slug: product.slug,
            quantity: 1,
            otherDescription: "",
          },
        ]
      : []
  );

  function addProduct() {
    setRequestedProducts((previous) => [
      ...previous,
      {
        id: nextRowId.current++,
        slug: "",
        quantity: 1,
        otherDescription: "",
      },
    ]);
  }

  function removeProduct(id) {
    setRequestedProducts((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  function updateProduct(id, field, value) {
    setRequestedProducts((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  // Create a readable product list for the email.
  const productSummary =
    requestedProducts.length > 0
      ? requestedProducts
          .map((item, index) => {
            const selectedProduct = products.find((p) => p.slug === item.slug);

            if (item.slug === OTHER_PRODUCT) {
              return (
                `${index + 1}. ${t("contact.otherProduct")}: ` +
                `${item.otherDescription} | ` +
                `${t("contact.quantity")}: ${item.quantity}`
              );
            }

            if (!selectedProduct) {
              return `${index + 1}. ${t("contact.selectProduct")}`;
            }

            return (
              `${index + 1}. ${getProductName(selectedProduct, language)} ` +
              `(${selectedProduct.model}) | ` +
              `${t("contact.quantity")}: ${item.quantity} | ` +
              `Slug: ${selectedProduct.slug}`
            );
          })
          .join("\n")
      : t("contact.noSpecificProducts");

  if (state.succeeded) {
    return (
      <section
        className="contact-form-section"
        id="contact"
        aria-labelledby={`${idPrefix}-heading`}
      >
        <div className="container">
          <div className="contact-form-section__success">
            <h2 id={`${idPrefix}-heading`}>{t("contact.successTitle")}</h2>

            <p>{t("contact.successDescription")}</p>

            <button
              type="button"
              className="contact-form__submit"
              onClick={reset}
            >
              {t("contact.sendAnother")}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="contact-form-section"
      id="contact"
      aria-labelledby={`${idPrefix}-heading`}
    >
      <div className="container">
        <div className="contact-form-section__content">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__heading">
              <h2 id={`${idPrefix}-heading`}>{t("contact.title")}</h2>
            </div>
            {/* Contact information */}
            <div className="contact-form__fields">
              <div className="contact-form__field">
                <label htmlFor={`${idPrefix}-name`}>
                  {t("contact.name")} *
                </label>

                <input
                  id={`${idPrefix}-name`}
                  type="text"
                  name="name"
                  placeholder={t("contact.namePlaceholder")}
                  autoComplete="name"
                  maxLength={100}
                  required
                />

                <ValidationError
                  field="name"
                  errors={state.errors}
                  prefix={t("contact.name")}
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor={`${idPrefix}-email`}>
                  {t("contact.email")} *
                </label>

                <input
                  id={`${idPrefix}-email`}
                  type="email"
                  name="email"
                  placeholder={t("contact.emailPlaceholder")}
                  autoComplete="email"
                  maxLength={254}
                  required
                />

                <ValidationError
                  field="email"
                  errors={state.errors}
                  prefix={t("contact.email")}
                  className="contact-form__error"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor={`${idPrefix}-phone`}>
                  {t("contact.phone")}
                </label>

                <input
                  id={`${idPrefix}-phone`}
                  type="tel"
                  name="phone"
                  placeholder={t("contact.phonePlaceholder")}
                  autoComplete="tel"
                  maxLength={40}
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor={`${idPrefix}-company`}>
                  {t("contact.company")}
                </label>

                <input
                  id={`${idPrefix}-company`}
                  type="text"
                  name="company"
                  placeholder={t("contact.companyPlaceholder")}
                  autoComplete="organization"
                  maxLength={120}
                />
              </div>
            </div>

            {/* Product selection */}
            <div className="contact-form__products">
              <div className="contact-form__products-heading">
                <div>
                  <h3>{t("contact.productsTitle")}</h3>
                  <p>{t("contact.productsDescription")}</p>
                </div>
              </div>

              {requestedProducts.map((item, index) => (
                <div className="contact-form__product" key={item.id}>
                  <div className="contact-form__product-heading">
                    <h4>
                      {t("contact.product")} {index + 1}
                    </h4>

                    <button
                      type="button"
                      className="contact-form__remove"
                      onClick={() => removeProduct(item.id)}
                    >
                      {t("contact.removeProduct")}
                    </button>
                  </div>

                  <div className="contact-form__product-fields">
                    <div className="contact-form__field">
                      <label htmlFor={`${idPrefix}-product-${item.id}`}>
                        {t("contact.product")}
                      </label>

                      <select
                        id={`${idPrefix}-product-${item.id}`}
                        value={item.slug}
                        onChange={(e) => {
                          updateProduct(item.id, "slug", e.target.value);
                        }}
                        required
                      >
                        <option value="">{t("contact.selectProduct")}</option>

                        {products.map((p) => (
                          <option key={p.id} value={p.slug}>
                            {getProductName(p, language)} ({p.model})
                          </option>
                        ))}

                        <option value={OTHER_PRODUCT}>
                          {t("contact.otherProduct")}
                        </option>
                      </select>
                    </div>

                    <div className="contact-form__field">
                      <label htmlFor={`${idPrefix}-quantity-${item.id}`}>
                        {t("contact.quantity")}
                      </label>

                      <input
                        id={`${idPrefix}-quantity-${item.id}`}
                        type="number"
                        min="1"
                        max="9999"
                        step="1"
                        value={item.quantity}
                        onChange={(e) => {
                          updateProduct(item.id, "quantity", e.target.value);
                        }}
                        required
                      />
                    </div>

                    {item.slug === OTHER_PRODUCT && (
                      <div className="contact-form__field contact-form__field--full">
                        <label htmlFor={`${idPrefix}-other-${item.id}`}>
                          {t("contact.otherProductDescription")}
                        </label>

                        <input
                          id={`${idPrefix}-other-${item.id}`}
                          type="text"
                          value={item.otherDescription}
                          onChange={(e) => {
                            updateProduct(
                              item.id,
                              "otherDescription",
                              e.target.value
                            );
                          }}
                          placeholder={t("contact.otherProductPlaceholder")}
                          maxLength={160}
                          required
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="contact-form__add"
                onClick={addProduct}
              >
                + {t("contact.addProduct")}
              </button>

              {/* Product list sent to Formspree */}
              <input
                type="hidden"
                name="requested_products"
                value={productSummary}
              />
            </div>

            {/* Additional message */}
            <div className="contact-form__field contact-form__message">
              <label htmlFor={`${idPrefix}-message`}>
                {t("contact.message")} *
              </label>

              <textarea
                id={`${idPrefix}-message`}
                name="message"
                placeholder={t("contact.messagePlaceholder")}
                rows="5"
                maxLength={3000}
                required
              />

              <ValidationError
                field="message"
                errors={state.errors}
                prefix={t("contact.message")}
                className="contact-form__error"
              />
            </div>

            {/* Formspree email subject */}
            <input
              type="hidden"
              name="_subject"
              value={t("contact.emailSubject")}
            />

            {/* Honeypot spam protection */}
            <div className="contact-form__honeypot">
              <label htmlFor={`${idPrefix}-gotcha`}>
                Leave this field empty
              </label>

              <input
                id={`${idPrefix}-gotcha`}
                type="text"
                name="_gotcha"
                tabIndex="-1"
                autoComplete="off"
              />
            </div>

            <ValidationError errors={state.errors} />

            <button
              type="submit"
              className="contact-form__submit"
              disabled={state.submitting}
            >
              <span>
                {state.submitting
                  ? t("contact.submitting")
                  : t("contact.submit")}
              </span>

              <img
                src={publicAsset("/images/send.svg")}
                alt=""
                aria-hidden="true"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
