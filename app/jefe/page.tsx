"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ModuloJefeGuardia() {
  // Estados para el inicio de sesión
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [guardiaActiva, setGuardiaActiva] = useState("");
  const [errorLogin, setErrorLogin] = useState("");

  // Base de datos local de credenciales oficiales
  const cuentasGuardia: { [key: string]: { clave: string; nombre: string } } = {
    "guardia_1": { clave: "123456", nombre: "GUARDIA 1" },
    "guardia_2": { clave: "bomberos_b2026", nombre: "GUARDIA 2" },
    "guardia_3": { clave: "bomberos_c2026", nombre: "GUARDIA 3" },
  };

  // COMPROBACIÓN AUTOMÁTICA AL CARGAR / IR ATRÁS EN NAVEGADOR
  useEffect(() => {
    const sesion = localStorage.getItem("sesionJefeGuardia");
    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    
    if (sesion === "true" && guardiaGuardada) {
      setGuardiaActiva(guardiaGuardada);
      setIsAuthenticated(true);
    }
  }, []);

  const manejarLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cuentaClean = usuario.trim().toLowerCase();

    if (cuentasGuardia[cuentaClean] && cuentasGuardia[cuentaClean].clave === password) {
      const nombreGuardia = cuentasGuardia[cuentaClean].nombre;
      
      // Guardar en almacenamiento local para no perder sesión
      localStorage.setItem("sesionJefeGuardia", "true");
      localStorage.setItem("guardiaActiva", nombreGuardia);

      setGuardiaActiva(nombreGuardia);
      setIsAuthenticated(true);
      setErrorLogin("");
    } else {
      setErrorLogin("Usuario o contraseña incorrectos");
    }
  };

  const cerrarSesion = () => {
    // Limpiar almacenamiento local al cerrar sesión
    localStorage.removeItem("sesionJefeGuardia");
    localStorage.removeItem("guardiaActiva");
    
    setIsAuthenticated(false);
    setUsuario("");
    setPassword("");
    setGuardiaActiva("");
  };

  // 1. VISTA DE LOGIN (SI NO ESTÁ AUTENTICADO)
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans relative bg-cover bg-center"
            style={{ backgroundImage: `linear-gradient(to top, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.8)), url('/fondo.jpg')` }}>
        <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-slate-100 text-center space-y-6">
          <div>
            <img src="/escudo.png" alt="Escudo" className="w-20 h-20 mx-auto object-contain mb-2 drop-shadow-md" />
            <h1 className="text-xl font-black text-slate-800 uppercase tracking-tight">Acceso Portal</h1>
            <p className="text-red-600 text-[10px] font-bold uppercase tracking-widest italic">Jefe de Guardia</p>
          </div>

          <form onSubmit={manejarLogin} className="space-y-4 text-left">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Código de Usuario</label>
              <input type="text" value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="ej: guardia_1" required
                     className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 outline-none focus:border-red-600 text-sm" />
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Contraseña Institucional</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required
                     className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 outline-none focus:border-red-600 text-sm" />
            </div>

            {errorLogin && (
              <p className="text-xs font-bold text-red-600 uppercase tracking-tight bg-red-50 p-2.5 rounded-lg text-center border border-red-100">
                ⚠️ {errorLogin}
              </p>
            )}

            <button type="submit" className="w-full bg-red-600 text-white py-4 rounded-xl font-black text-sm shadow-lg hover:bg-red-700 active:scale-95 transition-all uppercase tracking-wider">
              Ingresar
            </button>
          </form>

          <Link href="/" className="block text-center text-[10px] font-black uppercase text-slate-400 tracking-widest hover:text-slate-600 pt-2">
            ⬅ Volver
          </Link>
        </div>
      </main>
    );
  }

  // 2. VISTA DEL PANEL OPERATIVO (SI EL INGRESO FUE EXITOSO)
  return (
    <main className="min-h-screen bg-slate-100 font-sans pb-20">
      
      {/* ENCABEZADO CON NOMBRE DINÁMICO DE LA GUARDIA */}
      <header className="bg-gradient-to-b from-red-700 to-red-600 p-6 text-white shadow-xl flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">👨‍🚒</span>
          <div>
            <h1 className="text-xl font-black uppercase tracking-tighter italic">Control de Guardia</h1>
            <p className="text-red-100 text-[10px] font-bold uppercase tracking-widest">Portal de Control Operativo</p>
          </div>
        </div>
        <div className="bg-red-900/60 px-5 py-2 rounded-2xl border border-red-400/30 text-center sm:text-right">
          <span className="block text-[8px] font-black uppercase text-red-300 tracking-wider">Sesión Iniciada</span>
          <span className="font-black text-sm uppercase text-yellow-400 tracking-tighter block">
            {guardiaActiva}
          </span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6">
        
        <div className="border-l-4 border-red-600 pl-3 my-4">
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest">Acciones</h2>
        </div>

        {/* REJILLA DE BOTONES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <Link href="/parte" className="group bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-4 hover:border-orange-500 hover:shadow-md transition-all active:scale-[0.98]">
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center text-2xl font-bold group-hover:bg-orange-600 group-hover:text-white transition-colors">🔥</div>
            <div className="text-left flex-1">
              <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight">Nuevo Parte</h3>
              <p className="text-gray-400 text-[10px] uppercase font-bold tracking-tight mt-0.5">Registrar emergencia</p>
            </div>
            <span className="text-gray-300 group-hover:translate-x-1 transition-transform font-bold text-sm">➔</span>
          </Link>

          <Link href="/partes-registrados" className="group bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-4 hover:border-blue-500 hover:shadow-md transition-all active:scale-[0.98]">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors">📂</div>
            <div className="text-left flex-1">
              <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight">Partes Registrados</h3>
              <p className="text-gray-400 text-[10px] uppercase font-bold tracking-tight mt-0.5">Historial de la guardia</p>
            </div>
            <span className="text-gray-300 group-hover:translate-x-1 transition-transform font-bold text-sm">➔</span>
          </Link>

          <Link href="/calificar" className="group bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-4 hover:border-red-500 hover:shadow-md transition-all active:scale-[0.98]">
            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center text-2xl font-bold group-hover:bg-red-600 group-hover:text-white transition-colors">📋</div>
            <div className="text-left flex-1">
              <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight">Informe de Guardia</h3>
              <p className="text-gray-400 text-[10px] uppercase font-bold tracking-tight mt-0.5">Calificación del personal y unidades</p>
            </div>
            <span className="text-gray-300 group-hover:translate-x-1 transition-transform font-bold text-sm">➔</span>
          </Link>

          <Link href="/permisos" className="group bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center gap-4 hover:border-purple-500 hover:shadow-md transition-all active:scale-[0.98]">
            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-2xl font-bold group-hover:bg-purple-600 group-hover:text-white transition-colors">🎫</div>
            <div className="text-left flex-1">
              <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight">Solicitud de Permiso</h3>
              <p className="text-gray-400 text-[10px] uppercase font-bold tracking-tight mt-0.5">Autorizaciones de salida de guardia</p>
            </div>
            <span className="text-gray-300 group-hover:translate-x-1 transition-transform font-bold text-sm">➔</span>
          </Link>

        </div>

        {/* BOTÓN SALIR / CERRAR SESIÓN */}
        <div className="pt-6 flex flex-col gap-2">
          <button onClick={cerrarSesion}
                  className="w-full text-center py-3.5 bg-red-50 text-red-700 font-black text-xs uppercase tracking-widest rounded-2xl border border-red-200 shadow-sm hover:bg-red-100 transition-all">
            🚪 Cerrar Sesión del Turno
          </button>
        </div>

      </div>
    </main>
  );
}