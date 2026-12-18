import {
    useNavigate,
    useLocation,
    useParams
} from 'react-router-dom';

import './LanguageSwitcher.css';

function LanguageSwitcher() {
    const { lang } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    function switchLanguage() {
        const nextLanguage = lang === 'ka' ? 'en' : 'ka';

        const hasSavedProductReturn =
            sessionStorage.getItem('productsScrollAnchor') !== null;

        if (
            hasSavedProductReturn ||
            (/^\/(ka|en)\/products\//.test(location.pathname) &&
                typeof location.state?.returnTo === 'string')
        ) {
            sessionStorage.setItem('productsReturnLanguage', nextLanguage);
        }

        const currentPage = location.pathname.replace(
            /^\/(ka|en)(?=\/|$)/,
            ''
        );

        const nextState =
            typeof location.state?.returnTo === 'string'
                ? location.state
                : undefined;

        navigate(
            `/${nextLanguage}${currentPage}${location.search}${location.hash}`,
            {
                replace: true,
                state: nextState
            }
        );
    }

    return (
        <button
            className="language-switcher"
            onClick={switchLanguage}
            type="button"
            aria-label={`Switch to ${lang === 'ka' ? 'English' : 'Georgian'}`}
        >
            <span className={lang === 'ka' ? 'active' : ''}>
                KA
            </span>

            <span className={lang === 'en' ? 'active' : ''}>
                EN
            </span>
        </button>
    );
}

export default LanguageSwitcher;