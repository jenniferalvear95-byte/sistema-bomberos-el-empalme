"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Importamos useRouter para redirección limpia

interface SolicitudPermiso {
  id: string;
  bombero: string;
  tipo: string;
  fechaInicio: string;
  fechaFin: string;
  motivo: string;
  estado: 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';
}

interface ParteReciente {
  id: string;
  numeroParte: string;
  tipoEmergencia: string;
  fechaHora: string;
  ubicacion: string;
  jefeGuardia: string;
}

export default function PortalJefeGuardiaPage() {
  const router = useRouter();
  const [cargando, setCargando] = useState(true);
  const [guardiaActiva, setGuardiaActiva] = useState("GUARDIA 1");
  const [pinModalAbierto, setPinModalAbierto] = useState(false);
  const [pinIngresado, setPinIngresado] = useState("");
  const [errorPin, setErrorPin] = useState(false);
  const [rutaDestinoProtected, setRutaDestinoProtected] = useState("");

  const [modalPdfAbierto, setModalPdfAbierto] = useState(false);
  const [tituloPdfModal, setTituloPdfModal] = useState("");

  const [permisos] = useState<SolicitudPermiso[]>([
    {
      id: "PERM-2026-001",
      bombero: "BOM. STEVEN VELIZ MORA",
      tipo: "Cita Médica",
      fechaInicio: "2026-07-28 08:00",
      fechaFin: "2026-07-28 11:00",
      motivo: "Consulta médica especialista en IESS Quevedo",
      estado: "APROBADO"
    },
    {
      id: "PERM-2026-002",
      bombero: "ERICK VERA PLUAS",
      tipo: "Asunto Personal",
      fechaInicio: "2026-07-30 14:00",
      fechaFin: "2026-07-30 18:00",
      motivo: "Trámite bancario urgente e impostergable",
      estado: "PENDIENTE"
    }
  ]);

  const [partesRecientes] = useState<ParteReciente[]>([
    {
      id: "PARTE-001",
      numeroParte: "PARTE-2026-089",
      tipoEmergencia: "INCENDIO ESTRUCTURAL",
      fechaHora: "2026-07-30 14:30",
      ubicacion: "Av. Guayaquil y Calle 10 de Agosto",
      jefeGuardia: "SBTE. VICENTE ESPINOZA CONFORME"
    },
    {
      id: "PARTE-002",
      numeroParte: "PARTE-2026-088",
      tipoEmergencia: "ACCIDENTE DE TRÁNSITO",
      fechaHora: "2026-07-29 21:15",
      ubicacion: "Vía a Quevedo Km 3 - Sector La Central",
      jefeGuardia: "SBTE. VICENTE ESPINOZA CONFORME"
    }
  ]);

  // VERIFICACIÓN ESTRICTA DE SESIÓN AL CARGAR LA PÁGINA
  useEffect(() => {
    const sesionIniciada = localStorage.getItem("sesionIniciada");
    const rolActual = localStorage.getItem("usuarioRol");

    // Si no hay sesión o el rol no es JEFE, lo expulsa al Login inmediatamente
    if (sesionIniciada !== "true" || rolActual !== "JEFE") {
      router.push("/login"); // Cambia '/login' por la ruta de tu pantalla de acceso
    } else {
      const guardiaGuardada = localStorage.getItem("guardiaActiva");
      if (guardiaGuardada) setGuardiaActiva(guardiaGuardada);
      setCargando(false);
    }
  }, [router]);

  // CERRAR SESIÓN DE FORMA COMPLETA
  const cerrarSesion = () => {
    if (confirm("¿Está seguro de que desea cerrar la sesión del Portal del Jefe de Guardia?")) {
      localStorage.removeItem("sesionIniciada");
      localStorage.removeItem("usuarioRol");
      localStorage.removeItem("guardiaActiva");
      router.push("/login"); // Redirige a la pantalla donde pide usuario y contraseña
    }
  };

  const abrirProtegido = (ruta: string) => {
    setRutaDestinoProtected(ruta);
    setPinIngresado("");
    setErrorPin(false);
    setPinModalAbierto(true);
  };

  const verificarPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinIngresado === "5353") {
      setPinModalAbierto(false);
      router.push(rutaDestinoProtected);
    } else {
      setErrorPin(true);
    }
  };

  const abrirVisorPdf = (titulo: string, id: string) => {
    setTituloPdfModal(`${titulo} (${id})`);
    setModalPdfAbierto(true);
  };

  // Mientras verifica si la sesión existe, no muestra la pantalla para evitar "parpadeos"
  if (cargando) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white font-black text-sm uppercase tracking-widest">
        🔒 Verificando credenciales de acceso...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* ENCABEZADO PRINCIPAL CON CERRAR SESIÓN */}
        <header style={{ backgroundColor: '#0f172a' }} className="p-6 md:p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-2 border-slate-700">
          <div>
            <div style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }} className="inline-block text-xs px-3 py-1.5 rounded-full uppercase tracking-wider mb-2">
              🔒 PANEL EXCLUSIVO • JEFE DE GUARDIA
            </div>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
              Portal Operativo
            </h1>
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-1">
              Cuerpo de Bomberos El Empalme • {guardiaActiva}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-3 bg-slate-800 p-3 rounded-2xl border border-slate-700">
              <span className="text-3xl">🧑‍🚒</span>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-black">Turno Activo</p>
                <p className="text-sm font-black text-white uppercase">{guardiaActiva}</p>
              </div>
            </div>

            <button 
              onClick={cerrarSesion}
              style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
              className="p-3.5 rounded-2xl text-xs uppercase shadow-md hover:bg-red-700 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              title="Cerrar Sesión del Portal"
            >
              <span>🚪</span>
              <span className="hidden sm:inline">Cerrar Sesión</span>
            </button>
          </div>
        </header>

        {/* MÓDULOS Y ACCESOS DIRECTOS */}
        <section className="space-y-4">
          <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
            Módulos Operativos
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            <Link href="/parte">
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-300 hover:border-slate-800 transition-all cursor-pointer flex items-center gap-4 h-full">
                <span className="text-3xl bg-red-100 p-3 rounded-2xl">🚒</span>
                <div>
                  <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Crear Parte Operativo</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Registro de Atenciones y Emergencias</p>
                </div>
              </div>
            </Link>

            <Link href="/partes-registrados">
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-300 hover:border-slate-800 transition-all cursor-pointer flex items-center gap-4 h-full">
                <span className="text-3xl bg-orange-100 p-3 rounded-2xl">👁️</span>
                <div>
                  <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Historial de Partes</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Consultar Emergencias Atendidas</p>
                </div>
              </div>
            </Link>

            <div 
              onClick={() => abrirProtegido("/calificar_personal")}
              className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-300 hover:border-red-600 transition-all cursor-pointer flex items-center justify-between gap-4 h-full"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl bg-slate-100 p-3 rounded-2xl">📝</span>
                <div>
                  <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Calificar Personal Operativo</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Anexo 1: Checklist Cumplimiento de Funciones Operativas</p>
                </div>
              </div>
              <span className="text-xs bg-red-600 text-white p-1.5 rounded-lg">🔒</span>
            </div>

            <Link href="/calificar_guardia">
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-300 hover:border-slate-800 transition-all cursor-pointer flex items-center gap-4 h-full">
                <span className="text-3xl bg-slate-100 p-3 rounded-2xl">📋</span>
                <div>
                  <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Control de Unidades, Asistencia y Equipos</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Anexo 2. Informe de Guardia </p>
                </div>
              </div>
            </Link>

            <Link href="/calificar_cruzado">
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-300 hover:border-slate-800 transition-all cursor-pointer flex items-center gap-4 h-full">
                <span className="text-3xl bg-emerald-100 p-3 rounded-2xl">🔄</span>
                <div>
                  <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Inspección de Turno Recibido</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Anexo 6. Control Cruzado </p>
                </div>
              </div>
            </Link>

            <div 
              onClick={() => abrirProtegido("/entrenamiento")}
              className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-300 hover:border-red-600 transition-all cursor-pointer flex items-center justify-between gap-4 h-full"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl bg-blue-100 p-3 rounded-2xl">🏋️‍♂️</span>
                <div>
                  <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Entrenamientos</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Registro Sesiones cumplidas</p>
                </div>
              </div>
              <span className="text-xs bg-red-600 text-white p-1.5 rounded-lg">🔒</span>
            </div>

            <Link href="/anexo7">
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-300 hover:border-slate-800 transition-all cursor-pointer flex items-center gap-4 h-full">
                <span className="text-3xl bg-amber-100 p-3 rounded-2xl">📜</span>
                <div>
                  <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Normativa de Activación</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Anexo 7. Proceso de Activación y Control del Personal Franco</p>
                </div>
              </div>
            </Link>

            <Link href="/registro_franco">
              <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-300 hover:border-slate-800 transition-all cursor-pointer flex items-center gap-4 h-full">
                <span className="text-3xl bg-purple-100 p-3 rounded-2xl">🚨</span>
                <div>
                  <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Francos Activados</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Anexo 8. Registro de Activaciones del personal franco disponible</p>
                </div>
              </div>
            </Link>

          </div>
        </section>

        {/* SOLICITUDES DE PERMISOS */}
        <section className="bg-white p-6 rounded-3xl shadow-xl border-2 border-slate-300 space-y-4">
          <div className="flex justify-between items-center border-b-2 border-slate-200 pb-4">
            <div>
              <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-base uppercase flex items-center gap-2">
                ✉️ Solicitudes de Permisos de la Guardia
              </h2>
              <p className="text-slate-500 text-xs font-bold uppercase">Registro de ausencias y reemplazos del personal operativo</p>
            </div>
            <span className="bg-slate-800 text-white font-black text-xs px-3 py-1 rounded-full uppercase">
              {permisos.length} Tramitadas
            </span>
          </div>

          <div className="space-y-3">
            {permisos.map((p) => (
              <div key={p.id} className="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">{p.bombero}</span>
                    <span style={{ backgroundColor: '#0f172a', color: '#ffffff' }} className="text-[10px] font-black px-2 py-0.5 rounded uppercase">
                      {p.tipo}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-bold">{p.motivo}</p>
                  <p className="text-[10px] text-slate-500 font-extrabold uppercase">
                    🕒 Desde: {p.fechaInicio} | Hasta: {p.fechaFin}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end md:self-center">
                  <span 
                    style={{
                      backgroundColor: p.estado === 'APROBADO' ? '#ecfdf5' : '#fffbeb',
                      color: p.estado === 'APROBADO' ? '#047857' : '#b45309',
                      borderColor: p.estado === 'APROBADO' ? '#a7f3d0' : '#fde68a'
                    }}
                    className="border-2 font-black text-xs px-3 py-1 rounded-xl uppercase"
                  >
                    {p.estado}
                  </span>
                  
                  <button 
                    onClick={() => abrirVisorPdf(`Solicitud de Permiso - ${p.bombero}`, p.id)}
                    style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
                    className="px-4 py-2 rounded-xl text-xs uppercase shadow-sm active:scale-95 cursor-pointer flex items-center gap-1"
                  >
                    📄 Ver PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PARTES RECIENTES */}
        <section className="bg-white p-6 rounded-3xl shadow-xl border-2 border-slate-300 space-y-4">
          <div className="flex justify-between items-center border-b-2 border-slate-200 pb-4">
            <div>
              <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-base uppercase flex items-center gap-2">
                🚒 Partes Registrados Recientemente
              </h2>
              <p className="text-slate-500 text-xs font-bold uppercase">Últimos informes de emergencias y atenciones de la guardia</p>
            </div>
            <span className="bg-red-700 text-white font-black text-xs px-3 py-1 rounded-full uppercase">
              {partesRecientes.length} Recientes
            </span>
          </div>

          <div className="space-y-3">
            {partesRecientes.map((parte) => (
              <div key={parte.id} className="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span style={{ color: '#dc2626', fontWeight: '900' }} className="text-xs uppercase">{parte.numeroParte}</span>
                    <span style={{ backgroundColor: '#dc2626', color: '#ffffff' }} className="text-[10px] font-black px-2 py-0.5 rounded uppercase">
                      {parte.tipoEmergencia}
                    </span>
                  </div>
                  <p className="text-xs text-slate-800 font-bold">📍 {parte.ubicacion}</p>
                  <p className="text-[10px] text-slate-500 font-extrabold uppercase">
                    🕒 {parte.fechaHora} | Elaborado por: {parte.jefeGuardia}
                  </p>
                </div>

                <button 
                  onClick={() => abrirVisorPdf(`Parte Operativo - ${parte.numeroParte}`, parte.id)}
                  style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
                  className="px-4 py-2 rounded-xl text-xs uppercase shadow-sm active:scale-95 cursor-pointer flex items-center gap-1 self-end md:self-center"
                >
                  📄 Ver PDF
                </button>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* MODAL PIN DE SEGURIDAD (5353) */}
      {pinModalAbierto && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl border-4 border-slate-800 max-w-sm w-full space-y-4 text-center">
            <span className="text-4xl block">🔒</span>
            <div>
              <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-base uppercase">
                Acceso Restringido
              </h3>
              <p className="text-slate-500 text-xs font-bold uppercase mt-1">
                Ingrese el PIN de Seguridad para continuar
              </p>
            </div>

            <form onSubmit={verificarPin} className="space-y-4">
              <input 
                type="password" 
                maxLength={4}
                value={pinIngresado}
                onChange={(e) => setPinIngresado(e.target.value)}
                placeholder="****"
                style={{ color: '#000000', backgroundColor: '#f1f5f9', borderColor: errorPin ? '#dc2626' : '#94a3b8', borderWidth: '3px', fontWeight: '900' }}
                className="w-full p-3 rounded-2xl text-center text-2xl tracking-widest outline-none"
                autoFocus
              />

              {errorPin && (
                <p style={{ color: '#dc2626', fontWeight: '900' }} className="text-xs uppercase">
                  ⚠️ PIN Incorrecto. Intente de nuevo.
                </p>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button 
                  type="button"
                  onClick={() => setPinModalAbierto(false)}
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

      {/* MODAL VISOR PDF */}
      {modalPdfAbierto && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border-4 border-slate-800 max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden">
            
            <div style={{ backgroundColor: '#0f172a' }} className="p-4 text-white flex justify-between items-center">
              <h3 className="text-xs font-black uppercase text-white flex items-center gap-2">
                📄 Previsualizador Documental • {tituloPdfModal}
              </h3>
              <button 
                onClick={() => setModalPdfAbierto(false)}
                className="bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center font-black text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 bg-slate-100 p-4 flex items-center justify-center">
              <div className="bg-white w-full h-full rounded-2xl border-2 border-slate-300 p-8 shadow-inner overflow-y-auto space-y-6">
                <div className="border-b-4 border-slate-800 pb-4 text-center space-y-1">
                  <h4 className="font-black text-base text-slate-900 uppercase">CUERPO DE BOMBEROS EL EMPALME</h4>
                  <p className="text-xs font-bold text-slate-600 uppercase">{tituloPdfModal}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Vista Oficial de Documento Electrónico</p>
                </div>

                <div className="space-y-4 text-xs text-slate-800">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-900 uppercase">Estado del Registro: <span className="text-emerald-700 font-black">VALIDADO / OFICIAL</span></p>
                    <p className="text-slate-500 font-semibold mt-1">Este documento ha sido generado por el Sistema de Control Operativo y visualizado sin descarga directa conforme a la norma institucional.</p>
                  </div>

                  <div className="h-64 bg-slate-50 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 font-bold text-xs uppercase gap-2">
                    <span className="text-4xl">📄</span>
                    <span>[ Previsualización de PDF Integrada ]</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-100 border-t border-slate-300 flex justify-end">
              <button 
                onClick={() => setModalPdfAbierto(false)}
                style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
                className="px-5 py-2.5 rounded-xl text-xs uppercase cursor-pointer"
              >
                Cerrar Previsualización
              </button>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}