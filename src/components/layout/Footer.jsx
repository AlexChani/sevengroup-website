import { useTranslation } from 'react-i18next';
import useHomeNavigation from '../../hooks/useHomeNavigation';
import ContactInfo from "../contact/ContactInfo";

import './Footer.css';

function Footer() {
    const { t } = useTranslation();
    const { language, goToHome, goToSection } = useHomeNavigation();

    return (
        <footer>
            <div className="title">
                <div className="v-bar"></div>

                <a
                    href={`/${language}`}
                    className="footer-brand"
                    onClick={(e) => {
                        e.preventDefault();
                        goToHome();
                    }}
                >
                    sevengroup
                </a>
            </div>

            <p className="desc">{t('footer.description')}</p>

            <div className="footer-nav">
                <a href={`/${language}#products`} onClick={(e) => {
                    e.preventDefault();
                    goToSection('products');
                }}>
                    {t('footer.products')}
                </a>

                <a href={`/${language}#about`} onClick={(e) => {
                    e.preventDefault();
                    goToSection('about');
                }}>
                    {t('footer.about')}
                </a>

                <a href={`/${language}#contact`} onClick={(e) => {
                    e.preventDefault();
                    goToSection('contact');
                }}>
                    {t('footer.contact')}
                </a>
            </div>

            <div className="divider"></div>

            <div className='footer-bottom'>
                <p>© {new Date().getFullYear()} sevengroup.</p>
                <ContactInfo variant="footer" />
            </div>
        </footer>
    );
}

export default Footer;