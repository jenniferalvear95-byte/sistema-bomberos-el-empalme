"use client";
import { useState, useEffect } from 'react';
import { jsPDF } from "jspdf";
import autoTable from 'jspdf-autotable';
import { personalPorGuardia, Bombero } from '../data/personal';

interface Criterio {
  id: number;
  funcion: string;
  ponderacion: number;
  calificacion: number;
  observacion: string;
}

export default function FormularioCalificarPersonalPage() {
  const [guardia, setGuardia] = useState("GUARDIA 1");
  const [personalGuardiaBase, setPersonalGuardiaBase] = useState<string[]>([]);
  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  // Lista de Bomberos ya calificados (Persistencia en localStorage)
  const [calificados, setCalificados] = useState<string[]>([]);

  // Datos del Servidor
  const [nombreServidor, setNombreServidor] = useState("");
  const [cargo, setCargo] = useState("");
  const [fechaEvaluacion, setFechaEvaluacion] = useState("");
  const [periodoEvaluado, setPeriodoEvaluado] = useState("");

  const [criterios, setCriterios] = useState<Criterio[]>([
    { id: 1, funcion: "Asistió puntualmente al turno de guardia", ponderacion: 5, calificacion: 5, observacion: "" },
    { id: 2, funcion: "Realizo Inspección del equipo personal EPP", ponderacion: 20, calificacion: 5, observacion: "" },
    { id: 3, funcion: "Atención a emergencias", ponderacion: 20, calificacion: 5, observacion: "" },
    { id: 4, funcion: "Participó activamente en capacitaciones o simulacros", ponderacion: 5, calificacion: 5, observacion: "" },
    { id: 5, funcion: "Reporte de novedades, cumplimiento de bitácoras y elaboración de partes", ponderacion: 5, calificacion: 5, observacion: "" },
    { id: 6, funcion: "Mantuvo en orden su lugar de descanso y trabajo", ponderacion: 5, calificacion: 5, observacion: "" },
    { id: 7, funcion: "Cumplió con el horario establecido de rancho y firmo la hoja de salida y entrada", ponderacion: 5, calificacion: 5, observacion: "" },
    { id: 8, funcion: "Participo en formaciones e instrucciones", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 9, funcion: "Cumplió con actividades asignadas (limpieza de vehículo, de equipos, o areas, etc)", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 10, funcion: "Comportamiento ético y trabajo en equipo (Disciplina)", ponderacion: 15, calificacion: 5, observacion: "" }
  ]);

  const [recomendaciones, setRecomendaciones] = useState("");

  useEffect(() => {
    const date = new Date();
    setFechaEvaluacion(date.toISOString().split('T')[0]);
    
    const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    setPeriodoEvaluado(`${meses[date.getMonth()]} ${date.getFullYear()}`);

    // Cargar guardia activa desde localStorage
    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    const gActiva = guardiaGuardada || "GUARDIA 1";
    setGuardia(gActiva);

    // Cargar nómina dinámica según la guardia que inició sesión
    const nomina = personalPorGuardia[gActiva] || [];
    setPersonalGuardiaBase(nomina.map((b: Bombero) => b.nombre));

    // Cargar historial de calificados de la guardia desde localStorage
    const historial = localStorage.getItem(`calificados_${gActiva}`);
    if (historial) {
      setCalificados(JSON.parse(historial));
    }
  }, []);

  const manejarCalificacion = (id: number, valor: number) => {
    setCriterios(prev => prev.map(item => item.id === id ? { ...item, calificacion: valor } : item));
  };

  const manejarObservacion = (id: number, texto: string) => {
    setCriterios(prev => prev.map(item => item.id === id ? { ...item, observacion: texto } : item));
  };

  const calcularEquivalencia = (ponderacion: number, calificacion: number) => {
    return (calificacion / 5) * ponderacion;
  };

  const puntajeTotalObtenido = criterios.reduce((acc, item) => {
    return acc + calcularEquivalencia(item.ponderacion, item.calificacion);
  }, 0);

  const obtenerInterpretacion = (total: number) => {
    if (total >= 90) return "Excelente";
    if (total >= 75) return "Bueno";
    if (total >= 60) return "Aceptable";
    if (total >= 40) return "Bajo";
    return "Deficiente";
  };

  const yaEvaluadoActual = calificados.includes(nombreServidor);

  const guardarEvaluacion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombreServidor || yaEvaluadoActual) return;

    // Agregar servidor a la lista de ya calificados y guardar en localStorage
    const nuevaLista = [...calificados, nombreServidor];
    setCalificados(nuevaLista);
    localStorage.setItem(`calificados_${guardia}`, JSON.stringify(nuevaLista));

    setGuardadoExitoso(true);
  };

  const descargarPDF = () => {
    const doc = new jsPDF();

    // 1. ENCABEZADO GRIS CON ESCUDO PEQUEÑO CENTRADO
    doc.setFillColor(51, 65, 85);
    doc.rect(0, 0, 210, 48, 'F');

    try {
      const imgEscudo = new Image();
      imgEscudo.src = "/escudo.png";
      doc.addImage(imgEscudo, "PNG", 98, 4, 14, 15);
    } catch (e) {
      console.log("No se pudo cargar la imagen del escudo en el encabezado", e);
    }

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("PLAN DE SEGUIMIENTO Y VERIFICACION DEL CUMPLIMIENTO", 105, 24, { align: "center" });
    doc.text("DE FUNCIONES PARA PERSONAL OPERATIVO DEL CBCEE", 105, 29, { align: "center" });

    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("UNIDAD DE ADMINISTRACION DE TALENTO HUMANO", 105, 36, { align: "center" });
    doc.text(`CUERPO DE BOMBEROS EL EMPALME - ${guardia}`, 105, 41, { align: "center" });

    // TÍTULO DEL DOCUMENTO
    let y = 56;
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Anexo 1: Formato de Checklist de Cumplimiento de Funciones Operativas", 105, y, { align: "center" });

    // DATOS DEL SERVIDOR
    y += 8;
    doc.setFontSize(9);
    doc.text(`Nombre del servidor: ${nombreServidor || "--------------------------------------------------------"}`, 14, y);
    y += 5;
    doc.text(`Cargo: ${cargo || "--------------------------------------------------------"}`, 14, y);
    y += 5;
    doc.text(`Fecha de evaluación: ${fechaEvaluacion}`, 14, y);
    y += 5;
    doc.text(`Periodo evaluado: ${periodoEvaluado}`, 14, y);
    y += 5;
    doc.text(`Guardia: ${guardia}`, 14, y);

    // TABLA PDF
    y += 5;
    const bodyTabla = criterios.map(c => [
      c.id.toString(),
      c.funcion,
      `${c.ponderacion}%`,
      c.calificacion.toString(),
      `${calcularEquivalencia(c.ponderacion, c.calificacion).toFixed(0)}%`,
      c.observacion
    ]);

    bodyTabla.push([
      "",
      "PUNTAJE",
      "100%",
      "",
      `${puntajeTotalObtenido.toFixed(0)}%`,
      ""
    ]);

    autoTable(doc, {
      startY: y,
      head: [["N°", "Función Operativa a Verificar", "Ponderación (%)", "Calificación (1-5)", "Equiv. en %", "Observaciones breves"]],
      body: bodyTabla,
      theme: 'grid',
      headStyles: { fillColor: [51, 65, 85], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8, halign: 'center' },
      bodyStyles: { textColor: [0, 0, 0], fontSize: 8 },
      columnStyles: {
        0: { halign: 'center', cellWidth: 10 },
        1: { cellWidth: 70 },
        2: { halign: 'center', cellWidth: 25 },
        3: { halign: 'center', cellWidth: 25 },
        4: { halign: 'center', cellWidth: 22 },
        5: { cellWidth: 30 }
      },
      styles: { lineColor: [200, 200, 200], lineWidth: 0.2 }
    });

    // @ts-ignore
    let finalY = doc.lastAutoTable.finalY + 8;

    // INTERPRETACIÓN DEL PUNTAJE
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("Interpretación final del puntaje total:", 14, finalY);

    finalY += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);

    const rangos = [
      { r: "90% – 100%", t: "Excelente" },
      { r: "75% – 89%", t: "Bueno" },
      { r: "60% – 74%", t: "Aceptable" },
      { r: "40% – 59%", t: "Bajo" },
      { r: "Menor a 40%", t: "Deficiente" }
    ];

    rangos.forEach(item => {
      const esActual = obtenerInterpretacion(puntajeTotalObtenido) === item.t;
      if (esActual) {
        doc.setFont("helvetica", "bold");
        doc.text(`${item.r}      ${item.t}  (← RESULTADO ACTUAL)`, 30, finalY);
        doc.setFont("helvetica", "normal");
      } else {
        doc.text(`${item.r}      ${item.t}`, 30, finalY);
      }
      finalY += 4.5;
    });

    // RECOMENDACIONES Y FIRMAS
    finalY += 4;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(`Recomendaciones adicionales opcional: ${recomendaciones || "____________________________________________________________"}`, 14, finalY);

    finalY += 28;
    doc.setLineWidth(0.4);
    doc.setDrawColor(0, 0, 0);
    doc.line(20, finalY, 80, finalY);
    doc.line(120, finalY, 180, finalY);

    finalY += 5;
    doc.setFont("helvetica", "bold");
    doc.text("Verificado por Jefe de Guardia:", 50, finalY, { align: "center" });
    doc.text("Firma del Jefe Operativo:", 150, finalY, { align: "center" });

    doc.save(`Anexo1_Calificacion_${nombreServidor.replace(/ /g, "_") || "Servidor"}.pdf`);
  };

  const estiloLabel = { color: '#000000', fontWeight: '900', fontSize: '11px', textTransform: 'uppercase' as const };
  const estiloInput = { color: '#000000', backgroundColor: '#ffffff', borderColor: '#94a3b8', borderWidth: '2px', fontWeight: 'bold' };

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* ENCABEZADO DE LA PÁGINA */}
        <header style={{ backgroundColor: '#0f172a' }} className="p-6 rounded-t-3xl text-white shadow-lg flex justify-between items-center">
          <div>
            <div style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }} className="inline-block text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              🔒 ACCESO EXCLUSIVO JEFE DE GUARDIA • {guardia}
            </div>
            <h1 className="text-xl font-black uppercase tracking-tight text-white">Anexo 1: Checklist de Funciones Operativas</h1>
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-1">Plan de Seguimiento y Verificación de Cumplimiento</p>
          </div>
          <span className="text-4xl">📝</span>
        </header>

        <form onSubmit={guardarEvaluacion} className="bg-white p-6 md:p-8 rounded-b-3xl shadow-xl space-y-8 border-2 border-slate-300">
          
          {/* DATOS DEL EVALUADO */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b-2 border-slate-200 pb-6">
            <div className="flex flex-col gap-1.5 md:col-span-1">
              <label style={estiloLabel}>Nombre del Servidor</label>
              <select 
                value={nombreServidor} 
                onChange={(e) => {
                  setNombreServidor(e.target.value);
                  setGuardadoExitoso(false);
                }}
                style={estiloInput}
                className="p-3 rounded-xl outline-none text-xs cursor-pointer"
                required
              >
                <option value="" style={{ color: '#000000' }}>-- Seleccionar Bombero --</option>
                {personalGuardiaBase.map((nombre) => {
                  const yaCalificado = calificados.includes(nombre);
                  return (
                    <option 
                      key={nombre} 
                      value={nombre} 
                      disabled={yaCalificado}
                      style={{ color: yaCalificado ? '#94a3b8' : '#000000', fontWeight: yaCalificado ? 'bold' : 'normal' }}
                    >
                      {nombre} {yaCalificado ? "✅ (YA CALIFICADO)" : ""}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Cargo</label>
              <input 
                type="text" 
                value={cargo} 
                onChange={(e) => setCargo(e.target.value)} 
                placeholder="Ej: Bombero Operativo / Conductor" 
                style={estiloInput}
                className="p-3 rounded-xl text-xs outline-none placeholder:text-slate-400"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Fecha de Evaluación</label>
              <input 
                type="date" 
                value={fechaEvaluacion} 
                onChange={(e) => setFechaEvaluacion(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Periodo Evaluado</label>
              <input 
                type="text" 
                value={periodoEvaluado} 
                onChange={(e) => setPeriodoEvaluado(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl text-xs outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Guardia</label>
              <input 
                type="text" 
                value={guardia} 
                readOnly 
                style={{ ...estiloInput, backgroundColor: '#f1f5f9', color: '#dc2626' }}
                className="p-3 rounded-xl text-xs outline-none font-extrabold"
              />
            </div>
          </section>

          {/* MENSAJE DE ADVERTENCIA SI YA FUE CALIFICADO */}
          {yaEvaluadoActual && (
            <div className="bg-amber-100 border-2 border-amber-500 p-4 rounded-2xl flex items-center gap-3 text-amber-900">
              <span className="text-xl">⚠️</span>
              <p className="font-black text-xs uppercase">
                Este bombero ya cuenta con un registro guardado para este periodo de guardia.
              </p>
            </div>
          )}

          {/* TABLA INTERACTIVA CON ENCABEZADO DE ALTO CONTRASTE */}
          <section className="space-y-4 overflow-x-auto">
            <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
              Evaluación de Criterios Operativos (Calificar de 1 a 5)
            </h2>

            <table className="w-full text-left border-collapse border-2 border-slate-300">
              <thead>
                <tr className="bg-slate-800 text-white text-[11px] font-black uppercase border-b-2 border-slate-400">
                  <th className="p-3 border-r border-slate-600 text-center w-12" style={{ color: '#ffffff' }}>N°</th>
                  <th className="p-3 border-r border-slate-600" style={{ color: '#ffffff' }}>Función Operativa a Verificar</th>
                  <th className="p-3 border-r border-slate-600 text-center w-28" style={{ color: '#ffffff' }}>Ponderación</th>
                  <th className="p-3 border-r border-slate-600 text-center w-36" style={{ color: '#ffffff' }}>Calificación (1-5)</th>
                  <th className="p-3 border-r border-slate-600 text-center w-28" style={{ color: '#ffffff' }}>Equiv. en %</th>
                  <th className="p-3" style={{ color: '#ffffff' }}>Observaciones breves</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs font-bold text-black">
                {criterios.map((item) => {
                  const equiv = calcularEquivalencia(item.ponderacion, item.calificacion);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td style={{ color: '#000000' }} className="p-2.5 border-r border-slate-200 text-center font-black">{item.id}</td>
                      <td style={{ color: '#000000' }} className="p-2.5 border-r border-slate-200 font-bold">{item.funcion}</td>
                      <td style={{ color: '#000000' }} className="p-2.5 border-r border-slate-200 text-center font-extrabold">{item.ponderacion}%</td>
                      <td className="p-2.5 border-r border-slate-200 text-center">
                        <select 
                          value={item.calificacion} 
                          onChange={(e) => manejarCalificacion(item.id, Number(e.target.value))}
                          style={{ color: '#000000', backgroundColor: '#ffffff', borderColor: '#dc2626', borderWidth: '2px', fontWeight: '900' }}
                          className="p-1.5 rounded-lg font-black text-center outline-none w-full cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num} style={{ color: '#000000' }}>{num}</option>
                          ))}
                        </select>
                      </td>
                      <td style={{ color: '#dc2626' }} className="p-2.5 border-r border-slate-200 text-center font-black">{equiv.toFixed(0)}%</td>
                      <td className="p-2.5">
                        <input 
                          type="text" 
                          value={item.observacion} 
                          onChange={(e) => manejarObservacion(item.id, e.target.value)}
                          placeholder="Opcional..." 
                          style={{ color: '#000000', backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderWidth: '1px', fontWeight: 'bold' }}
                          className="w-full p-1.5 rounded-lg text-xs outline-none placeholder:text-slate-400"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 font-black text-xs border-t-2 border-slate-300">
                  <td colSpan={2} style={{ color: '#000000' }} className="p-3 text-right uppercase tracking-wider border-r border-slate-300">PUNTAJE TOTAL:</td>
                  <td style={{ color: '#000000' }} className="p-3 text-center border-r border-slate-300">100%</td>
                  <td className="p-3 border-r border-slate-300"></td>
                  <td style={{ color: '#dc2626' }} className="p-3 text-center text-sm border-r border-slate-300 font-black">
                    {puntajeTotalObtenido.toFixed(0)}%
                  </td>
                  <td style={{ color: '#000000' }} className="p-3 font-extrabold uppercase">
                    NIVEL: {obtenerInterpretacion(puntajeTotalObtenido)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </section>

          {/* INTERPRETACIÓN DEL PUNTAJE */}
          <section className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-300 space-y-2">
            <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Interpretación final del puntaje total:</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
              {[
                { r: "90% – 100%", t: "Excelente" },
                { r: "75% – 89%", t: "Bueno" },
                { r: "60% – 74%", t: "Aceptable" },
                { r: "40% – 59%", t: "Bajo" },
                { r: "Menor a 40%", t: "Deficiente" }
              ].map((item, i) => {
                const activo = obtenerInterpretacion(puntajeTotalObtenido) === item.t;
                return (
                  <div 
                    key={i} 
                    style={{
                      backgroundColor: activo ? '#dc2626' : '#ffffff',
                      color: activo ? '#ffffff' : '#000000',
                      borderColor: activo ? '#991b1b' : '#cbd5e1',
                      borderWidth: '2px'
                    }}
                    className="p-2 rounded-xl text-center font-bold transition-all shadow-sm"
                  >
                    <p className="text-[10px] uppercase opacity-90">{item.r}</p>
                    <p className="font-black text-xs">{item.t}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* RECOMENDACIONES */}
          <section className="flex flex-col gap-1.5">
            <label style={estiloLabel}>Recomendaciones adicionales (Opcional)</label>
            <input 
              type="text" 
              value={recomendaciones} 
              onChange={(e) => setRecomendaciones(e.target.value)} 
              placeholder="Escriba recomendaciones u observaciones de mejora..." 
              style={estiloInput}
              className="p-3 rounded-xl text-xs outline-none placeholder:text-slate-400"
            />
          </section>

          {/* CONFIRMACIÓN DE ÉXITO */}
          {guardadoExitoso && (
            <div style={{ backgroundColor: '#ecfdf5', borderColor: '#6ee7b7', color: '#064e3b' }} className="border-2 p-4 rounded-2xl flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-black text-xs uppercase tracking-tight">Evaluación Registrada y Calculada</p>
                <p style={{ color: '#047857' }} className="text-[10px] font-bold uppercase">
                  Puntaje Obtenido: {puntajeTotalObtenido.toFixed(0)}% ({obtenerInterpretacion(puntajeTotalObtenido)})
                </p>
              </div>
            </div>
          )}

          {/* BOTONES DE ACCIÓN */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <button 
              type="submit" 
              disabled={yaEvaluadoActual}
              style={{
                backgroundColor: yaEvaluadoActual ? '#94a3b8' : '#0f172a',
                color: '#ffffff',
                fontWeight: '900'
              }}
              className={`w-full py-5 rounded-2xl text-lg shadow-xl transition-all uppercase ${
                yaEvaluadoActual ? "cursor-not-allowed opacity-60" : "hover:bg-slate-900 active:scale-95"
              }`}
            >
              💾 Guardar Evaluación
            </button>

            <button 
              type="button"
              onClick={descargarPDF} 
              disabled={!guardadoExitoso}
              style={{
                backgroundColor: guardadoExitoso ? '#dc2626' : '#e2e8f0',
                color: guardadoExitoso ? '#ffffff' : '#94a3b8',
                fontWeight: '900'
              }}
              className={`w-full py-5 rounded-2xl text-lg shadow-xl transition-all uppercase flex items-center justify-center gap-2 ${
                guardadoExitoso ? "hover:bg-red-700 active:scale-95 cursor-pointer" : "cursor-not-allowed border border-slate-300"
              }`}
            >
              📄 Descargar PDF Oficial
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}