import { Routes, Route, Navigate, useParams } from 'react-router-dom';

import Layout from './components/layout/Layout';

import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';

function LanguageLayout() {
    const { lang } = useParams();

    if (lang !== 'ka' && lang !== 'en') {
        return <Navigate to="/ka" replace />;
    }

    return <Layout />;
}

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<Navigate to="/ka" replace />}
            />

            <Route path="/:lang" element={<LanguageLayout />}>
                <Route index element={<Home />} />

                <Route
                    path="products/:slug"
                    element={<ProductDetails />}
                />
            </Route>

            <Route
                path="*"
                element={<Navigate to="/ka" replace />}
            />
        </Routes>
    );
}

export default App;