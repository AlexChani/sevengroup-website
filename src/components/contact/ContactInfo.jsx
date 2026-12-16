import { useTranslation } from "react-i18next";
import publicAsset from "../../utils/publicAsset";
import contactDetails from "../../data/contact";
import "./ContactInfo.css";

function ContactInfo({ variant = "section" }) {
    const { t } = useTranslation();

    return (
        <div className={`contact-info contact-info--${variant}`}>
            <a
                href={`tel:${contactDetails.phoneLink}`}
                className="contact-info__link"
                aria-label={`${t("contactInfo.phone")}: ${contactDetails.phoneDisplay}`}
            >
                <img
                    src={publicAsset("/images/phone.svg")}
                    alt=""
                    aria-hidden="true"
                />

                <span className="contact-info__copy">
                    <span className="contact-info__label">
                        {t("contactInfo.phone")}
                    </span>
                    <strong className="contact-info__value">
                        {contactDetails.phoneDisplay}
                    </strong>
                </span>
            </a>

            <a
                href={`mailto:${contactDetails.email}`}
                className="contact-info__link"
                aria-label={`${t("contactInfo.email")}: ${contactDetails.email}`}
            >
                <img
                    src={publicAsset("/images/mail.svg")}
                    alt=""
                    aria-hidden="true"
                />

                <span className="contact-info__copy">
                    <span className="contact-info__label">
                        {t("contactInfo.email")}
                    </span>
                    <strong className="contact-info__value">
                        {contactDetails.email}
                    </strong>
                </span>
            </a>
        </div>
    );
}

export default ContactInfo;