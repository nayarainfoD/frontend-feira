import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "../src/assets/pages/index.css"

import Home from './assets/pages/home/App.jsx';
import Cadastro from './assets/pages/home/cadastro.jsx';
import CriarConta from './assets/pages/home/Criarconta.jsx';
import Entrar from './assets/pages/home/entrar.jsx'; 

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/criar-conta" element={<CriarConta />} />
        <Route path="/entrar" element={<Entrar />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
