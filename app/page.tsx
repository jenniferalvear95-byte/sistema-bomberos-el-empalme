"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  // ESTADO DE MODAL Y FORMULARIO (JEFE / TALENTO HUMANO)
  const [modalTipo, setModalTipo] = useState<'JEFE' | 'TH' | null>(null);
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [errorLogin, setErrorLogin] = useState(false);

  // ABRIR MODAL SEGÚN BOTÓN SELECCIONADO
  const abrirModal = (tipo: 'JEFE' | 'TH') => {
    setUsuario('');
    setClave('');
    setErrorLogin(false);
    setModalTipo(tipo);
  };

  // CERRAR MODAL
  const cerrarModal = () => {
    setModalTipo(null);
    setUsuario('');
    setClave('');
    setErrorLogin(false);
  };

  // PROCESAR INGRESO
  const manejarIngreso = (e: React.FormEvent) => {
    e.preventDefault();
    const userClean = usuario.trim().toLowerCase();

    if (modalTipo === 'JEFE') {
      let guardiaDetectada = "";

      if (userClean === "guardia1" && clave === "5353") guardiaDetectada = "GUARDIA 1";
      else if (userClean === "guardia2" && clave === "5353") guardiaDetectada = "GUARDIA 2";
      else if (userClean === "guardia3" && clave === "5353") guardiaDetectada = "GUARDIA 3";

      if (guardiaDetectada) {
        localStorage.setItem("sesionIniciada", "true");
        localStorage.setItem("usuarioRol", "JEFE");
        localStorage.setItem("guardiaActiva", guardiaDetectada);
        cerrarModal();
        router.push('/jefe');
      } else {
        setErrorLogin(true);
      }
    } else if (modalTipo === 'TH') {
      if (userClean === "talentohumano" && clave === "admin123") {
        localStorage.setItem("sesionIniciada", "true");
        localStorage.setItem("usuarioRol", "TALENTO_HUMANO");
        cerrarModal();
        router.push('/talento-humano');
      } else {
        setErrorLogin(true);
      }
    }
  };

  return (
    <main 
      className="relative flex min-h-screen flex-col items-center justify-center p-4 font-sans bg-cover bg-center"
      style={{ 
        backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.85), rgba(185, 28, 28, 0.4)), url('/fondo.jpeg')` 
      }}
    >
      <div className="text-center z-10 flex flex-col items-center">
        
        {/* ESCUDO INSTITUCIONAL */}
        <img 
          src="/escudo.png" 
          alt="Escudo Cuerpo de Bomberos El Empalme" 
          className="w-28 h-28 object-contain mb-4 drop-shadow-lg"
        />

        <h1 className="text-5xl font-extrabold mb-2 tracking-tighter text-white drop-shadow-md">CUERPO DE BOMBEROS</h1>
        <h1 className="text-5xl font-extrabold mb-2 tracking-tighter text-white drop-shadow-md">EL EMPALME</h1>
        <p className="text-lg opacity-90 mb-10 text-white font-medium">Sistema de Control Operativo</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
  
          {/* BOTÓN 1: JEFE DE GUARDIA */}
          <button 
            type="button"
            onClick={() => abrirModal('JEFE')}
            className="text-red-600 font-black py-5 px-8 rounded-2xl shadow-2xl hover:scale-105 transition-all uppercase border border-white flex flex-col items-center justify-center cursor-pointer"
            style={{ backgroundImage: 'linear-gradient(to bottom, #ffffff, #f1f5f9)' }}
          >
            <span className="block text-2xl mb-1">👨‍🚒</span>
            Jefe de Guardia
          </button>
          
          {/* BOTÓN 2: TALENTO HUMANO */}
          <button 
            type="button"
            onClick={() => abrirModal('TH')}
            className="text-white border border-red-500 font-black py-5 px-8 rounded-2xl shadow-2xl hover:scale-105 transition-all uppercase backdrop-blur-sm flex flex-col items-center justify-center cursor-pointer"
            style={{ backgroundImage: 'linear-gradient(to bottom, #dc2626, #991b1b)' }}
          >
            <span className="block text-2xl mb-1">📋</span>
            Talento Humano
          </button>

        </div>
      </div>

      {/* MODAL DE AUTENTICACIÓN ÚNICO */}
      {modalTipo && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl border-4 border-slate-800 max-w-sm w-full space-y-4 text-center">
            
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-3xl">
              {modalTipo === 'JEFE' ? '👨‍🚒' : '📋'}
            </div>

            <div>
              <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-base uppercase">
                {modalTipo === 'JEFE' ? 'Acceso Jefe de Guardia' : 'Acceso Talento Humano'}
              </h3>
              <p className="text-slate-500 text-xs font-bold uppercase mt-1">
                {modalTipo === 'JEFE' 
                  ? 'Ingrese el usuario y contraseña de su Guardia' 
                  : 'Ingrese las credenciales de administración'}
              </p>
            </div>

            <form onSubmit={manejarIngreso} className="space-y-3 text-left">
              <div>
                <label style={{ color: '#000000', fontWeight: '900' }} className="text-[11px] uppercase block mb-1">
                  Usuario
                </label>
                <input 
                  type="text" 
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  placeholder={modalTipo === 'JEFE' ? "Ej: guardia1, guardia2, guardia3" : "Ej: talentohumano"}
                  style={{ color: '#000000', backgroundColor: '#f1f5f9', borderColor: '#94a3b8', borderWidth: '2px', fontWeight: 'bold' }}
                  className="w-full p-2.5 rounded-xl text-xs outline-none"
                  required
                  autoFocus
                />
              </div>

              <div>
                <label style={{ color: '#000000', fontWeight: '900' }} className="text-[11px] uppercase block mb-1">
                  Contraseña
                </label>
                <input 
                  type="password" 
                  value={clave}
                  onChange={(e) => setClave(e.target.value)}
                  placeholder="****"
                  style={{ color: '#000000', backgroundColor: '#f1f5f9', borderColor: errorLogin ? '#dc2626' : '#94a3b8', borderWidth: '2px', fontWeight: 'bold' }}
                  className="w-full p-2.5 rounded-xl text-xs outline-none"
                  required
                />
              </div>

              {errorLogin && (
                <p style={{ color: '#dc2626', fontWeight: '900' }} className="text-xs uppercase text-center pt-1">
                  ⚠️ Credenciales incorrectas. Intente nuevamente.
                </p>
              )}

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button 
                  type="button"
                  onClick={cerrarModal}
                  style={{ backgroundColor: '#cbd5e1', color: '#0f172a', fontWeight: '900' }}
                  className="py-3 rounded-xl text-xs uppercase cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
                  className="py-3 rounded-xl text-xs uppercase shadow-md hover:bg-red-700 cursor-pointer"
                >
                  Ingresar
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      <footer className="absolute bottom-4 text-xs opacity-60 text-white z-10">
        © 2026 Sistema de Gestión de Guardias
      </footer>
    </main>
  );
}