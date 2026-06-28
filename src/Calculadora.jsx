import React, { useState } from 'react';

// ==========================================
// ⚙️ CONFIGURACIÓN DE TU NEGOCIO (Edita aquí)
// ==========================================
const WHATSAPP_NUMERO = "1317XXXXXXX"; // Tu número real aquí

const SERVICIOS_PRECIOS = [
  { id: 'web-base', nombre: 'Sitio Web Base (Landing Page)', precio: 400, desc: 'Diseño premium de un solo scroll optimizado para celulares.' },
  { id: 'seo', nombre: 'Optimización SEO Básica', precio: 150, desc: 'Configuración clave para que tu negocio empiece a aparecer en Google.' },
  { id: 'soporte', nombre: 'Soporte y Mantenimiento (1 Mes)', precio: 100, desc: 'Monitoreo técnico y cambios menores de texto o imágenes post-entrega.' },
  { id: 'logo', nombre: 'Diseño de Identidad / Logo', precio: 150, desc: 'Creación de logo profesional y paleta de colores para tu marca.' },
];
// ==========================================

export default function Calculadora() {
  // El "Estado" para guardar qué servicios ha seleccionado el cliente
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState(['web-base']);

  // Función para activar/desactivar un servicio al hacer clic
  const toggleServicio = (id) => {
    if (id === 'web-base') return; // Bloqueado por defecto

    if (serviciosSeleccionados.includes(id)) {
      setServiciosSeleccionados(serviciosSeleccionados.filter(item => item !== id));
    } else {
      setServiciosSeleccionados([...serviciosSeleccionados, id]);
    }
  };

  // Calcular el precio total sumando los servicios activos
  const total = SERVICIOS_PRECIOS
    .filter(servicio => serviciosSeleccionados.includes(servicio.id))
    .reduce((suma, servicio) => suma + servicio.precio, 0);

  // Enviar la cotización final al WhatsApp del Señor E
  const enviarCotizacion = () => {
    const serviciosNombres = SERVICIOS_PRECIOS
      .filter(s => serviciosSeleccionados.includes(s.id))
      .map(s => `• ${s.nombre} ($${s.precio} USD)`)
      .join('\n');

    const mensaje = `Hola Señor E, usé la calculadora de tu portafolio y generé esta cotización:\n\n${serviciosNombres}\n\nTotal Estimado: $${total} USD`;
    
    window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  return (
    <div className="bg-[#2B2B2B] border border-white/10 rounded-2xl p-6 md:p-8 max-w-2xl w-full mx-auto shadow-2xl text-left">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">Presupuesta tu Sitio Web</h3>
        <p className="text-[#E6E6E6] text-sm">Selecciona los módulos que necesita tu negocio y obtén un estimado al instante.</p>
      </div>

      <div className="space-y-4 mb-8">
        {SERVICIOS_PRECIOS.map((servicio) => {
          const isActive = serviciosSeleccionados.includes(servicio.id);
          return (
            <div 
              key={servicio.id}
              onClick={() => toggleServicio(servicio.id)}
              className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex justify-between items-center select-none ${
                isActive 
                  ? 'bg-[#1E1E1E] border-[#D4A017] shadow-lg' 
                  : 'bg-[#1E1E1E]/40 border-white/5 hover:border-white/20'
              }`}
            >
              <div className="pr-4">
                <h4 className="text-white font-bold text-sm md:text-base">{servicio.nombre}</h4>
                <p className="text-[#E6E6E6]/60 text-xs mt-0.5">{servicio.desc}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className={`font-mono font-bold text-sm md:text-base ${isActive ? 'text-[#D4A017]' : 'text-[#E6E6E6]/40'}`}>
                  +${servicio.precio} USD
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <span className="text-xs font-mono text-[#E6E6E6]/40 uppercase tracking-widest block">Total Estimado</span>
          <span className="text-3xl md:text-4xl font-mono font-bold text-[#D4A017]">${total} <span className="text-xs text-white">USD</span></span>
        </div>
        <button 
          onClick={enviarCotizacion}
          className="w-full sm:w-auto bg-[#C1121F] hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm uppercase tracking-wider transition-all duration-300 shadow-lg cursor-pointer text-center"
        >
          Enviar esta Configuración
        </button>
      </div>
    </div>
  );
}