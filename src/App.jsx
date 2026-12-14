import { Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/layout/Layout';

import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<Navigate to="/ka" replace />}
            />

            <Route path="/:lang" element={<Layout />}>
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