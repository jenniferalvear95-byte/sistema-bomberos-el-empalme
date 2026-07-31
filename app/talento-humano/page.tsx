"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import ControlIndicadores from './ControlIndicadores';

export default function TalentoHumanoPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [errorLogin, setErrorLogin] = useState("");

  // Pestaña activa: se añade la opción 'indicadores'
  const [tabActivo, setTabActivo] = useState<'notificaciones' | 'auditoria' | 'partes' | 'permisos' | 'informes' | 'indicadores'>('notificaciones');
  
  // Filtros de búsqueda
  const [busquedaFecha, setBusquedaFecha] = useState("");
  const [busquedaTexto, setBusquedaTexto] = useState("");

  // COMPROBACIÓN AUTOMÁTICA DE SESIÓN PERMANENTE
  useEffect(() => {
    const sesionTH = localStorage.getItem("sesionTH");
    if (sesionTH === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  // Lista simulada de notificaciones / alertas recibidas
  const [notificaciones] = useState([
    {
      id: "NOT-001",
      tipo: "PERMISO",
      titulo: "Nueva Solicitud de Permiso (Anexo 8)",
      detalle: "Cabo Juan Pérez solicita permiso de salida por cita médica (09:00 - 11:00).",
      fecha: "Hace 15 min",
      guardia: "GUARDIA 1",
      estado: "PENDIENTE",
      accionTab: "permisos" as const
    },
    {
      id: "NOT-002",
      tipo: "INFORME",
      titulo: "Informe de Guardia Recibido",
      detalle: "El Jefe de la Guardia 1 ha enviado la calificación de tropa (8/8) y estado de unidades.",
      fecha: "Hace 1 hora",
      guardia: "GUARDIA 1",
      estado: "NUEVO",
      accionTab: "informes" as const
    },
    {
      id: "NOT-003",
      tipo: "PARTE",
      titulo: "Nuevo Parte de Emergencia Atendido",
      detalle: "Registro PARTE-2026-001: Incendio Estructural en Av. Guayaquil.",
      fecha: "Hace 2 horas",
      guardia: "GUARDIA 1",
      estado: "LEÍDO",
      accionTab: "partes" as const
    }
  ]);

  // Historial simulado de auditorías
  const [historialAuditorias] = useState([
    {
      id: "AUD-2026-001",
      fechaAudit: "2026-07-20",
      guardia: "GUARDIA 1",
      responsable: "Ing. Talento Humano",
      cumplimiento: "7/7 Ítems Cumplidos",
      estado: "CONFORME"
    },
    {
      id: "AUD-2026-002",
      fechaAudit: "2026-07-19",
      guardia: "GUARDIA 2",
      responsable: "Lic. Control Calidad",
      cumplimiento: "6/7 Ítems Cumplidos",
      estado: "CON NOVEDADES"
    }
  ]);

  // MANEJO DE LOGIN CON PERSISTENCIA
  const manejarLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usuario.trim().toLowerCase() === "th" && password === "1234") {
      localStorage.setItem("sesionTH", "true");
      setIsAuthenticated(true);
      setErrorLogin("");
    } else {
      setErrorLogin("Credenciales incorrectas (Prueba: usuario 'th' / clave '1234')");
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem("sesionTH");
    setIsAuthenticated(false);
  };

  // ESTILOS EN LÍNEA DE ALTO CONTRASTE
  const estiloCard = { backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderWidth: '2px' };
  const estiloTituloPrincipal = { color: '#0f172a', fontWeight: '900', fontSize: '18px' };
  const estiloSubtitulo = { color: '#334155', fontWeight: '800', fontSize: '12px' };
  const estiloInputLegible = { 
    color: '#000000', 
    backgroundColor: '#ffffff', 
    borderColor: '#475569', 
    borderWidth: '2px', 
    fontWeight: '800',
    fontSize: '13px'
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-slate-200 flex items-center justify-center p-4 font-sans">
        <div style={estiloCard} className="w-full max-w-md p-8 rounded-3xl shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <span className="text-5xl block">📋</span>
            <h1 style={estiloTituloPrincipal} className="text-2xl uppercase tracking-tight">Talento Humano</h1>
            <p style={estiloSubtitulo} className="uppercase tracking-widest">Cuerpo de Bomberos El Empalme</p>
          </div>

          <form onSubmit={manejarLogin} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label style={{ color: '#0f172a', fontWeight: '900', fontSize: '11px' }} className="uppercase">Usuario</label>
              <input 
                type="text" 
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ingrese usuario de TH..."
                style={estiloInputLegible}
                className="p-3 rounded-xl outline-none placeholder:text-slate-400"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={{ color: '#0f172a', fontWeight: '900', fontSize: '11px' }} className="uppercase">Contraseña</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={estiloInputLegible}
                className="p-3 rounded-xl outline-none placeholder:text-slate-400"
                required
              />
            </div>

            {errorLogin && (
              <div style={{ backgroundColor: '#fee2e2', borderColor: '#ef4444', color: '#991b1b' }} className="border-2 p-3 rounded-xl text-xs font-bold text-center">
                {errorLogin}
              </div>
            )}

            <button 
              type="submit" 
              style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
              className="w-full py-4 rounded-xl text-lg shadow-xl hover:bg-red-700 active:scale-95 transition-all uppercase tracking-wide"
            >
              Ingresar al Portal
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link href="/" style={estiloSubtitulo} className="hover:underline uppercase tracking-widest">
              ⬅ Volver a Inicio
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Conteo de notificaciones pendientes
  const numPendientes = notificaciones.filter(n => n.estado !== 'LEÍDO').length;

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* ENCABEZADO */}
        <header style={{ backgroundColor: '#1e293b', color: '#ffffff' }} className="p-6 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl">👥</span>
            <div>
              <h1 style={{ color: '#ffffff', fontWeight: '900', fontSize: '22px' }} className="uppercase tracking-tight">Portal de Talento Humano</h1>
              <p style={{ color: '#cbd5e1', fontWeight: '700', fontSize: '12px' }} className="uppercase tracking-widest">Supervisión, Auditoría y Control Operativo</p>
            </div>
          </div>
          <button 
            onClick={cerrarSesion}
            style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
            className="px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-red-700 active:scale-95 transition-all"
          >
            🔒 Cerrar Sesión
          </button>
        </header>

        {/* BARRA DE NAVEGACIÓN ADAPTADA A 6 BOTONES */}
        <nav className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <button 
            onClick={() => setTabActivo('notificaciones')}
            style={{
              backgroundColor: tabActivo === 'notificaciones' ? '#d97706' : '#ffffff',
              color: tabActivo === 'notificaciones' ? '#ffffff' : '#0f172a',
              borderColor: tabActivo === 'notificaciones' ? '#b45309' : '#cbd5e1',
              borderWidth: '2px',
              fontWeight: '900'
            }}
            className="p-3 rounded-2xl text-xs uppercase tracking-wider shadow-md transition-all flex flex-col items-center justify-center gap-1.5 h-20"
          >
            <div className="relative">
              <span className="text-xl">🔔</span>
              {numPendientes > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[9px] font-black px-1.5 rounded-full animate-pulse">
                  {numPendientes}
                </span>
              )}
            </div>
            <span className="text-[11px]">Novedades</span>
          </button>

          <button 
            onClick={() => setTabActivo('indicadores')}
            style={{
              backgroundColor: tabActivo === 'indicadores' ? '#0d9488' : '#ffffff',
              color: tabActivo === 'indicadores' ? '#ffffff' : '#0f172a',
              borderColor: tabActivo === 'indicadores' ? '#0f766e' : '#cbd5e1',
              borderWidth: '2px',
              fontWeight: '900'
            }}
            className="p-3 rounded-2xl text-xs uppercase tracking-wider shadow-md transition-all flex flex-col items-center justify-center gap-1.5 h-20"
          >
            <span className="text-xl">📊</span>
            <span className="text-[11px]">Indicadores</span>
          </button>

          <button 
            onClick={() => setTabActivo('auditoria')}
            style={{
              backgroundColor: tabActivo === 'auditoria' ? '#15803d' : '#ffffff',
              color: tabActivo === 'auditoria' ? '#ffffff' : '#0f172a',
              borderColor: tabActivo === 'auditoria' ? '#166534' : '#cbd5e1',
              borderWidth: '2px',
              fontWeight: '900'
            }}
            className="p-3 rounded-2xl text-xs uppercase tracking-wider shadow-md transition-all flex flex-col items-center justify-center gap-1.5 h-20"
          >
            <span className="text-xl">🛡️</span>
            <span className="text-[11px]">Auditoría</span>
          </button>

          <button 
            onClick={() => setTabActivo('partes')}
            style={{
              backgroundColor: tabActivo === 'partes' ? '#dc2626' : '#ffffff',
              color: tabActivo === 'partes' ? '#ffffff' : '#0f172a',
              borderColor: tabActivo === 'partes' ? '#b91c1c' : '#cbd5e1',
              borderWidth: '2px',
              fontWeight: '900'
            }}
            className="p-3 rounded-2xl text-xs uppercase tracking-wider shadow-md transition-all flex flex-col items-center justify-center gap-1.5 h-20"
          >
            <span className="text-xl">🚒</span>
            <span className="text-[11px]">Partes</span>
          </button>

          <button 
            onClick={() => setTabActivo('permisos')}
            style={{
              backgroundColor: tabActivo === 'permisos' ? '#6b21a8' : '#ffffff',
              color: tabActivo === 'permisos' ? '#ffffff' : '#0f172a',
              borderColor: tabActivo === 'permisos' ? '#581c87' : '#cbd5e1',
              borderWidth: '2px',
              fontWeight: '900'
            }}
            className="p-3 rounded-2xl text-xs uppercase tracking-wider shadow-md transition-all flex flex-col items-center justify-center gap-1.5 h-20"
          >
            <span className="text-xl">🎫</span>
            <span className="text-[11px]">Permisos</span>
          </button>

          <button 
            onClick={() => setTabActivo('informes')}
            style={{
              backgroundColor: tabActivo === 'informes' ? '#0369a1' : '#ffffff',
              color: tabActivo === 'informes' ? '#ffffff' : '#0f172a',
              borderColor: tabActivo === 'informes' ? '#075985' : '#cbd5e1',
              borderWidth: '2px',
              fontWeight: '900'
            }}
            className="p-3 rounded-2xl text-xs uppercase tracking-wider shadow-md transition-all flex flex-col items-center justify-center gap-1.5 h-20"
          >
            <span className="text-xl">📋</span>
            <span className="text-[11px]">Informes</span>
          </button>
        </nav>

        {/* CONTENIDO PRINCIPAL */}
        <div style={estiloCard} className="p-6 md:p-8 rounded-3xl shadow-xl space-y-6">
          
          {/* 0. SECCIÓN DE INDICADORES MENSUALES */}
          {tabActivo === 'indicadores' && (
            <ControlIndicadores />
          )}

          {/* 1. SECCIÓN DE NOVEDADES Y NOTIFICACIONES */}
          {tabActivo === 'notificaciones' && (
            <div className="space-y-6">
              <div className="border-b-2 border-slate-200 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h2 style={estiloTituloPrincipal} className="uppercase flex items-center gap-2">
                    <span>🔔 Panel de Novedades y Notificaciones</span>
                  </h2>
                  <p style={estiloSubtitulo}>Alertas recientes registradas por los Jefes de Guardia en turno</p>
                </div>
                <span style={{ backgroundColor: '#fef3c7', color: '#78350f', fontWeight: '900' }} className="text-xs px-3 py-1.5 rounded-full uppercase">
                  ⚡ {numPendientes} Pendientes de Atención
                </span>
              </div>

              {/* MÉTRICAS / TARJETAS RÁPIDAS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div style={{ backgroundColor: '#f3e8ff', borderColor: '#c084fc' }} className="p-4 rounded-2xl border-2 flex items-center justify-between">
                  <div>
                    <span style={{ color: '#581c87', fontWeight: '900' }} className="text-2xl block">1</span>
                    <span style={{ color: '#3b0764', fontWeight: '800' }} className="text-xs uppercase">Permiso Pendiente</span>
                  </div>
                  <span className="text-3xl">🎫</span>
                </div>

                <div style={{ backgroundColor: '#e0f2fe', borderColor: '#38bdf8' }} className="p-4 rounded-2xl border-2 flex items-center justify-between">
                  <div>
                    <span style={{ color: '#0369a1', fontWeight: '900' }} className="text-2xl block">1</span>
                    <span style={{ color: '#0c4a6e', fontWeight: '800' }} className="text-xs uppercase">Informe Recibido</span>
                  </div>
                  <span className="text-3xl">📋</span>
                </div>

                <div style={{ backgroundColor: '#fee2e2', borderColor: '#f87171' }} className="p-4 rounded-2xl border-2 flex items-center justify-between">
                  <div>
                    <span style={{ color: '#b91c1c', fontWeight: '900' }} className="text-2xl block">2</span>
                    <span style={{ color: '#450a0a', fontWeight: '800' }} className="text-xs uppercase">Partes del Día</span>
                  </div>
                  <span className="text-3xl">🚒</span>
                </div>
              </div>

              {/* LISTA DE NOTIFICACIONES */}
              <div className="space-y-3 pt-2">
                <h3 style={estiloTituloPrincipal} className="text-sm uppercase">Bandeja de Entrada Reciente</h3>

                {notificaciones.map((notif) => (
                  <div 
                    key={notif.id} 
                    style={{ 
                      backgroundColor: notif.estado === 'PENDIENTE' ? '#fffbe1' : '#f8fafc', 
                      borderColor: notif.estado === 'PENDIENTE' ? '#f59e0b' : '#cbd5e1', 
                      borderWidth: '2px' 
                    }} 
                    className="p-5 rounded-2xl flex flex-col md:flex-row justify-between md:items-center gap-4 transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span style={{
                          backgroundColor: notif.estado === 'PENDIENTE' ? '#dc2626' : notif.estado === 'NUEVO' ? '#0284c7' : '#64748b',
                          color: '#ffffff',
                          fontWeight: '900',
                          fontSize: '10px'
                        }} className="px-2.5 py-0.5 rounded uppercase tracking-wider">
                          {notif.estado}
                        </span>

                        <span style={{ backgroundColor: '#f3e8ff', color: '#581c87', fontWeight: '900', fontSize: '10px' }} className="px-2.5 py-0.5 rounded uppercase">
                          {notif.guardia}
                        </span>

                        <span style={{ color: '#475569', fontWeight: '700', fontSize: '11px' }}>
                          • {notif.fecha}
                        </span>
                      </div>

                      <h4 style={{ color: '#0f172a', fontWeight: '900', fontSize: '14px' }}>
                        {notif.titulo}
                      </h4>

                      <p style={{ color: '#334155', fontWeight: '700', fontSize: '12px' }}>
                        {notif.detalle}
                      </p>
                    </div>

                    <button 
                      onClick={() => setTabActivo(notif.accionTab)}
                      style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
                      className="px-5 py-3 rounded-xl text-xs uppercase tracking-wider hover:bg-slate-800 active:scale-95 transition-all whitespace-nowrap self-start md:self-center"
                    >
                      🔍 Atender / Ver
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. SECCIÓN DE AUDITORÍA */}
          {tabActivo === 'auditoria' && (
            <div className="space-y-8">
              <div className="border-b-2 border-slate-200 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h2 style={estiloTituloPrincipal} className="uppercase">Auditoría y Control de Calidad</h2>
                  <p style={estiloSubtitulo}>Supervisión e inspección in situ del cumplimiento de guardia</p>
                </div>
                <span style={{ backgroundColor: '#dcfce7', color: '#14532d', fontWeight: '900' }} className="text-xs px-3 py-1 rounded-full uppercase">
                  🛡️ Control In Situ
                </span>
              </div>

              <div style={{ backgroundColor: '#0f172a', color: '#ffffff' }} className="p-6 md:p-8 rounded-3xl shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <div style={{ backgroundColor: '#facc15', color: '#020617', fontWeight: '900' }} className="inline-block text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                    Formato de Lista de Chequeo In Situ
                  </div>
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">
                    Ejecutar Auditoría de Calidad de Guardia
                  </h3>
                  <p style={{ color: '#cbd5e1', fontWeight: '600', fontSize: '12px' }} className="max-w-xl">
                    Inicie el proceso de evaluación directa en cuartel para verificar asistencia, uniformes, bitácora, equipos EPP, herramientas y estado de las unidades.
                  </p>
                </div>

                <Link 
                  href="/auditoria"
                  style={{ backgroundColor: '#16a34a', color: '#ffffff', fontWeight: '900' }}
                  className="px-8 py-5 rounded-2xl text-base uppercase tracking-wider shadow-xl hover:bg-green-700 active:scale-95 transition-all text-center whitespace-nowrap"
                >
                  📝 Abrir Formulario de Auditoría
                </Link>
              </div>

              <div className="space-y-4 pt-4 border-t-2 border-slate-200">
                <h3 style={estiloTituloPrincipal} className="text-sm uppercase">
                  Historial de Chequeos Realizados
                </h3>

                <div className="space-y-3">
                  {historialAuditorias.map((item) => (
                    <div key={item.id} style={{ backgroundColor: '#f8fafc', borderColor: '#94a3b8', borderWidth: '2px' }} className="p-4 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span style={{ color: '#0f172a', fontWeight: '900', fontSize: '13px' }}>{item.id}</span>
                          <span style={{ backgroundColor: '#f3e8ff', color: '#581c87', fontWeight: '900', fontSize: '11px' }} className="px-2.5 py-0.5 rounded uppercase">{item.guardia}</span>
                        </div>
                        <p style={{ color: '#000000', fontWeight: '800', fontSize: '12px' }} className="mt-1">
                          Responsable: <span style={{ color: '#000000', fontWeight: '900' }}>{item.responsable}</span> &bull; Fecha: <span style={{ color: '#000000', fontWeight: '900' }}>{item.fechaAudit}</span>
                        </p>
                        <p style={{ color: '#334155', fontWeight: '800', fontSize: '12px' }} className="italic mt-0.5">{item.cumplimiento}</p>
                      </div>

                      <span style={{
                        backgroundColor: item.estado === 'CONFORME' ? '#dcfce7' : '#fef3c7',
                        color: item.estado === 'CONFORME' ? '#14532d' : '#78350f',
                        fontWeight: '900',
                        fontSize: '11px'
                      }} className="px-3 py-1.5 rounded-xl uppercase">
                        {item.estado}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. SECCIÓN DE PARTES DE EMERGENCIA */}
          {tabActivo === 'partes' && (
            <div className="space-y-6">
              <div className="border-b-2 border-slate-200 pb-4 flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                  <h2 style={estiloTituloPrincipal} className="uppercase">Partes de Emergencia Atendidos</h2>
                  <p style={estiloSubtitulo}>Registro diario de intervenciones y búsqueda de historial</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex flex-col">
                    <label style={{ color: '#0f172a', fontWeight: '900', fontSize: '10px' }} className="uppercase">Filtrar Fecha</label>
                    <input 
                      type="date" 
                      value={busquedaFecha}
                      onChange={(e) => setBusquedaFecha(e.target.value)}
                      style={estiloInputLegible}
                      className="p-2.5 rounded-xl outline-none"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label style={{ color: '#0f172a', fontWeight: '900', fontSize: '10px' }} className="uppercase">Buscar Término</label>
                    <input 
                      type="text" 
                      value={busquedaTexto}
                      onChange={(e) => setBusquedaTexto(e.target.value)}
                      placeholder="Tipo o N° parte..."
                      style={estiloInputLegible}
                      className="p-2.5 rounded-xl outline-none placeholder:text-slate-500 w-48"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { num: "PARTE-2026-001", tipo: "INCENDIO ESTRUCTURAL", guardia: "GUARDIA 1", fecha: "2026-07-20", hora: "14:30", ubica: "Av. Guayaquil" },
                  { num: "PARTE-2026-002", tipo: "ACCIDENTE DE TRÁNSITO", guardia: "GUARDIA 1", fecha: "2026-07-19", hora: "18:15", ubica: "Vía a Quevedo Km 2" }
                ].map((parte, i) => (
                  <div key={i} style={{ backgroundColor: '#f8fafc', borderColor: '#94a3b8', borderWidth: '2px' }} className="p-4 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span style={{ backgroundColor: '#fee2e2', color: '#991b1b', fontWeight: '900', fontSize: '11px' }} className="px-2.5 py-1 rounded-full uppercase">
                          {parte.tipo}
                        </span>
                        <span style={{ color: '#0f172a', fontWeight: '900', fontSize: '13px' }}>{parte.num}</span>
                      </div>
                      
                      <p style={{ color: '#000000', fontWeight: '800', fontSize: '13px' }} className="mt-1">
                        Fecha: <span style={{ color: '#000000', fontWeight: '900' }}>{parte.fecha}</span> &bull; <span style={{ color: '#000000', fontWeight: '900' }}>{parte.hora}</span> &bull; Ubicación: <span style={{ color: '#000000', fontWeight: '900' }}>{parte.ubica}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span style={{ backgroundColor: '#f3e8ff', color: '#581c87', fontWeight: '900', fontSize: '11px' }} className="px-3 py-1.5 rounded-lg">{parte.guardia}</span>

                      <Link 
                        href="/partes-registrados"
                        style={{ backgroundColor: '#0284c7', color: '#ffffff', fontWeight: '900' }} 
                        className="px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md hover:bg-sky-700 transition-all flex items-center gap-1"
                      >
                        👁️ Ver Parte
                      </Link>

                      <button 
                        style={{ backgroundColor: '#1e293b', color: '#ffffff', fontWeight: '900' }} 
                        className="px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md hover:bg-slate-900 transition-all flex items-center gap-1"
                      >
                        📄 Descargar PDF
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. SECCIÓN DE PERMISOS */}
          {tabActivo === 'permisos' && (
            <div className="space-y-6">
              <div className="border-b-2 border-slate-200 pb-4">
                <h2 style={estiloTituloPrincipal} className="uppercase">Solicitudes de Permiso Recibidas</h2>
                <p style={estiloSubtitulo}>Autorizaciones de salida en turno (Anexo 8)</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: 1, servidor: "Cabo Juan Pérez", motivo: "Cita médica", fecha: "2026-07-20", hora: "09:00 a 11:00", guardia: "GUARDIA 1", estado: "Pendiente" },
                  { id: 2, servidor: "Bombero María Loor", motivo: "Situación familiar", fecha: "2026-07-19", hora: "14:00 - Salida Definitiva", guardia: "GUARDIA 2", estado: "Aprobado" }
                ].map((permiso) => (
                  <div key={permiso.id} style={{ backgroundColor: '#f8fafc', borderColor: '#94a3b8', borderWidth: '2px' }} className="p-4 rounded-2xl flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span style={{ color: '#0f172a', fontWeight: '900', fontSize: '14px' }}>{permiso.servidor}</span>
                        <span style={{ backgroundColor: '#f3e8ff', color: '#581c87', fontWeight: '900', fontSize: '10px' }} className="px-2 py-0.5 rounded uppercase">{permiso.guardia}</span>
                      </div>
                      <p style={{ color: '#000000', fontWeight: '800', fontSize: '12px' }}>
                        Fecha: <span style={{ color: '#000000', fontWeight: '900' }}>{permiso.fecha}</span> &bull; Motivo: {permiso.motivo} &bull; Horario: {permiso.hora}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span style={{
                        backgroundColor: permiso.estado === 'Aprobado' ? '#dcfce7' : '#fef3c7',
                        color: permiso.estado === 'Aprobado' ? '#14532d' : '#78350f',
                        fontWeight: '900',
                        fontSize: '11px'
                      }} className="px-3 py-1 rounded-xl uppercase">{permiso.estado}</span>
                      <button style={{ backgroundColor: '#15803d', color: '#ffffff', fontWeight: '900' }} className="px-3 py-2 rounded-xl text-xs uppercase">✓ Aprobar</button>
                      <button style={{ backgroundColor: '#1e293b', color: '#ffffff', fontWeight: '900' }} className="px-3 py-2 rounded-xl text-xs uppercase">👁️ Ver</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. SECCIÓN DE INFORMES */}
          {tabActivo === 'informes' && (
            <div className="space-y-6">
              <div className="border-b-2 border-slate-200 pb-4">
                <h2 style={estiloTituloPrincipal} className="uppercase">Informes Enviados por los Jefes de Guardia</h2>
                <p style={estiloSubtitulo}>Evaluaciones de tropa, unidades y novedades del turno</p>
              </div>

              <div className="space-y-3">
                {[
                  { fecha: "2026-07-20", guardia: "GUARDIA 1", tropa: "8/8 Eval.", unidades: "12/12 Operativas", estado: "Recibido" },
                  { fecha: "2026-07-19", guardia: "GUARDIA 3", tropa: "8/8 Eval.", unidades: "11/12 Operativas", estado: "Recibido" }
                ].map((inf, idx) => (
                  <div key={idx} style={{ backgroundColor: '#f8fafc', borderColor: '#94a3b8', borderWidth: '2px' }} className="p-4 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                    <div>
                      <span style={{ color: '#0f172a', fontWeight: '900', fontSize: '14px' }} className="block">Informe de {inf.guardia}</span>
                      <p style={{ color: '#000000', fontWeight: '800', fontSize: '12px' }} className="mt-0.5">
                        Fecha: <span style={{ color: '#000000', fontWeight: '900' }}>{inf.fecha}</span> &bull; Tropa: {inf.tropa} &bull; Unidades: {inf.unidades}
                      </p>
                    </div>

                    <button style={{ backgroundColor: '#0369a1', color: '#ffffff', fontWeight: '900' }} className="px-4 py-2.5 rounded-xl text-xs uppercase">📄 Descargar Informe PDF</button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}