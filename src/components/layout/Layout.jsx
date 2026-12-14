import { useEffect, useRef } from 'react';
import { useParams, useLocation, Outlet } from 'react-router-dom';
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

    const pagePath = location.pathname
        .replace(/^\/(ka|en)(?=\/|$)/, '')
        .replace(/\/+$/, '') || '/';
    
    const previousPagePath = useRef(pagePath);
    
    useEffect(() => {
        if (previousPagePath.current === pagePath) return;
    
        previousPagePath.current = pagePath;
    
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
    }, [pagePath, location.hash]);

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