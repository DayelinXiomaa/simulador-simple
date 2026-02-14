import { useState } from 'react';

// Partidos (solo visual)
const PARTIDOS = [
  { id: 'uc', nombre: 'UNIÓN CÍVICA', color: '#FFB6C1' },
  { id: 'fp', nombre: 'FRENTE PROGRESISTA', color: '#6B8EFF' },
  { id: 'an', nombre: 'ALIANZA NACIONAL', color: '#D8BFD8' },
  { id: 'app', nombre: 'ALIANZA PARA EL PROGRESO', color: '#e70411', logo: '/logo-app.png' },
  { id: 'pv', nombre: 'PARTIDO VERDE', color: '#FFB6C1' },
  { id: 'cd', nombre: 'CAMBIO DEMOCRÁTICO', color: '#FFD700' },
  { id: 'mc', nombre: 'MOVIMIENTO CIUDADANO', color: '#87CEEB' }
];

// Candidato único
const CANDIDATO = {
  numero: 1,
  nombre: 'RIERA, ELIO',
  foto: '/candidatos/mi-foto.jpg'
};

function App() {
  const [step, setStep] = useState(0); // 0: inicio, 1: votación, 2: resultado
  const [logoMarcado, setLogoMarcado] = useState(false);
  const [candidatoSeleccionado, setCandidatoSeleccionado] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [pasoVotacion, setPasoVotacion] = useState(1); // 1: logo, 2: número
  const [activo, setActivo] = useState("app"); // app = ALIANZA PARA EL PROGRESO

  const marcarLogo = () => {
    setLogoMarcado(!logoMarcado);
  };

  const abrirModal = () => {
    setShowModal(true);
  };

  const seleccionarCandidato = () => {
    setCandidatoSeleccionado(true);
    setShowModal(false);
  };

  const puedeAvanzar = () => {
    return logoMarcado && candidatoSeleccionado;
  };

  // PANTALLA DE INICIO
  if (step === 0) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
        <div className="text-center max-w-md">
          {/* Logo APP */}
          <div className="mb-8">
            <div className="w-48 h-48 rounded-full overflow-hidden flex items-center justify-center mx-auto mb-4">
              <img
                src="/logo-app.png"
                alt="Logo de la app"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <h1 className="text-4xl font-black text-app-blue mb-4">
            SIMULACIÓN DE VOTACIÓN 2026
          </h1>
          
          <p className="text-xl text-gray-700 mb-2">
            Alianza Para el Progreso
          </p>
          
          <p className="text-gray-600 mb-8">
            Diputados - Lima Provincias
          </p>
          
          <button
            onClick={() => setStep(1)}
            className="bg-app-red text-white font-bold text-xl py-4 px-12 rounded-lg hover:opacity-90 transition-all"
          >
            Iniciar Simulación
          </button>
        </div>
      </div>
    );
  }

  // PANTALLA DE VOTACIÓN
  if (step === 1) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-app-blue text-white py-6 border-b-4 border-app-red flex items-center justify-center gap-4">
          <img src="/logo-app.png" alt="Logo" className="h-12 w-12" />
          <div>
            <h2 className="text-3xl font-bold text-center">DIPUTADOS - LIMA PROVINCIAS</h2>
            <p className="text-center mt-2 text-blue-100">Simulador de Votación</p>
          </div>
        </div>
        
        <div className="max-w-5xl mx-auto p-8 mt-8">
          {/* Instrucciones */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
            <p className="text-yellow-800 font-semibold">
              ⚠️ Marca el LOGO del partido y selecciona el NÚMERO del candidato
            </p>
          </div>
          
          {/* Lista de partidos */}
          <div className="bg-white border-4 border-gray-300 rounded-lg">
            {/* Encabezado */}
            <div className="flex border border-black bg-white">
              <div className="flex-1 bg-white flex items-center justify-center px-4 py-2">
                <span className="font-bold text-black text-lg">
                  DIPUTADOS – LIMA METROPOLITANA
                </span>
              </div>
              <div className="bg-white flex items-center justify-start gap-1 p-1">
                {/* Espacios vacíos para alineación */}
              </div>
            </div>
            {PARTIDOS.map((partido, index) => {
              const isAPP = partido.id === 'app';
              const isMarcado = isAPP && logoMarcado;
              
              return (
                <div
                  key={partido.id}
                  className={`flex border transition-all duration-300 ${
                    activo === partido.id
                      ? "border-4 border-black opacity-100"
                      : "border border-black opacity-40"
                  } ${
                    index !== PARTIDOS.length - 1 ? "border-b-2" : ""
                  }`}
                >
                  {/* LADO IZQUIERDO - NOMBRE */}
                  <div className="flex-1 bg-[#dcf8d7] flex items-center px-4">
                    <span className="font-semibold text-black">
                      {partido.nombre}
                    </span>
                  </div>
                  
                  {/* LADO DERECHO - LOGO Y NÚMEROS */}
                  <div className="bg-white flex items-center justify-start gap-1 p-1">
                    
                    {/* Logo */}
                    <button
                      onClick={() => {
                        if (isAPP) {
                          marcarLogo();
                          setPasoVotacion(2);
                        }
                      }}
                      disabled={!isAPP}
                      className={`relative w-12 h-12 border-2 border-black flex items-center justify-center transition-all duration-300 ${
                        isAPP ? 'bg-white cursor-pointer hover:bg-gray-50' : 'bg-gray-200 cursor-not-allowed'
                      } ${pasoVotacion === 1 && isAPP ? 'ring-4 ring-blue-400 animate-pulse' : ''}`}
                    >
                      {isAPP && partido.logo ? (
                        <img src={partido.logo} alt="Logo APP" className="w-10 h-10 object-contain" />
                      ) : isAPP ? (
                        <div className="w-full h-full bg-app-red flex items-center justify-center">
                          <span className="text-white font-black text-sm">A</span>
                        </div>
                      ) : (
                        <div 
                          className="w-full h-full flex items-center justify-center"
                          style={{ backgroundColor: partido.color }}
                        >
                          <span className="text-white font-black text-xs">
                            {partido.id.toUpperCase()}
                          </span>
                        </div>
                      )}
                      
                      {/* ASPA X */}
                      {isMarcado && (
                        <>
                          <div className="absolute w-8 h-0.5 bg-black rotate-45"></div>
                          <div className="absolute w-8 h-0.5 bg-black -rotate-45"></div>
                        </>
                      )}
                    </button>

                    {/* Número 1 */}
                    <button
                      onClick={() => {
                        if (isAPP) {
                          abrirModal();
                          setPasoVotacion(2);
                        }
                      }}
                      disabled={!isAPP}
                      className={`w-12 h-12 border-2 border-black rounded flex items-center justify-center text-lg font-black transition-all duration-300 ${
                        isAPP ? 'bg-white cursor-pointer hover:bg-gray-50' : 'bg-gray-200 cursor-not-allowed'
                      } ${pasoVotacion === 2 && isAPP ? 'ring-4 ring-blue-400 animate-pulse' : ''}`}
                    >
                      {isAPP && candidatoSeleccionado ? (
                        <span className="text-black">1</span>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </button>

                    {/* Número 2 */}
                    <div className="w-12 h-12 border-2 border-black"></div>

                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Mensaje de validación */}
          {!puedeAvanzar() && (
            <div className="mt-6 bg-blue-50 border-l-4 border-app-blue p-4">
              <p className="text-app-blue font-semibold">
                📝 Marca el LOGO y selecciona el NÚMERO del candidato para continuar
              </p>
            </div>
          )}
          
          {/* Botón Finalizar */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={() => puedeAvanzar() && setStep(2)}
              disabled={!puedeAvanzar()}
              className={`font-bold text-xl py-4 px-12 rounded-lg transition-all ${
                puedeAvanzar()
                  ? 'bg-app-red text-white hover:opacity-90'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              FINALIZAR
            </button>
          </div>
        </div>
        
        {/* Modal de selección */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
              <div className="bg-app-blue text-white p-6 rounded-t-xl">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Selecciona el Candidato</h3>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-white hover:text-red-300"
                  >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <button
                  onClick={seleccionarCandidato}
                  className="w-full flex items-center gap-4 p-4 border-4 border-app-blue rounded-xl hover:bg-blue-50 transition-all"
                >
                  {/* Número */}
                  <div className="w-16 h-16 bg-app-blue text-white rounded-lg flex items-center justify-center text-3xl font-black flex-shrink-0">
                    {CANDIDATO.numero}
                  </div>
                  
                  {/* Nombre */}
                  <div className="flex-1 text-left">
                    <p className="font-bold text-xl text-gray-800">{CANDIDATO.nombre}</p>
                  </div>
                  
                  {/* Foto */}
                  <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {CANDIDATO.foto ? (
                      <img src={CANDIDATO.foto} alt={CANDIDATO.nombre} className="w-full h-full object-cover" />
                    ) : (
                      <svg className="w-10 h-10 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // PANTALLA DE RESULTADO
  if (step === 2) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-app-blue text-white py-6 border-b-4 border-app-red">
          <h2 className="text-3xl font-bold text-center">RESULTADO DE LA VOTACIÓN</h2>
        </div>
        
        <div className="max-w-4xl mx-auto p-8 mt-8">
          {/* Resumen del voto */}
          <div className="bg-white border-4 border-gray-300 rounded-xl p-4 mb-6">
            <h4 className="text-lg font-bold text-app-blue mb-4">
              DIPUTADOS - LIMA PROVINCIAS
            </h4>
            
            <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4">
              <div className="flex items-center gap-4">
                {/* Logo */}
                <div className="w-16 h-16 bg-app-red rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-lg">A</span>
                </div>
                
                {/* Info */}
                <div className="flex-1">
                  <p className="font-bold text-base text-black mb-1">
                    ALIANZA PARA EL PROGRESO
                  </p>
                  <p className="text-gray-600 text-sm">
                    Candidato: {CANDIDATO.nombre} (#{CANDIDATO.numero})
                  </p>
                </div>
                
                {/* Foto del candidato */}
                <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {CANDIDATO.foto ? (
                    <img src={CANDIDATO.foto} alt={CANDIDATO.nombre} className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                
                {/* Número votado */}
                <div className="w-16 h-16 bg-app-blue rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-2xl">{CANDIDATO.numero}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Mensaje de éxito */}
          <div className="bg-green-50 border-4 border-green-500 rounded-xl p-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-center text-green-700 mb-1">
              ¡VOTO REGISTRADO CON ÉXITO!
            </h3>
            <p className="text-center text-green-600 text-sm">
              Tu voto ha sido simulado correctamente
            </p>
          </div>
          
          {/* Nota final */}
          <div className="mt-8 bg-blue-50 border-l-4 border-app-blue p-6 rounded-lg">
            <p className="text-app-blue font-semibold text-center">
              ℹ️ Esta es una simulación educativa. No tiene validez legal.
            </p>
          </div>
          
          {/* Botón reiniciar */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => {
                setStep(0);
                setLogoMarcado(false);
                setCandidatoSeleccionado(false);
              }}
              className="bg-app-red text-white font-bold text-xl py-4 px-12 rounded-lg hover:opacity-90 transition-all"
            >
              🔄 NUEVA SIMULACIÓN
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default App;
