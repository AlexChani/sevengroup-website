import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import useHomeNavigation from '../../hooks/useHomeNavigation';
import ContactInfo from '../contact/ContactInfo';
import publicAsset from "../../utils/publicAsset";

import './Navbar.css';

function Navbar() {
    const { t } = useTranslation();
    const { language, goToHome, goToSection } = useHomeNavigation();

    return (
        <>
            <div className="header-contact-bar">
                <div className="header-contact-bar__inner">
                    <ContactInfo variant="header" />
                </div>
            </div>

            <header>
                <div className="header-container">
                    <a
                        className="header-logo"
                        href={`/${language}`}
                        onClick={(e) => {
                            e.preventDefault();
                            goToHome();
                        }}
                    >
                        <img
                            src={publicAsset('/images/SevenGroupIconCrop.jpg')}
                            alt="SevenGroup"
                        />
                    </a>

                    <nav>
                        <a href={`/${language}#products`} onClick={(e) => {
                            e.preventDefault();
                            goToSection('products');
                        }}>
                            {t('nav.products')}
                        </a>

                        <a href={`/${language}#about`} onClick={(e) => {
                            e.preventDefault();
                            goToSection('about');
                        }}>
                            {t('nav.about')}
                        </a>

                        <a href={`/${language}#contact`} onClick={(e) => {
                            e.preventDefault();
                            goToSection('contact');
                        }}>
                            {t('nav.contact')}
                        </a>
                    </nav>

                    <div className="header-language">
                        <LanguageSwitcher />
                    </div>
                </div>
            </header>
        </>
    );
}

export default Navbar;