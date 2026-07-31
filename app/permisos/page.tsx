"use client";
import { useState, useEffect } from 'react';
import { jsPDF } from "jspdf";

export default function SolicitudPermisoPage() {
  const [guardiaActiva, setGuardiaActiva] = useState("GUARDIA 1");
  const [enviadoExitoso, setEnviadoExitoso] = useState(false);

  // Campos del Encabezado
  const [estacion, setEstacion] = useState("BASE CENTRAL");
  const [fecha, setFecha] = useState("");

  // Datos del Servidor
  const [nombres, setNombres] = useState("");
  const [cargo, setCargo] = useState("");
  const [cedula, setCedula] = useState("");

  // Motivo de la Salida (Actualizado con los motivos oficiales)
  const [motivo, setMotivo] = useState("PERMISO - ATENCIÓN MEDICA");
  const [detalleMotivo, setDetalleMotivo] = useState("");

  // Tiempos
  const [horaSalida, setHoraSalida] = useState("");
  const [horaRetorno, setHoraRetorno] = useState("");

  // Opciones de Salida
  const [salidaDefinitiva, setSalidaDefinitiva] = useState(false);
  const [especifiqueSalida, setEspecifiqueSalida] = useState("");

  const [dejaraReemplazo, setDejaraReemplazo] = useState(false);
  const [nombreReemplazo, setNombreReemplazo] = useState("");

  // Observaciones y Respaldo
  const [observaciones, setObservaciones] = useState("");
  const [respaldoDocumental, setRespaldoDocumental] = useState("");

  // LISTA DE MOTIVOS OFICIALES DE LA IMAGEN
  const opcionesMotivos = [
    "PERMISO - ESTUDIOS REGULARES",
    "PERMISO - ATENCIÓN MEDICA",
    "PERMISO - CUIDADO DEL RECIEN NACIDO",
    "PERMISO - REPRESENTACIÓN DE UNA ASOCIACIÓN LABORAL",
    "PERMISO - CUIDADO DE FAMILIARES CON DISCAPACIDADES",
    "PERMISO - MATRICULACIÓN DE HIJOS O HIJAS",
    "PERMISO - PARTICULAR IMPUTABLE A VACACIONES",
    "PERMISO - VACACIONES",
    "ASUNTO OFICIAL"
  ];

  useEffect(() => {
    const date = new Date();
    setFecha(date.toISOString().split('T')[0]);

    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    if (guardiaGuardada) {
      setGuardiaActiva(guardiaGuardada);
    }
  }, []);

 const enviarSolicitud = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviadoExitoso(true);

    const doc = new jsPDF();

    doc.setFillColor(126, 34, 206);
    doc.rect(0, 0, 210, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text("REGISTRO FORMAL DE AUTORIZACIÓN DE SALIDA EN TURNO", 12, 16);
    doc.setFontSize(9);
    doc.text("CUERPO DE BOMBEROS EL EMPALME", 12, 24);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    let y = 44;

    const filaBold = (label: string, valor: string) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${label}:`, 15, y);
      doc.setFont("helvetica", "normal");
      doc.text(`${valor || "----------------------------------------"}`, 65, y);
      y += 7;
    };

    filaBold("ESTACIÓN / COMPAÑÍA", estacion);
    filaBold("FECHA", fecha);
    filaBold("GUARDIA", guardiaActiva);

    y += 2;
    doc.setLineWidth(0.3);
    doc.line(15, y, 195, y);
    y += 7;

    doc.setFont("helvetica", "bold");
    doc.text("DATOS DEL SERVIDOR", 15, y);
    y += 7;
    filaBold("NOMBRES Y APELLIDOS", nombres);
    filaBold("CARGO / GRADO", cargo);
    filaBold("NÚMERO DE CÉDULA", cedula);

    y += 2;
    doc.line(15, y, 195, y);
    y += 7;

    doc.setFont("helvetica", "bold");
    doc.text("MOTIVO DE LA SALIDA", 15, y);
    y += 7;
    
    let motivoTexto = motivo;
    if (detalleMotivo) {
      motivoTexto += ` (${detalleMotivo})`;
    }
    filaBold("OPCIÓN SELECCIONADA", motivoTexto);

    y += 2;
    doc.line(15, y, 195, y);
    y += 7;

    doc.setFont("helvetica", "bold");
    doc.text("TIEMPOS ESTIMADOS", 15, y);
    y += 7;
    filaBold("HORA DE SALIDA", horaSalida || "--:--");
    filaBold("HORA ESTIMADA DE RETORNO", horaRetorno || "--:--");

    y += 2;
    doc.line(15, y, 195, y);
    y += 7;

    doc.setFont("helvetica", "bold");
    doc.text("CONDICIONES DE SALIDA Y REEMPLAZO", 15, y);
    y += 7;

    filaBold("SALIDA DEFINITIVA DEL TURNO", salidaDefinitiva ? "SÍ" : "NO");
    if (salidaDefinitiva) {
      filaBold("ESPECIFIQUE RAZÓN", especifiqueSalida);
    }

    filaBold("DEJA REEMPLAZO", dejaraReemplazo ? "SÍ" : "NO");
    if (dejaraReemplazo) {
      filaBold("BOMBERO DE REEMPLAZO", nombreReemplazo);
    }

    y += 2;
    doc.line(15, y, 195, y);
    y += 7;

    doc.setFont("helvetica", "bold");
    doc.text("OBSERVACIONES ADICIONALES", 15, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    const lineasObs = doc.splitTextToSize(observaciones || "Ninguna.", 180);
    doc.text(lineasObs, 15, y);
    y += (lineasObs.length * 5) + 6;

    doc.setFont("helvetica", "bold");
    doc.text("RESPALDO DOCUMENTAL", 15, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.text(respaldoDocumental || "No adjunta / No aplica.", 15, y);
    
    // POSICIÓN DE FIRMAS
    y += 25;

    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.5);
    
    // FIRMA 1: SOLICITANTE
    doc.line(20, y, 90, y);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text(nombres ? nombres.toUpperCase() : "NOMBRE DEL BOMBERO", 55, y + 5, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.text("SOLICITANTE", 55, y + 9, { align: "center" });

    // FIRMA 2: JEFE DE GUARDIA
    doc.line(120, y, 190, y);
    doc.setFont("helvetica", "bold");
    doc.text("SBTE. VICENTE ESPINOZA CONFORME", 155, y + 5, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.text("JEFE DE GUARDIA", 155, y + 9, { align: "center" });

    doc.save(`Permiso_${cedula || 'Servidor'}_${guardiaActiva.replace(" ", "_")}.pdf`);
  };

  // ESTILOS INLINE DE ALTO CONTRASTE
  const estiloLabel = { color: '#0f172a', fontWeight: '900', fontSize: '11px', textTransform: 'uppercase' as const };
  const estiloInput = { color: '#000000', backgroundColor: '#ffffff', borderColor: '#94a3b8', borderWidth: '2px', fontWeight: 'bold' };
  const estiloTituloSeccion = { color: '#581c87', fontWeight: '900', fontSize: '13px', textTransform: 'uppercase' as const };

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* ENCABEZADO CON ESTILOS INLINE BLINDADOS */}
        <header 
          style={{ backgroundColor: '#581c87', color: '#ffffff' }}
          className="p-6 rounded-t-3xl shadow-lg flex justify-between items-center"
        >
          <div>
            <div 
              style={{ backgroundColor: '#facc15', color: '#3b0764', fontWeight: '900' }}
              className="inline-block text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2"
            >
              🛡️ {guardiaActiva}
            </div>
            <h1 
              style={{ color: '#ffffff', fontWeight: '900', fontSize: '20px' }} 
              className="uppercase tracking-tight"
            >
              Anexo 8: Autorización de Salida en Turno
            </h1>
            <p 
              style={{ color: '#e9d5ff', fontWeight: '700', fontSize: '12px' }} 
              className="uppercase tracking-widest mt-1"
            >
              Registro Formal de Salida
            </p>
          </div>
          <span className="text-4xl">🎫</span>
        </header>

        <form onSubmit={enviarSolicitud} className="bg-white p-6 md:p-8 rounded-b-3xl shadow-xl space-y-8 border-2 border-slate-300">
          
          {/* SECCIÓN 1: DATOS DE CABECERA */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b-2 border-slate-200 pb-6">
            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Estación / Compañía</label>
              <select 
                value={estacion} 
                onChange={(e) => setEstacion(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl outline-none text-sm"
              >
                <option value="BASE CENTRAL">BASE CENTRAL</option>
                <option value="BASE SAN BASILIO">BASE SAN BASILIO</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Fecha</label>
              <input 
                type="date" 
                value={fecha} 
                onChange={(e) => setFecha(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl outline-none text-sm" 
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Guardia Responsable</label>
              <input 
                type="text" 
                value={guardiaActiva} 
                readOnly 
                style={{ color: '#581c87', backgroundColor: '#f1f5f9', borderColor: '#cbd5e1', borderWidth: '2px', fontWeight: '900' }}
                className="p-3 rounded-xl outline-none text-sm" 
              />
            </div>
          </section>

          {/* SECCIÓN 2: DATOS DEL SERVIDOR */}
          <section className="space-y-4 border-b-2 border-slate-200 pb-6">
            <h2 style={estiloTituloSeccion} className="border-l-4 border-purple-700 pl-2">Datos del Servidor</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Nombres y Apellidos</label>
                <input 
                  type="text" 
                  value={nombres} 
                  onChange={(e) => setNombres(e.target.value)} 
                  placeholder="Ej: Bombero Juan Pérez" 
                  required
                  style={estiloInput}
                  className="p-3 rounded-xl text-sm outline-none placeholder:text-slate-400" 
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Cargo / Grado</label>
                <input 
                  type="text" 
                  value={cargo} 
                  onChange={(e) => setCargo(e.target.value)} 
                  placeholder="Ej: Cabo / Bombero Operativo" 
                  required
                  style={estiloInput}
                  className="p-3 rounded-xl text-sm outline-none placeholder:text-slate-400" 
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Número de Cédula</label>
                <input 
                  type="text" 
                  value={cedula} 
                  onChange={(e) => setCedula(e.target.value)} 
                  placeholder="Ej: 0912345678" 
                  required
                  style={estiloInput}
                  className="p-3 rounded-xl text-sm outline-none placeholder:text-slate-400" 
                />
              </div>
            </div>
          </section>

          {/* SECCIÓN 3: MOTIVO DE LA SALIDA (OPCIONES REGLAMENTARIAS) */}
          <section className="space-y-4 border-b-2 border-slate-200 pb-6">
            <h2 style={estiloTituloSeccion} className="border-l-4 border-purple-700 pl-2">Motivo de la Salida (Marcar una opción)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {opcionesMotivos.map((opcion, idx) => (
                <label 
                  key={idx} 
                  style={{
                    backgroundColor: motivo === opcion ? '#f3e8ff' : '#ffffff',
                    borderColor: motivo === opcion ? '#7e22ce' : '#cbd5e1',
                    borderWidth: '2px',
                  }}
                  className="p-3.5 rounded-xl cursor-pointer flex items-center gap-3 transition-all"
                >
                  <input 
                    type="radio" 
                    name="motivo" 
                    value={opcion} 
                    checked={motivo === opcion} 
                    onChange={(e) => setMotivo(e.target.value)} 
                    className="accent-purple-800 w-4 h-4" 
                  />
                  <span style={{ color: '#000000', fontWeight: '900', fontSize: '12px' }}>{opcion}</span>
                </label>
              ))}
            </div>

            {(motivo.includes("especifique") || motivo.includes("detalle")) && (
              <div className="flex flex-col gap-1.5 pt-2">
                <label style={estiloLabel}>Detalle / Especificación del motivo</label>
                <input 
                  type="text" 
                  value={detalleMotivo} 
                  onChange={(e) => setDetalleMotivo(e.target.value)} 
                  placeholder="Escriba el detalle aquí..." 
                  required
                  style={estiloInput}
                  className="p-3 rounded-xl text-sm outline-none placeholder:text-slate-400" 
                />
              </div>
            )}
          </section>

          {/* SECCIÓN 4: HORARIOS Y REEMPLAZO */}
          <section className="space-y-6 border-b-2 border-slate-200 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Hora de Salida</label>
                <input 
                  type="time" 
                  value={horaSalida} 
                  onChange={(e) => setHoraSalida(e.target.value)} 
                  required
                  style={estiloInput}
                  className="p-3 rounded-xl text-sm outline-none" 
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Hora Estimada de Retorno</label>
                <input 
                  type="time" 
                  value={horaRetorno} 
                  onChange={(e) => setHoraRetorno(e.target.value)} 
                  required
                  style={estiloInput}
                  className="p-3 rounded-xl text-sm outline-none" 
                />
              </div>
            </div>

            {/* Checkbox Salida Definitiva */}
            <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-300 space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={salidaDefinitiva} 
                  onChange={(e) => setSalidaDefinitiva(e.target.checked)} 
                  className="w-5 h-5 accent-purple-800" 
                />
                <span style={{ color: '#000000', fontWeight: '900', fontSize: '12px', textTransform: 'uppercase' }}>
                  El bombero no regresará al turno (salida definitiva del turno)
                </span>
              </label>
              {salidaDefinitiva && (
                <input 
                  type="text" 
                  value={especifiqueSalida} 
                  onChange={(e) => setEspecifiqueSalida(e.target.value)} 
                  placeholder="Especifique razón de salida definitiva..." 
                  required
                  style={estiloInput}
                  className="w-full p-3 rounded-xl text-xs outline-none placeholder:text-slate-400" 
                />
              )}
            </div>

            {/* Checkbox Reemplazo */}
            <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-300 space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={dejaraReemplazo} 
                  onChange={(e) => setDejaraReemplazo(e.target.checked)} 
                  className="w-5 h-5 accent-purple-800" 
                />
                <span style={{ color: '#000000', fontWeight: '900', fontSize: '12px', textTransform: 'uppercase' }}>
                  El bombero dejará reemplazo
                </span>
              </label>
              {dejaraReemplazo && (
                <input 
                  type="text" 
                  value={nombreReemplazo} 
                  onChange={(e) => setNombreReemplazo(e.target.value)} 
                  placeholder="Nombre completo del bombero de reemplazo..." 
                  required
                  style={{ ...estiloInput, color: '#581c87' }}
                  className="w-full p-3 rounded-xl text-xs outline-none placeholder:text-slate-400" 
                />
              )}
            </div>
          </section>

          {/* SECCIÓN 5: OBSERVACIONES Y RESPALDO DOCUMENTAL */}
          <section className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Observaciones Adicionales (opcional)</label>
              <textarea 
                value={observaciones} 
                onChange={(e) => setObservaciones(e.target.value)} 
                placeholder="Novedades o notas adicionales..." 
                style={estiloInput}
                className="w-full p-3 rounded-xl text-sm h-24 outline-none placeholder:text-slate-400"
              ></textarea>
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Respaldo Documental (si aplica)</label>
              <input 
                type="text" 
                value={respaldoDocumental} 
                onChange={(e) => setRespaldoDocumental(e.target.value)} 
                placeholder="Ej: Certificado médico, citatorio judicial, etc." 
                style={estiloInput}
                className="p-3 rounded-xl text-sm outline-none placeholder:text-slate-400" 
              />
            </div>
          </section>

          {/* NOTIFICACIÓN DE ÉXITO */}
          {enviadoExitoso && (
            <div className="bg-emerald-100 border-2 border-emerald-600 p-4 rounded-2xl flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p style={{ color: '#064e3b', fontWeight: '900', fontSize: '13px', textTransform: 'uppercase' }}>
                  Solicitud de Permiso Enviada y Descargada
                </p>
                <p style={{ color: '#047857', fontWeight: '700', fontSize: '11px', textTransform: 'uppercase' }}>
                  Registrado bajo el control de la {guardiaActiva}
                </p>
              </div>
            </div>
          )}

          {/* BOTÓN ÚNICO DE ENVIAR */}
          <div className="pt-4">
            <button 
              type="submit" 
              style={{ backgroundColor: '#6b21a8', color: '#ffffff', fontWeight: '900' }}
              className="w-full py-5 rounded-2xl text-xl shadow-2xl hover:bg-purple-900 active:scale-95 transition-all uppercase tracking-wide flex items-center justify-center gap-3"
            >
              <span>🚀</span> Enviar Solicitud ({guardiaActiva})
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}