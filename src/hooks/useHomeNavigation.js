import { useLocation, useNavigate, useParams } from 'react-router-dom';

function useHomeNavigation() {
    const { lang } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const language = lang === 'en' ? 'en' : 'ka';
    const homePath = `/${language}`;

    const isHomePage =
        location.pathname.replace(/\/+$/, '') === homePath;

    function goToHome() {
        if (isHomePage) {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth'
            });
        } else {
            navigate(homePath);
        }
    }

    function goToSection(sectionId) {
        if (isHomePage) {
            document.getElementById(sectionId)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        } else {
            navigate(`${homePath}#${sectionId}`);
        }
    }

    return { language, goToHome, goToSection };
}

export default useHomeNavigation;