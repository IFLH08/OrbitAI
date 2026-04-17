import { useState } from 'react';

export default function Omnibar() {
    const [inputText, setInputText] = useState('');

    const handleChange = (e) => {
        setInputText(e.target.value);
    };

    // 1. Centralizamos la lógica en una sola función
    const enviarTexto = () => {
        // Evitamos enviar si el texto está vacío o solo tiene espacios
        if (inputText.trim() === '') return;

        console.log("Texto capturado listo para la IA:", inputText);
        setInputText('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            enviarTexto(); // Llamamos a la función
        }
    };

    return (
        // 2. Agregamos 'relative' al contenedor padre para que el botón se posicione respecto a este div
        <div className="w-full max-w-2xl mx-auto relative flex items-center">
            <input
                type="text"
                value={inputText}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="Ej. Hacer dominadas 45m #Entrenamiento !Alta"
                // 3. Agregamos 'pr-14' (padding right) para que el texto no se encime con el botón
                className="w-full pl-6 pr-14 py-4 text-lg bg-gray-800 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg placeholder-gray-400 transition-all"
                autoFocus
            />

            {/* 4. Creamos el botón flotante */}
            <button
                onClick={enviarTexto}
                className="absolute right-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors"
                title="Enviar a Orbit AI"
            >
                {/* Usamos un SVG nativo para el icono de "Enviar" (Paper airplane) */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
            </button>
        </div>
    );
}