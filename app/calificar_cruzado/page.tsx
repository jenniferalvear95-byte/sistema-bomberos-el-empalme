"use client";
import { useState, useEffect } from 'react';
import { jsPDF } from "jspdf";
import autoTable from 'jspdf-autotable';

interface CriterioCruzado {
  id: number;
  funcion: string;
  ponderacion: number; // Siempre 10%
  calificacion: number; // Valor de 1 a 5
  observacion: string;
}

export default function FormularioControlCruzadoPage() {
  const [jefeEvaluador, setJefeEvaluador] = useState("SBTE. VICENTE ESPINOZA CONFORME");
  const [guardiaSupervisada, setGuardiaSupervisada] = useState("GUARDIA 2");
  const [jefeSupervisado, setJefeSupervisado] = useState("");
  const [fechaEvaluacion, setFechaEvaluacion] = useState("");
  const [horaEvaluacion, setHoraEvaluacion] = useState("");
  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  // Lista de Jefes por Guardia
  const jefesPorGuardia: { [key: string]: string } = {
    "GUARDIA 1": "SBTE. VICENTE ESPINOZA CONFORME",
    "GUARDIA 2": "SBTE. FREDDY VERA SUAREZ",
    "GUARDIA 3": "SGTO. ELADIO BRIONES MARTINEZ"
  };

  // Matriz de Criterios (Anexo 6)
  const [criterios, setCriterios] = useState<CriterioCruzado[]>([
    { id: 1, funcion: "Limpieza y operatividad de los motores a combustión", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 2, funcion: "Limpieza y orden de la estantería de ERA", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 3, funcion: "Limpieza y operatividad de cascada y cisterna", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 4, funcion: "Existencia de combustible y agua en unidades", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 5, funcion: "Limpieza y operatividad de herramientas y materiales", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 6, funcion: "Limpieza y orden de Radio Operación", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 7, funcion: "Limpieza exterior del cuartel", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 8, funcion: "Limpieza y orden de las unidades", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 9, funcion: "Limpieza y orden de dormitorios y baños", ponderacion: 10, calificacion: 5, observacion: "" },
    { id: 10, funcion: "Limpieza y orden de cocina", ponderacion: 10, calificacion: 5, observacion: "" }
  ]);

  useEffect(() => {
    const date = new Date();
    setFechaEvaluacion(date.toISOString().split('T')[0]);
    setHoraEvaluacion(`${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`);

    setJefeSupervisado(jefesPorGuardia[guardiaSupervisada] || "");
  }, [guardiaSupervisada]);

  const manejarCambioGuardia = (nuevaGuardia: string) => {
    setGuardiaSupervisada(nuevaGuardia);
    setJefeSupervisado(jefesPorGuardia[nuevaGuardia] || "");
  };

  const manejarCalificacion = (id: number, valor: number) => {
    setCriterios(prev => prev.map(item => item.id === id ? { ...item, calificacion: valor } : item));
  };

  const manejarObservacion = (id: number, texto: string) => {
    setCriterios(prev => prev.map(item => item.id === id ? { ...item, observacion: texto } : item));
  };

  const calcularEquivalencia = (calificacion: number) => {
    return (calificacion / 5) * 10;
  };

  const puntajeTotalObtenido = criterios.reduce((acc, item) => {
    return acc + calcularEquivalencia(item.calificacion);
  }, 0);

  const obtenerInterpretacion = (total: number) => {
    if (total >= 90) return "Excelente";
    if (total >= 75) return "Bueno";
    if (total >= 60) return "Aceptable";
    if (total >= 40) return "Bajo";
    return "Deficiente";
  };

  // FUNCIÓN PARA OBTENER COLOR SEGÚN EL NIVEL
  const obtenerColorNivel = (nivel: string) => {
    switch (nivel) {
      case "Excelente":
      case "Bueno":
        return { bg: '#16a34a', border: '#15803d', text: '#ffffff' }; // Verde
      case "Aceptable":
        return { bg: '#d97706', border: '#b45309', text: '#ffffff' }; // Amarillo / Ámbar
      case "Bajo":
      case "Deficiente":
      default:
        return { bg: '#dc2626', border: '#991b1b', text: '#ffffff' }; // Rojo
    }
  };

  const guardarEvaluacion = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardadoExitoso(true);
  };

  // GENERAR PDF DEL ANEXO 6
  const descargarPDF = () => {
    const doc = new jsPDF();

    // ENCABEZADO INSTITUCIONAL SLATE-700
    doc.setFillColor(51, 65, 85);
    doc.rect(0, 0, 210, 48, 'F');

    try {
      const imgEscudo = new Image();
      imgEscudo.src = "/escudo.png";
      doc.addImage(imgEscudo, "PNG", 98, 4, 14, 15);
    } catch (e) {
      console.log("No se pudo cargar el escudo", e);
    }

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("FORMATO DE CONTROL CRUZADO ENTRE JEFES DE GUARDIA", 105, 24, { align: "center" });
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("CUERPO DE BOMBEROS EL EMPALME - UNIDAD DE OPERACIONES", 105, 31, { align: "center" });
    doc.text(`EVALUACIÓN DE TURNO CRUZADO`, 105, 36, { align: "center" });

    // TÍTULO DEL DOCUMENTO
    let y = 56;
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("ANEXO 6: FORMATO DE CONTROL CRUZADO ENTRE JEFES DE GUARDIA", 105, y, { align: "center" });

    // CABECERA DE DATOS
    y += 8;
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text(`Fecha: ${fechaEvaluacion}`, 14, y);
    doc.text(`Hora: ${horaEvaluacion}`, 120, y);
    y += 5;
    doc.text(`Turno supervisado: ${guardiaSupervisada}`, 14, y);
    y += 5;
    doc.text(`Jefe de Guardia supervisado: ${jefeSupervisado || "--------------------------------------------------------"}`, 14, y);
    y += 5;
    doc.text(`Jefe de Guardia que realiza el control: ${jefeEvaluador}`, 14, y);

    // TABLA PDF
    y += 6;
    const bodyTabla = criterios.map(c => [
      c.id.toString(),
      c.funcion,
      `${c.ponderacion}%`,
      c.calificacion.toString(),
      `${calcularEquivalencia(c.calificacion).toFixed(0)}%`,
      c.observacion
    ]);

    bodyTabla.push([
      "",
      "PUNTAJE TOTAL",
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

    // INTERPRETACIÓN DEL PUNTAJE EN PDF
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

    // FIRMAS LÍMPIAS
    finalY += 20;
    doc.setLineWidth(0.4);
    doc.setDrawColor(0, 0, 0);
    doc.line(20, finalY, 85, finalY);
    doc.line(125, finalY, 190, finalY);

    finalY += 5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("Jefe de Guardia Supervisado:", 52.5, finalY, { align: "center" });
    doc.text("Jefe de Guardia Evaluador:", 157.5, finalY, { align: "center" });

    finalY += 4;
    doc.setFont("helvetica", "normal");
    doc.text(jefeSupervisado || "Firma", 52.5, finalY, { align: "center" });
    doc.text(jefeEvaluador, 157.5, finalY, { align: "center" });

    doc.save(`Anexo6_Control_Cruzado_${guardiaSupervisada.replace(/ /g, "_")}.pdf`);
  };

  const nivelActual = obtenerInterpretacion(puntajeTotalObtenido);
  const colorActual = obtenerColorNivel(nivelActual);

  const estiloLabel = { color: '#000000', fontWeight: '900', fontSize: '11px', textTransform: 'uppercase' as const };
  const estiloInput = { color: '#000000', backgroundColor: '#ffffff', borderColor: '#94a3b8', borderWidth: '2px', fontWeight: 'bold' };

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* ENCABEZADO DE LA PÁGINA */}
        <header style={{ backgroundColor: '#0f172a' }} className="p-6 rounded-t-3xl text-white shadow-lg flex justify-between items-center">
          <div>
            <div style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }} className="inline-block text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              🔄 CONTROL CRUZADO ENTRE JEFES DE GUARDIA
            </div>
            <h1 className="text-xl font-black uppercase tracking-tight text-white">Anexo 6: Control Cruzado de Guardia</h1>
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-1">Inspección de Operatividad y Limpieza General</p>
          </div>
          <span className="text-4xl">🔍</span>
        </header>

        <form onSubmit={guardarEvaluacion} className="bg-white p-6 md:p-8 rounded-b-3xl shadow-xl space-y-8 border-2 border-slate-300">
          
          {/* SECCIÓN DE DATOS */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b-2 border-slate-200 pb-6">
            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Turno Supervisado (Guardia a Evaluar)</label>
              <select 
                value={guardiaSupervisada} 
                onChange={(e) => manejarCambioGuardia(e.target.value)}
                style={{ ...estiloInput, borderColor: '#dc2626' }}
                className="p-3 rounded-xl outline-none text-xs cursor-pointer font-black"
                required
              >
                <option value="GUARDIA 1" style={{ color: '#000000' }}>GUARDIA 1</option>
                <option value="GUARDIA 2" style={{ color: '#000000' }}>GUARDIA 2</option>
                <option value="GUARDIA 3" style={{ color: '#000000' }}>GUARDIA 3</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Jefe de Guardia Supervisado</label>
              <input 
                type="text" 
                value={jefeSupervisado} 
                onChange={(e) => setJefeSupervisado(e.target.value)}
                placeholder="Nombre del Jefe Evaluado"
                style={estiloInput}
                className="p-3 rounded-xl text-xs outline-none"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Jefe de Guardia Evaluador (Quien realiza el control)</label>
              <input 
                type="text" 
                value={jefeEvaluador} 
                onChange={(e) => setJefeEvaluador(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl text-xs outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Fecha</label>
                <input 
                  type="date" 
                  value={fechaEvaluacion} 
                  onChange={(e) => setFechaEvaluacion(e.target.value)} 
                  style={estiloInput}
                  className="p-3 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Hora</label>
                <input 
                  type="time" 
                  value={horaEvaluacion} 
                  onChange={(e) => setHoraEvaluacion(e.target.value)} 
                  style={estiloInput}
                  className="p-3 rounded-xl text-xs outline-none"
                />
              </div>
            </div>
          </section>

          {/* TABLA DE EVALUACIÓN CRUZADA DE CRITERIOS */}
          <section className="space-y-4 overflow-x-auto">
            <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
              Matriz de Control Cruzado (Calificar de 1 a 5)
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
                  const equiv = calcularEquivalencia(item.calificacion);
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
                          placeholder="Novedad opcional..." 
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
                  <td colSpan={2} style={{ color: '#000000' }} className="p-3 text-right uppercase tracking-wider border-r border-slate-300">PUNTAJE OBTENIDO:</td>
                  <td style={{ color: '#000000' }} className="p-3 text-center border-r border-slate-300">100%</td>
                  <td className="p-3 border-r border-slate-300"></td>
                  <td style={{ color: '#dc2626' }} className="p-3 text-center text-sm border-r border-slate-300 font-black">
                    {puntajeTotalObtenido.toFixed(0)}%
                  </td>
                  <td style={{ color: colorActual.bg }} className="p-3 font-extrabold uppercase text-sm">
                    NIVEL: {nivelActual}
                  </td>
                </tr>
              </tfoot>
            </table>
          </section>

          {/* INTERPRETACIÓN DEL PUNTAJE CON COLORES CONDICIONALES */}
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
                const activo = nivelActual === item.t;
                const estiloColor = obtenerColorNivel(item.t);
                
                return (
                  <div 
                    key={i} 
                    style={{
                      backgroundColor: activo ? estiloColor.bg : '#ffffff',
                      color: activo ? estiloColor.text : '#000000',
                      borderColor: activo ? estiloColor.border : '#cbd5e1',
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

          {/* MENSAJE DE CONFIRMACIÓN CON COLOR DINÁMICO */}
          {guardadoExitoso && (
            <div 
              style={{ 
                backgroundColor: `${colorActual.bg}15`, 
                borderColor: colorActual.border, 
                color: colorActual.border 
              }} 
              className="border-2 p-4 rounded-2xl flex items-center gap-3"
            >
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-black text-xs uppercase tracking-tight">Control Cruzado Registrado</p>
                <p className="text-[10px] font-bold uppercase">
                  Puntaje Asignado a {guardiaSupervisada}: {puntajeTotalObtenido.toFixed(0)}% ({nivelActual})
                </p>
              </div>
            </div>
          )}

          {/* BOTONES DE ACCIÓN */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <button 
              type="submit" 
              style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
              className="w-full py-5 rounded-2xl text-lg shadow-xl hover:bg-slate-900 active:scale-95 transition-all uppercase"
            >
              💾 Guardar Control Cruzado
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
              📄 Descargar PDF (Anexo 6)
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}