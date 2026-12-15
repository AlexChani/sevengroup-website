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
            return;
        }
    
        const hasReturnLocation =
            typeof location.state?.returnTo === "string";
    
        const savedPosition = hasReturnLocation
            ? sessionStorage.getItem("productsScrollPosition")
            : null;
    
        const restoreScrollY =
            sectionId === "products" && savedPosition !== null
                ? Number(savedPosition)
                : undefined;
    
        const canRestore =
            typeof restoreScrollY === "number" &&
            Number.isFinite(restoreScrollY);
    
        const destination = canRestore
            ? homePath
            : `${homePath}#${sectionId}`;
    
        navigate(destination, {
            replace: canRestore,
            state: canRestore ? { restoreScrollY } : undefined
        });
    }

    return { language, goToHome, goToSection };
}

export default useHomeNavigation;