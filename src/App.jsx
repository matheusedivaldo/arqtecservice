import React, { lazy, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import './index.css';

import Layout from './components/Layout/Layout';

// Cada página vira um arquivo JS separado: o visitante baixa só o que vai usar
// (ex.: quem chega pelo anúncio em /ar-condicionado não baixa o carrossel da home).
const loadHome = () => import('./pages/Home');
const loadSobre = () => import('./pages/Sobre');
const loadServicos = () => import('./pages/Servicos');
const loadGaleria = () => import('./pages/Galeria');
const loadContato = () => import('./pages/Contato');
const loadArCondicionado = () => import('./pages/ArCondicionado');

const Home = lazy(loadHome);
const Sobre = lazy(loadSobre);
const Servicos = lazy(loadServicos);
const Galeria = lazy(loadGaleria);
const Contato = lazy(loadContato);
const ArCondicionado = lazy(loadArCondicionado);

function App() {
  // Com o navegador ocioso, já deixa as outras páginas no cache: a navegação fica instantânea.
  useEffect(() => {
    const prefetch = () => {
      [loadHome, loadSobre, loadServicos, loadGaleria, loadContato, loadArCondicionado].forEach((load) => load());
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(prefetch, 2500);
    return () => clearTimeout(id);
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/ar-condicionado" element={<ArCondicionado />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
