import React, { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Navbar from '../HeroHeader/Navbar';
import FloatingWhatsApp from '../FloatingWhatsApp/FloatingWhatsApp';
import Footer from '../Footer/Footer';

const Layout = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    // /ar-condicionado tem seu próprio botão fixo de WhatsApp (mensagem do anúncio + eventos).
    const hasOwnWhatsApp = pathname === '/ar-condicionado';

    return (
        <div className="App">
            <Navbar />

            <main>
                {/* Enquanto a página carrega, reserva a altura da tela para o rodapé não "pular" */}
                <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
                    <Outlet />
                </Suspense>
            </main>

            {!hasOwnWhatsApp && <FloatingWhatsApp />}
            <Footer />
        </div>
    );
};

export default Layout;
