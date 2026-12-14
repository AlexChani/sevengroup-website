import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import useHomeNavigation from '../../hooks/useHomeNavigation';
import publicAsset from "../../utils/publicAsset";

import './Navbar.css';

function Navbar() {
    const { t } = useTranslation();
    const { language, goToHome, goToSection } = useHomeNavigation();

    return (
        <header>
            <div className="header-row">
                <a
                    href={`/${language}`}
                    onClick={(e) => {
                        e.preventDefault();
                        goToHome();
                    }}
                >
                    <img src={publicAsset('/images/SevenGroupIconCrop.jpg')} alt="SevenGroup" />
                </a>

                <LanguageSwitcher />
            </div>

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
        </header>
    );
}

export default Navbar;