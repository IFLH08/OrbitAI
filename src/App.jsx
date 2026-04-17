import Omnibar from './components/Omnibar';

function App() {
  return (
    // min-h-[80vh] y justify-center aseguran que todo quede centrado verticalmente en la pantalla
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">

      {/* Contenedor del texto (Títulos y descripción) */}
      <div className="w-full max-w-3xl text-center mb-10">

        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 drop-shadow-sm">
          Orbit AI
        </h1>

        <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
          Tu asistente inteligente para estructurar tu día. <br className="hidden md:block" />
          Ingresa tus actividades y deja que el algoritmo organice tu tiempo.
        </p>

      </div>


      <Omnibar />

    </div>
  );
}

export default App;