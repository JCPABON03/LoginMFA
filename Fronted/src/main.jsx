// /frontend/src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import "./styles/ui.css";
import "./styles/index.css"

const rootElement = document.getElementById('root');

if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);

    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
} else {
    console.error("No se encontró el elemento 'root' en el DOM.");
}