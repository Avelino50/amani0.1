// PROJECT READY FOR VERCEL

// FILE: package.json
{
  "name": "amani-store",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.16.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.2",
    "autoprefixer": "^10.4.15",
    "postcss": "^8.4.26"
  }
}

// FILE: vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()]
})

// FILE: tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [],
}

// FILE: index.html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Amani Store</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="src/index.jsx"></script>
</body>
</html>

// FILE: src/index.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './main.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// FILE: src/main.css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --primary-color: #10b981;
  --secondary-color: #f3f4f6;
  --accent-color: #f59e0b;
}

body { @apply bg-gray-50 text-gray-800; }

.btn { padding:8px 16px; border-radius:8px; border:1px solid #e5e7eb; background:var(--primary-color); color:white; font-weight:500; transition: all 0.3s ease; }
.btn:hover { background:white; color:var(--primary-color); border-color:var(--primary-color); transform: translateY(-2px); }
.card { background:white; border-radius:12px; box-shadow:0 6px 12px rgba(0,0,0,0.08); transition: all 0.3s ease; }
.card:hover { transform:translateY(-4px); box-shadow:0 10px 20px rgba(0,0,0,0.15); }
header { position:sticky; top:0; z-index:50; background:white; box-shadow:0 2px 8px rgba(0,0,0,0.05); }
nav a { transition: color 0.3s ease; }
nav a:hover { color:var(--primary-color); font-weight:600; }
input[type="text"] { border:1px solid #d1d5db; border-radius:8px; padding:6px 10px; transition: all 0.3s ease; }
input[type="text"]:focus { outline:none; border-color:var(--primary-color); box-shadow:0 0 5px rgba(16,185,129,0.4); }
footer { background:var(--secondary-color); text-align:center; padding:1.5rem 0; font-size:0.9rem; color:#4b5563; }
h1,h2,h3,h4 { color:#111827; margin-bottom:0.5rem; }
.fade-in { opacity:1 !important; transform:translateY(0) !important; }
.opacity-0 { opacity:0; transform:translateY(20px); }

// FILE: src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Produtos from './pages/Produtos.jsx';
import Carrinho from './pages/Carrinho.jsx';
import Sobre from './pages/Sobre.jsx';
import Contato from './pages/Contato.jsx';
import { CartProvider } from './context/CartContext.jsx';

export default function App(){
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/produtos" element={<Produtos/>} />
            <Route path="/carrinho" element={<Carrinho/>} />
            <Route path="/sobre" element={<Sobre/>} />
            <Route path="/contato" element={<Contato/>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

// (Os outros arquivos: components, pages, context, data/products.json continuam iguais ao que você já tem)