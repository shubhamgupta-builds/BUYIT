
import { useEffect, useState } from 'react';
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    useLocation
} from 'react-router-dom';

import App from './App.jsx';
import Storefront from './Storefront.jsx';
import Preloader from './Preloader.jsx';

function WebsiteRoutes() {
    const location = useLocation();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);

        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <>
            {loading && <Preloader />}

            <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
                <Routes>
                    <Route path="/" element={<Storefront />} />
                    <Route path="/admin" element={<App />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </>
    );
}

export default function Website() {
    return (
        <BrowserRouter>
            <WebsiteRoutes />
        </BrowserRouter>
    );
}
