import { useEffect, useRef } from 'react';
import { useParams, useLocation, Outlet, useNavigationType } from 'react-router-dom';
import i18n from '../../i18n';

import Navbar from './Navbar';
import Footer from './Footer';

function Layout() {
    const { lang } = useParams();

    useEffect(() => {
        if (lang === 'ka' || lang === 'en') {
            i18n.changeLanguage(lang);
            document.documentElement.lang = lang;
        }
    }, [lang]);

    const location = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
    }, []);

    const pagePath = location.pathname
        .replace(/^\/(ka|en)(?=\/|$)/, '')
        .replace(/\/+$/, '') || '/';
    
    const previousPagePath = useRef(pagePath);
    
    useEffect(() => {
        if (previousPagePath.current === pagePath) return;
    
        previousPagePath.current = pagePath;

        // Home restores its product-card position after a POP. Other POP
        // destinations, such as going forward to a product page, start at the top.
        const homeHasSavedPosition =
            pagePath === '/' &&
            navigationType === 'POP' &&
            sessionStorage.getItem('productsScrollPosition') !== null;

        if (
            homeHasSavedPosition ||
            typeof location.state?.restoreScrollY === 'number'
        ) {
            return;
        }
    
        const frame = requestAnimationFrame(() => {
            if (location.hash) {
                const element = document.getElementById(
                    location.hash.slice(1)
                );
            
                element?.scrollIntoView({
                    behavior: 'instant',
                    block: 'start'
                });
            } else {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'instant'
                });
            }
        });
    
        return () => cancelAnimationFrame(frame);
    }, [pagePath, location.hash, navigationType, location.state?.restoreScrollY]);

    return (
        <div className="site-layout">
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default Layout;