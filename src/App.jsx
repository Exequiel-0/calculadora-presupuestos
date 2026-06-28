import React from 'react';
import Calculadora from './Calculadora'; // Importamos tu pieza de Lego

function App() {
  return (
    <div className="min-h-screen bg-[#1E1E1E] py-12 px-4 flex items-center justify-center text-white">
      {/* Colocamos la calculadora en el centro de la pantalla */}
      <Calculadora /> 
    </div>
  );
}

export default App;