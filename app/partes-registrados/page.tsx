"use client";
import { useState, useMemo } from 'react';
import { jsPDF } from "jspdf";
import autoTable from 'jspdf-autotable';

interface ParteOperativo {
  id: string;
  numeroParte: string;
  tipoEmergencia: string;
  fecha: string;
  hora: string;
  ubicacion: string;
  jefeGuardia: string;
  guardia: string;
  personalAsistente: string;
  unidades: string;
  novedades: string;
}

export default function HistorialPartesRegistradosPage() {
  const [partes] = useState<ParteOperativo[]>([
    {
      id: "PARTE-001",
      numeroParte: "PARTE-2026-089",
      tipoEmergencia: "INCENDIO ESTRUCTURAL",
      fecha: "2026-07-30",
      hora: "14:30",
      ubicacion: "Av. Guayaquil y Calle 10 de Agosto",
      jefeGuardia: "SBTE. VICENTE ESPINOZA CONFORME",
      guardia: "GUARDIA 1",
      personalAsistente: "BOM. STEVEN VELIZ MORA, BOM. ERICK VERA PLUAS",
      unidades: "AUTOBOMBA B-1, TANQUERO T-2",
      novedades: "Se sofocó incendio en local comercial. Sin víctimas que lamentar."
    },
    {
      id: "PARTE-002",
      numeroParte: "PARTE-2026-088",
      tipoEmergencia: "ACCIDENTE DE TRÁNSITO",
      fecha: "2026-07-29",
      hora: "21:15",
      ubicacion: "Vía a Quevedo Km 3 - Sector La Central",
      jefeGuardia: "SBTE. VICENTE ESPINOZA CONFORME",
      guardia: "GUARDIA 1",
      personalAsistente: "BOM. STEVEN VELIZ MORA",
      unidades: "AMBULANCIA A-3",
      novedades: "Atención prehospitalaria a conductor de motocicleta."
    },
    {
      id: "PARTE-003",
      numeroParte: "PARTE-2026-087",
      tipoEmergencia: "RESCATE ANIMAL",
      fecha: "2026-07-25",
      hora: "10:00",
      ubicacion: "Sector El Rosario",
      jefeGuardia: "BC. CARLOS MENDOZA",
      guardia: "GUARDIA 2",
      personalAsistente: "BOM. LUIS MACIAS",
      unidades: "RESCATE R-1",
      novedades: "Rescate de felino atrapado en copa de árbol."
    }
  ]);

  const [busquedaGeneral, setBusquedaGeneral] = useState("");
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");
  const [guardiaFiltroInforme, setGuardiaFiltroInforme] = useState("GUARDIA 1");

  const [modalPdfAbierto, setModalPdfAbierto] = useState(false);
  const [parteSeleccionadoModal, setParteSeleccionadoModal] = useState<ParteOperativo | null>(null);

  const partesFiltrados = useMemo(() => {
    return partes.filter((p) => {
      if (fechaDesde && p.fecha < fechaDesde) return false;
      if (fechaHasta && p.fecha > fechaHasta) return false;

      if (busquedaGeneral.trim() !== "") {
        const query = busquedaGeneral.toLowerCase();
        return (
          p.numeroParte.toLowerCase().includes(query) ||
          p.tipoEmergencia.toLowerCase().includes(query) ||
          p.ubicacion.toLowerCase().includes(query) ||
          p.jefeGuardia.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [partes, fechaDesde, fechaHasta, busquedaGeneral]);

  const descargarPdfIndividual = (parte: ParteOperativo) => {
    const doc = new jsPDF();

    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("CUERPO DE BOMBEROS EL EMPALME", 105, 16, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`INFORME DE PARTE OPERATIVO - ${parte.numeroParte}`, 105, 24, { align: "center" });

    autoTable(doc, {
      startY: 45,
      head: [["PARÁMETRO", "DETALLE DEL REGISTRO"]],
      body: [
        ["Número de Parte", parte.numeroParte],
        ["Tipo de Emergencia", parte.tipoEmergencia],
        ["Fecha y Hora", `${parte.fecha} ${parte.hora}`],
        ["Grupo de Guardia", parte.guardia],
        ["Ubicación / Dirección", parte.ubicacion],
        ["Jefe de Guardia Responsable", parte.jefeGuardia],
        ["Personal Operativo Asistente", parte.personalAsistente],
        ["Unidades Intervinientes", parte.unidades],
        ["Novedades / Resumen", parte.novedades]
      ],
      theme: 'grid',
      headStyles: { fillColor: [220, 38, 38], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 9 },
      bodyStyles: { textColor: [0, 0, 0], fontSize: 9 },
      columnStyles: {
        0: { fontStyle: 'bold', cellWidth: 55 },
        1: { cellWidth: 125 }
      }
    });

    // @ts-ignore
    let finalY = doc.lastAutoTable.finalY + 30;

    doc.setLineWidth(0.4);
    doc.line(60, finalY, 150, finalY);
    finalY += 5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(parte.jefeGuardia, 105, finalY, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.text("Jefe de Guardia Elaborador", 105, finalY + 5, { align: "center" });

    doc.save(`${parte.numeroParte}.pdf`);
  };

  const descargarInformePorGuardiaPDF = () => {
    const partesGuardia = partes.filter(p => p.guardia === guardiaFiltroInforme);

    if (partesGuardia.length === 0) {
      alert(`No existen partes registrados para la ${guardiaFiltroInforme}.`);
      return;
    }

    const doc = new jsPDF({ orientation: 'landscape' });

    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 297, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("CUERPO DE BOMBEROS EL EMPALME", 148.5, 16, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`CONSOLIDADO MENSUAL DE PARTES OPERATIVOS - ${guardiaFiltroInforme}`, 148.5, 24, { align: "center" });

    const bodyTabla = partesGuardia.map((p, idx) => [
      (idx + 1).toString(),
      p.numeroParte,
      p.fecha,
      p.hora,
      p.tipoEmergencia,
      p.ubicacion,
      p.jefeGuardia,
      p.unidades,
      p.novedades
    ]);

    autoTable(doc, {
      startY: 42,
      head: [["N.º", "N.º Parte", "Fecha", "Hora", "Tipo Emergencia", "Ubicación", "Jefe de Guardia", "Unidades", "Novedades / Resumen"]],
      body: bodyTabla,
      theme: 'grid',
      headStyles: { fillColor: [220, 38, 38], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8, halign: 'center' },
      bodyStyles: { textColor: [0, 0, 0], fontSize: 8 },
      columnStyles: {
        0: { halign: 'center', cellWidth: 10 },
        1: { halign: 'center', cellWidth: 28 },
        2: { halign: 'center', cellWidth: 22 },
        3: { halign: 'center', cellWidth: 16 },
        4: { cellWidth: 38 },
        5: { cellWidth: 45 },
        6: { cellWidth: 42 },
        7: { cellWidth: 28 },
        8: { cellWidth: 42 }
      }
    });

    doc.save(`Consolidado_Partes_${guardiaFiltroInforme.replace(/\s+/g, '_')}.pdf`);
  };

  const abrirModalPrevisualizacion = (parte: ParteOperativo) => {
    setParteSeleccionadoModal(parte);
    setModalPdfAbierto(true);
  };

  const estiloLabel = { color: '#000000', fontWeight: '900', fontSize: '11px', textTransform: 'uppercase' as const };
  const estiloInput = { color: '#000000', backgroundColor: '#ffffff', borderColor: '#94a3b8', borderWidth: '2px', fontWeight: 'bold' };

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* ENCABEZADO */}
        <header style={{ backgroundColor: '#0f172a' }} className="p-6 md:p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-2 border-slate-700">
          <div>
            <div style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }} className="inline-block text-xs px-3 py-1.5 rounded-full uppercase tracking-wider mb-2">
              📂 HISTORIAL DE EMERGENCIAS
            </div>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
              Partes Operativos Registrados
            </h1>
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-1">
              Consulta, Búsqueda por Fecha y Descarga de Informes por Guardia
            </p>
          </div>
          <span className="text-4xl">🚒</span>
        </header>

        {/* CONTROLES DE BÚSQUEDA Y FILTRADO POR FECHA */}
        <section className="bg-white p-6 rounded-3xl shadow-xl border-2 border-slate-300 space-y-4">
          <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
            🔍 Filtros de Búsqueda y Rango de Fechas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label style={estiloLabel}>Búsqueda General</label>
              <input 
                type="text" 
                placeholder="Buscar por código, tipo, dirección o responsable..."
                value={busquedaGeneral}
                onChange={(e) => setBusquedaGeneral(e.target.value)}
                style={estiloInput}
                className="p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Fecha Desde</label>
              <input 
                type="date" 
                value={fechaDesde}
                onChange={(e) => setFechaDesde(e.target.value)}
                style={estiloInput}
                className="p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Fecha Hasta</label>
              <input 
                type="date" 
                value={fechaHasta}
                onChange={(e) => setFechaHasta(e.target.value)}
                style={estiloInput}
                className="p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

          </div>

          {(fechaDesde || fechaHasta || busquedaGeneral) && (
            <div className="flex justify-end pt-2">
              <button 
                onClick={() => { setFechaDesde(""); setFechaHasta(""); setBusquedaGeneral(""); }}
                className="text-xs font-black text-red-600 hover:underline uppercase cursor-pointer"
              >
                🧹 Limpiar Filtros
              </button>
            </div>
          )}
        </section>

        {/* MÓDULO DE INFORME CONSOLIDADO POR GUARDIA */}
        <section className="bg-slate-800 p-6 rounded-3xl shadow-xl border-2 border-slate-700 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-sm font-black uppercase text-white flex items-center gap-2">
              📊 Exportar Informe Consolidado por Guardia
            </h2>
            <p className="text-slate-300 text-xs font-bold uppercase mt-0.5">
              Genera un reporte PDF único con todas las emergencias registradas por el turno seleccionado
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <select 
              value={guardiaFiltroInforme} 
              onChange={(e) => setGuardiaFiltroInforme(e.target.value)}
              style={{ color: '#000000', backgroundColor: '#ffffff', fontWeight: '900' }}
              className="p-3 rounded-xl text-xs outline-none uppercase cursor-pointer"
            >
              <option value="GUARDIA 1">GUARDIA 1</option>
              <option value="GUARDIA 2">GUARDIA 2</option>
              <option value="GUARDIA 3">GUARDIA 3</option>
            </select>

            <button 
              onClick={descargarInformePorGuardiaPDF}
              style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
              className="px-5 py-3 rounded-xl text-xs uppercase shadow-md hover:bg-red-700 active:scale-95 cursor-pointer whitespace-nowrap"
            >
              📄 Descargar Informe PDF
            </button>
          </div>
        </section>

        {/* LISTADO DE PARTES OPERATIVOS CON ALTO CONTRASTE Y TEXTO NEGRO VISIBLE */}
        <section className="bg-white p-6 rounded-3xl shadow-xl border-2 border-slate-300 space-y-4">
          <div className="flex justify-between items-center border-b-2 border-slate-200 pb-4">
            <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-base uppercase">
              EMERGENCIAS REGISTRADAS ({partesFiltrados.length})
            </h2>
            <span style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">
              ORDEN CRONOLÓGICO RECIENTE
            </span>
          </div>

          {partesFiltrados.length === 0 ? (
            <div className="text-center p-8 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl">
              <span className="text-3xl block mb-1">📭</span>
              <p style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">
                No se encontraron partes coincidentes con el rango de fechas o término buscado.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {partesFiltrados.map((parte) => (
                <div key={parte.id} className="p-5 rounded-2xl border-2 border-slate-300 bg-white hover:bg-slate-50 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
                  
                  <div className="space-y-2 flex-1">
                    {/* CODIGO, TIPO Y GUARDIA */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span style={{ color: '#dc2626', fontWeight: '900' }} className="text-sm uppercase">
                        {parte.numeroParte}
                      </span>
                      <span style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }} className="text-[10px] px-2.5 py-1 rounded-md uppercase">
                        {parte.tipoEmergencia}
                      </span>
                      <span style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }} className="text-[10px] px-2.5 py-1 rounded-md uppercase">
                        {parte.guardia}
                      </span>
                    </div>

                    {/* UBICACIÓN - NEGRO PURO */}
                    <p style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase flex items-center gap-1">
                      📍 {parte.ubicacion}
                    </p>

                    {/* DATOS DE FECHA, HORA Y JEFE - NEGRO PURO */}
                    <div style={{ color: '#000000', fontWeight: '900' }} className="text-[11px] uppercase flex flex-wrap gap-4">
                      <span>📅 FECHA: {parte.fecha}</span>
                      <span>🕒 HORA: {parte.hora}</span>
                      <span>👨‍🚒 JEFE: {parte.jefeGuardia}</span>
                    </div>

                    {/* RESUMEN / NOVEDADES */}
                    <p style={{ color: '#000000', fontWeight: '900', backgroundColor: '#f8fafc', borderColor: '#e2e8f0' }} className="text-xs p-2.5 rounded-xl border mt-1">
                      📝 <span style={{ color: '#dc2626' }}>Resumen:</span> {parte.novedades}
                    </p>
                  </div>

                  {/* BOTONES CON TEXTO COMPLETO Y VISIBLE */}
                  <div className="flex items-center gap-2 self-end md:self-center flex-shrink-0">
                    <button 
                      onClick={() => abrirModalPrevisualizacion(parte)}
                      style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
                      className="px-4 py-2.5 rounded-xl text-xs uppercase shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
                    >
                      👁️ VER
                    </button>

                    <button 
                      onClick={() => descargarPdfIndividual(parte)}
                      style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
                      className="px-4 py-2.5 rounded-xl text-xs uppercase shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
                    >
                      📄 PDF INDIVIDUAL
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </section>

      </div>

      {/* MODAL PREVISUALIZADOR DE PARTE */}
      {modalPdfAbierto && parteSeleccionadoModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border-4 border-slate-800 max-w-3xl w-full h-[85vh] flex flex-col overflow-hidden">
            
            <div style={{ backgroundColor: '#0f172a' }} className="p-4 text-white flex justify-between items-center">
              <h3 className="text-xs font-black uppercase text-white">
                📄 Previsualización de Parte • {parteSeleccionadoModal.numeroParte}
              </h3>
              <button 
                onClick={() => setModalPdfAbierto(false)}
                className="bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center font-black text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 bg-slate-100 p-6 overflow-y-auto">
              <div className="bg-white p-6 rounded-2xl border-2 border-slate-300 shadow-sm space-y-4">
                <div className="text-center border-b-2 border-slate-300 pb-3">
                  <h4 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase">CUERPO DE BOMBEROS EL EMPALME</h4>
                  <p style={{ color: '#dc2626', fontWeight: '900' }} className="text-xs uppercase">{parteSeleccionadoModal.numeroParte}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs" style={{ color: '#000000', fontWeight: '900' }}>
                  <div><strong className="text-slate-500 uppercase block">Tipo:</strong> {parteSeleccionadoModal.tipoEmergencia}</div>
                  <div><strong className="text-slate-500 uppercase block">Fecha / Hora:</strong> {parteSeleccionadoModal.fecha} {parteSeleccionadoModal.hora}</div>
                  <div><strong className="text-slate-500 uppercase block">Guardia:</strong> {parteSeleccionadoModal.guardia}</div>
                  <div><strong className="text-slate-500 uppercase block">Jefe Responsable:</strong> {parteSeleccionadoModal.jefeGuardia}</div>
                  <div className="col-span-2"><strong className="text-slate-500 uppercase block">Ubicación:</strong> {parteSeleccionadoModal.ubicacion}</div>
                  <div className="col-span-2"><strong className="text-slate-500 uppercase block">Unidades:</strong> {parteSeleccionadoModal.unidades}</div>
                  <div className="col-span-2"><strong className="text-slate-500 uppercase block">Personal Asistente:</strong> {parteSeleccionadoModal.personalAsistente}</div>
                  <div className="col-span-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <strong className="text-slate-500 uppercase block mb-1">Novedades / Resumen:</strong> 
                    <p style={{ color: '#000000', fontWeight: '800' }}>{parteSeleccionadoModal.novedades}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-100 border-t border-slate-300 flex justify-end gap-2">
              <button 
                onClick={() => setModalPdfAbierto(false)}
                style={{ backgroundColor: '#cbd5e1', color: '#0f172a', fontWeight: '900' }}
                className="px-4 py-2 rounded-xl text-xs uppercase cursor-pointer"
              >
                Cerrar
              </button>
              <button 
                onClick={() => descargarPdfIndividual(parteSeleccionadoModal)}
                style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
                className="px-4 py-2 rounded-xl text-xs uppercase cursor-pointer"
              >
                📄 Descargar PDF
              </button>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}