"use client";
import { useState, useEffect } from 'react';
import { jsPDF } from "jspdf";
import { personalPorGuardia, Bombero } from '../data/personal';

interface BomberoGuardia {
  id: number;
  nombre: string;
  cargo: string;
  asistio: boolean;
  obs: string;
}

export default function PrototipoCalificacionJefe() {
  const [guardiaActiva, setGuardiaActiva] = useState("GUARDIA 1");
  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  // 1. ASISTENCIA DE TROPA (ESTADO DINÁMICO SEGÚN GUARDIA)
  const [tropa, setTropa] = useState<BomberoGuardia[]>([]);

  // 2. UNIDADES Y EQUIPOS (FORMATO PROTOTIPO ORIGINAL)
  const listadoUnidades = ["U1", "U2", "U3", "U4", "U5", "U6", "U7", "U8", "U9", "U10", "U11", "R01"];
  const listadoEquipos = [
    "Motosierra", "Motor fuera de borda", "Trazadora", "Motor energía", 
    "Bomba mochila", "Bomba motor", "Extricación", "Cascada"
  ];

  const [unidadesData, setUnidadesData] = useState<{ [key: string]: { recibir: string; entregar: string; nov: string } }>({});
  const [equiposData, setEquiposData] = useState<{ [key: string]: { recibir: string; entregar: string; nov: string } }>({});

  // 3. ACTIVIDADES Y NOVEDADES
  const [actividades, setActividades] = useState("");
  const [novedades, setNovedades] = useState("");

  // EMERGENCIAS ATENDIDAS
  const [emergenciasAtendidas] = useState([
    { num: "PARTE-2026-001", tipo: "INCENDIO ESTRUCTURAL", hora: "14:30", ubicacion: "Av. Guayaquil" },
    { num: "PARTE-2026-002", tipo: "ACCIDENTE DE TRÁNSITO", hora: "18:15", ubicacion: "Vía a Quevedo Km 2" }
  ]);

  // FOTOS DE LA GUARDIA
  const [fotos, setFotos] = useState<string[]>([]);

  useEffect(() => {
    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    const gActiva = guardiaGuardada || "GUARDIA 1";
    setGuardiaActiva(gActiva);

    // Cargar tropa dinámicamente según la guardia activa
    const nomina = personalPorGuardia[gActiva] || [];
    const tropaInicial = nomina.map((b: Bombero, index: number) => ({
      id: b.id || index + 1,
      nombre: b.nombre,
      cargo: b.nombre.startsWith("SBTE.") ? "Subteniente" : b.nombre.startsWith("SGTO.") ? "Sargento" : b.nombre.startsWith("CABO.") ? "Cabo" : "Bombero",
      asistio: true,
      obs: ""
    }));

    setTropa(tropaInicial);
  }, []);

  const toggleAsistencia = (id: number) => {
    setTropa(prev => prev.map(b => b.id === id ? { ...b, asistio: !b.asistio } : b));
  };

  const manejarObsTropa = (id: number, texto: string) => {
    setTropa(prev => prev.map(b => b.id === id ? { ...b, obs: texto } : b));
  };

  const manejarUnidad = (unidad: string, campo: 'recibir' | 'entregar' | 'nov', valor: string) => {
    setUnidadesData(prev => ({
      ...prev,
      [unidad]: {
        recibir: prev[unidad]?.recibir || "OPERATIVO",
        entregar: prev[unidad]?.entregar || "SIN NOVEDAD",
        nov: prev[unidad]?.nov || "",
        [campo]: valor
      }
    }));
  };

  const manejarEquipo = (equipo: string, campo: 'recibir' | 'entregar' | 'nov', valor: string) => {
    setEquiposData(prev => ({
      ...prev,
      [equipo]: {
        recibir: prev[equipo]?.recibir || "OPERATIVO",
        entregar: prev[equipo]?.entregar || "SIN NOVEDAD",
        nov: prev[equipo]?.nov || "",
        [campo]: valor
      }
    }));
  };

  const manejarFotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const archivos = Array.from(e.target.files);
      archivos.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFotos(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const guardarReporte = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardadoExitoso(true);
  };

  // GENERACIÓN DE PDF COMPATIBLE Y SIN ERRORES DE MARGEN
  const generarPDFGuardia = () => {
    const doc = new jsPDF();
    let y = 56;

    const revisarSalto = (espacio: number) => {
      if (y + espacio > 270) {
        doc.addPage();
        y = 20;
      }
    };

    // ENCABEZADO ESTILO ANEXO 1
    doc.setFillColor(51, 65, 85);
    doc.rect(0, 0, 210, 48, 'F');

    try {
      const imgEscudo = new Image();
      imgEscudo.src = "/escudo.png";
      doc.addImage(imgEscudo, "PNG", 98, 4, 14, 15);
    } catch (e) {
      console.log("Error al cargar escudo en PDF", e);
    }

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("INFORME OPERATIVO DE CONTROL DE GUARDIA", 105, 24, { align: "center" });
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text("CUERPO DE BOMBEROS EL EMPALME - SISTEMA DE CONTROL", 105, 31, { align: "center" });
    doc.text(`REGISTRO: ${guardiaActiva.toUpperCase()}`, 105, 36, { align: "center" });

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Anexo 2: Informe de Guardia", 105, y, { align: "center" });

    y += 8;
    doc.setFontSize(8.5);
    doc.text("ESTACIÓN: BASE CENTRAL", 15, y);
    doc.text(`PERIODO DE GUARDIA: ${new Date().toLocaleDateString()}`, 105, y);
    y += 5;
    doc.text(`GUARDIA: ${guardiaActiva}`, 15, y);
    doc.text("JEFE DE GUARDIA: SBTE. VICENTE ESPINOZA C.", 105, y);

    // 1. PERSONAL EN TURNO
    y += 8;
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("1. Personal en Turno", 15, y);
    y += 6;

    doc.setFontSize(8);
    doc.setFillColor(240, 240, 240);
    doc.rect(15, y, 180, 6, 'F');
    doc.text("N°", 17, y + 4);
    doc.text("NOMBRE", 27, y + 4);
    doc.text("CARGO", 90, y + 4);
    doc.text("OBSERVACIÓN", 135, y + 4);
    y += 8;

    doc.setFont("helvetica", "normal");
    const personalAsistente = tropa.filter(b => b.asistio);
    personalAsistente.forEach((b, idx) => {
      revisarSalto(6);
      doc.text(`${idx + 1}`, 17, y);
      doc.text(b.nombre.substring(0, 30), 27, y);
      doc.text(b.cargo.substring(0, 20), 90, y);
      doc.text((b.obs || "PRESENTE / SIN NOVEDAD").substring(0, 28), 135, y);
      y += 6;
    });

    // 2. VEHÍCULOS OPERATIVOS
    y += 4;
    revisarSalto(15);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("2. Vehículos Operativos", 15, y);
    y += 6;

    doc.setFontSize(8);
    doc.setFillColor(240, 240, 240);
    doc.rect(15, y, 180, 6, 'F');
    doc.text("UNIDAD", 17, y + 4);
    doc.text("ESTADO INICIO", 50, y + 4);
    doc.text("ESTADO CIERRE", 95, y + 4);
    doc.text("NOVEDADES MECÁNICAS", 140, y + 4);
    y += 8;

    doc.setFont("helvetica", "normal");
    listadoUnidades.forEach((u) => {
      revisarSalto(6);
      const rec = unidadesData[u]?.recibir || "OPERATIVO";
      const ent = unidadesData[u]?.entregar || "SIN NOVEDAD";
      const nov = unidadesData[u]?.nov || "Ninguna";

      doc.text(`Unidad ${u}`, 17, y);
      doc.text(rec, 50, y);
      doc.text(ent, 95, y);
      doc.text(nov.substring(0, 24), 140, y);
      y += 6;
    });

    // 3. EQUIPOS CRÍTICOS
    y += 4;
    revisarSalto(15);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("3. Equipos Críticos", 15, y);
    y += 6;

    doc.setFontSize(8);
    doc.setFillColor(240, 240, 240);
    doc.rect(15, y, 180, 6, 'F');
    doc.text("EQUIPO", 17, y + 4);
    doc.text("ESTADO AL RECIBIR", 65, y + 4);
    doc.text("OBSERVACIONES / NOVEDAD", 125, y + 4);
    y += 8;

    doc.setFont("helvetica", "normal");
    listadoEquipos.forEach((eq) => {
      revisarSalto(6);
      const rec = equiposData[eq]?.recibir || "OPERATIVO";
      const nov = equiposData[eq]?.nov || "Sin Novedad";

      doc.text(eq, 17, y);
      doc.text(rec, 65, y);
      doc.text(nov.substring(0, 32), 125, y);
      y += 6;
    });

    // 4. INTERVENCIONES ATENDIDAS
    y += 4;
    revisarSalto(15);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("4. Intervenciones Atendidas", 15, y);
    y += 6;

    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    emergenciasAtendidas.forEach((em, idx) => {
      revisarSalto(6);
      doc.text(`N° ${idx + 1} | ${em.num} | ${em.tipo} | ${em.hora} | ${em.ubicacion}`, 17, y);
      y += 6;
    });

    // 5. ACTIVIDADES INTERNAS
    y += 4;
    revisarSalto(15);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("5. Actividades Internas", 15, y);
    y += 6;
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    const lineasAct = doc.splitTextToSize(actividades || "Sin actividades redactadas.", 180);
    doc.text(lineasAct, 15, y);
    y += (lineasAct.length * 4) + 6;

    // 6. NOVEDADES DEL TURNO
    revisarSalto(15);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("6. Novedades del Turno de guardia", 15, y);
    y += 6;
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    const lineasNov = doc.splitTextToSize(novedades || "Sin novedades registradas.", 180);
    doc.text(lineasNov, 15, y);
    y += (lineasNov.length * 4) + 8;

    // FOTOS DE EVIDENCIA
    if (fotos.length > 0) {
      doc.addPage();
      y = 20;
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("EVIDENCIAS FOTOGRÁFICAS DE LA GUARDIA", 105, y, { align: "center" });
      y += 10;

      let fX = 15;
      let fY = y;
      fotos.forEach((foto, i) => {
        try {
          doc.addImage(foto, "JPEG", fX, fY, 85, 60);
          if (i % 2 === 0) {
            fX = 110;
          } else {
            fX = 15;
            fY += 70;
            if (fY > 210 && i < fotos.length - 1) {
              doc.addPage();
              fY = 20;
            }
          }
        } catch (e) {
          console.log("Error fotos PDF", e);
        }
      });
      y = fY + 75;
    }

    // FIRMAS
    revisarSalto(25);
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.4);
    doc.line(20, y + 10, 85, y + 10);
    doc.line(125, y + 10, 190, y + 10);

    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("Elaborado por Jefe de Guardia", 52, y + 15, { align: "center" });
    doc.text("Revisado por Jefe Operativo", 157, y + 15, { align: "center" });

    doc.save(`Informe_${guardiaActiva.replace(" ", "_")}.pdf`);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* CABECERA PRINCIPAL */}
        <header className="border-b-4 border-red-600 pb-4 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">Informe de Guardia</h1>
            <p className="text-gray-500 font-bold italic">Cuerpo de Bomberos - Registro Operativo</p>
          </div>
          <span className="bg-red-800 text-yellow-300 font-black text-xs px-3 py-1.5 rounded-xl uppercase">
            🛡️ {guardiaActiva}
          </span>
        </header>

        {/* EMERGENCIAS ASISTIDAS (ENUMERADAS) */}
        <section className="bg-white rounded-3xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-orange-600 p-4 text-white flex justify-between items-center">
            <h2 className="text-lg font-black uppercase tracking-tight">Emergencias Asistidas en Guardia</h2>
            <span className="text-xs bg-orange-800 px-3 py-1 rounded-full font-bold">{emergenciasAtendidas.length} Registradas</span>
          </div>
          <div className="p-4 space-y-2 bg-orange-50/30">
            {emergenciasAtendidas.map((em, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl border border-orange-200 flex justify-between items-center text-xs">
                <div>
                  <span className="font-black text-orange-700 block">N° {idx + 1} | {em.num}</span>
                  <span className="font-bold text-gray-800">{em.tipo}</span>
                  <span className="text-gray-500 block">{em.ubicacion}</span>
                </div>
                <span className="bg-gray-100 px-2 py-1 rounded font-bold text-gray-600">{em.hora}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SECCIÓN ASISTENCIA DE TROPA (TARJETAS ORIGINALES CON TEXTO NEGRO Y ALTO CONTRASTE) */}
        <section className="space-y-3">
          <div className="bg-gray-800 p-4 rounded-t-3xl flex justify-between items-center">
            <h2 className="text-xl font-bold text-white uppercase tracking-tighter">Asistencia de Tropa ({tropa.length} Bomberos)</h2>
          </div>

          {tropa.map((b, i) => (
            <div key={b.id} className="bg-white border-2 border-gray-300 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                
                {/* NUMERO Y NOMBRE */}
                <div className="flex items-center gap-3 min-w-[280px]">
                  <div className="w-8 h-8 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-sm shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <div style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase tracking-tight">
                      {b.nombre}
                    </div>
                    <div style={{ color: '#dc2626', fontWeight: '900' }} className="text-xs uppercase">
                      {b.cargo}
                    </div>
                  </div>
                </div>

                {/* SELECTOR PRESENTE / AUSENTE */}
                <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-xl border border-gray-300 shrink-0">
                  <input 
                    type="checkbox" 
                    checked={b.asistio} 
                    onChange={() => toggleAsistencia(b.id)} 
                    className="w-5 h-5 accent-red-600 cursor-pointer"
                  />
                  <span style={{ color: b.asistio ? '#047857' : '#64748b', fontWeight: '900' }} className="text-xs uppercase">
                    {b.asistio ? "PRESENTE" : "AUSENTE"}
                  </span>
                </div>

                {/* CAMPO OBSERVACIONES */}
                <div className="w-full md:flex-1">
                  <input 
                    type="text" 
                    placeholder="Observaciones de asistencia / atrasos..." 
                    value={b.obs}
                    onChange={(e) => manejarObsTropa(b.id, e.target.value)}
                    style={{ color: '#000000', backgroundColor: '#ffffff', borderColor: '#94a3b8', borderWidth: '2px', fontWeight: 'bold' }}
                    className="w-full p-2.5 rounded-xl text-xs outline-none focus:border-gray-900 placeholder:text-gray-400"
                  />
                </div>

              </div>
            </div>
          ))}
        </section>

        {/* INVENTARIO DE UNIDADES (PROTOTIPO ORIGINAL) */}
        <section>
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-gray-800 p-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Inventario de Unidades</h2>
                <p className="text-gray-400 text-xs">Total: 12 Unidades Operativas</p>
              </div>
            </div>

            <div className="p-4 grid grid-cols-1 gap-3 bg-gray-50">
              {listadoUnidades.map((unidad, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="bg-red-600 text-white w-12 h-12 flex items-center justify-center rounded-xl font-black italic">
                        {unidad}
                      </span>
                      <div>
                        <h3 className="font-bold text-gray-800 uppercase">Unidad {unidad}</h3>
                        <p className="text-[10px] text-gray-400 uppercase font-bold">Vehículo de Emergencia</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 flex-1 justify-end">
                      <div className="flex flex-col" style={{ minWidth: '120px' }}>
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Al Recibir</label>
                        <select 
                          value={unidadesData[unidad]?.recibir || "OPERATIVO"}
                          onChange={(e) => manejarUnidad(unidad, 'recibir', e.target.value)}
                          className="text-xs p-2 border-b-2 border-gray-100 outline-none font-bold text-gray-700 cursor-pointer"
                        >
                          <option>OPERATIVO</option>
                          <option className="text-red-600">NO OPERATIVO</option>
                        </select>
                      </div>

                      <div className="flex flex-col" style={{ minWidth: '120px' }}>
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Al Entregar</label>
                        <select 
                          value={unidadesData[unidad]?.entregar || "SIN NOVEDAD"}
                          onChange={(e) => manejarUnidad(unidad, 'entregar', e.target.value)}
                          className="text-xs p-2 border-b-2 border-gray-100 outline-none font-bold text-gray-700 cursor-pointer"
                        >
                          <option>SIN NOVEDAD</option>
                          <option className="text-red-600">NO OPERATIVO</option>
                        </select>
                      </div>

                      <div className="flex flex-col flex-1" style={{ minWidth: '200px' }}>
                        <label className="text-[10px] font-bold text-gray-400 uppercase">Novedades Mecánicas</label>
                        <input 
                          type="text" 
                          placeholder="Escriba novedad técnica aquí..." 
                          value={unidadesData[unidad]?.nov || ""}
                          onChange={(e) => manejarUnidad(unidad, 'nov', e.target.value)}
                          className="text-xs p-2 border-b-2 border-gray-100 focus:border-red-500 outline-none transition-all font-bold text-gray-800"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EQUIPOS CRÍTICOS */}
        <section>
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-blue-900 p-4 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white uppercase tracking-wide">Equipos Críticos y Herramientas</h2>
            </div>

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50">
              {listadoEquipos.map((equipo, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-gray-700 uppercase text-sm">{equipo}</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Al Recibir</label>
                      <select 
                        value={equiposData[equipo]?.recibir || "OPERATIVO"}
                        onChange={(e) => manejarEquipo(equipo, 'recibir', e.target.value)}
                        className="text-xs p-2 border-b-2 border-gray-100 outline-none font-bold text-blue-900 bg-transparent cursor-pointer"
                      >
                        <option>OPERATIVO</option>
                        <option className="text-red-600">NO OPERATIVO</option>
                      </select>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Al Entregar</label>
                      <select 
                        value={equiposData[equipo]?.entregar || "SIN NOVEDAD"}
                        onChange={(e) => manejarEquipo(equipo, 'entregar', e.target.value)}
                        className="text-xs p-2 border-b-2 border-gray-100 outline-none font-bold text-blue-900 bg-transparent cursor-pointer"
                      >
                        <option>SIN NOVEDAD</option>
                        <option className="text-red-600">NO OPERATIVO</option>
                      </select>
                    </div>
                  </div>

                  <input 
                    type="text" 
                    placeholder="Novedades técnicas del equipo..." 
                    value={equiposData[equipo]?.nov || ""}
                    onChange={(e) => manejarEquipo(equipo, 'nov', e.target.value)}
                    className="text-xs p-2 bg-gray-50 border border-gray-100 rounded-lg outline-none font-bold text-gray-800"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACTIVIDADES Y NOVEDADES */}
        <section className="space-y-8">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-green-700 p-4">
              <h2 className="text-xl font-bold text-white uppercase tracking-wide">Actividades Internas</h2>
            </div>
            <div className="p-6">
              <textarea 
                value={actividades}
                onChange={(e) => setActividades(e.target.value)}
                className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl h-40 focus:border-green-600 outline-none transition-all text-gray-800 font-bold text-sm"
                placeholder="Describa las actividades realizadas por el equipo durante el turno..."
              ></textarea>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-red-800 p-4">
              <h2 className="text-xl font-bold text-white uppercase tracking-wide">Novedades del Turno de Guardia</h2>
            </div>
            <div className="p-6">
              <textarea 
                value={novedades}
                onChange={(e) => setNovedades(e.target.value)}
                className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl h-48 focus:border-red-800 outline-none transition-all text-gray-800 font-bold text-sm"
                placeholder="Escriba detalladamente cualquier novedad ocurrida en la guardia..."
              ></textarea>
            </div>
          </div>
        </section>

        {/* CÁMARA / FOTOS DE LA GUARDIA */}
        <section className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden p-6 space-y-4">
          <h2 className="text-lg font-black text-gray-900 uppercase">Cargar Fotos de Guardia</h2>
          <input 
            type="file" 
            accept="image/*" 
            multiple 
            onChange={manejarFotos}
            className="block w-full text-xs text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-gray-800 file:text-white hover:file:bg-gray-900 cursor-pointer"
          />

          {fotos.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              {fotos.map((foto, idx) => (
                <div key={idx} className="relative rounded-xl overflow-hidden border-2 border-gray-300">
                  <img src={foto} alt="Evidencia" className="w-full h-24 object-cover" />
                  <button 
                    type="button" 
                    onClick={() => setFotos(prev => prev.filter((_, i) => i !== idx))}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center font-bold text-[10px] cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* NOTIFICACIÓN DE GUARDADO */}
        {guardadoExitoso && (
          <div className="bg-emerald-50 border-2 border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <p className="font-black text-xs uppercase">Informe de Guardia Guardado Exitosamente</p>
            </div>
          </div>
        )}

        {/* BOTONES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-20">
          <button 
            onClick={guardarReporte}
            className="bg-red-600 text-white w-full py-5 rounded-2xl text-lg font-black shadow-xl hover:bg-red-700 active:scale-95 transition-all uppercase cursor-pointer"
          >
            💾 Guardar Informe ({guardiaActiva})
          </button>

          <button 
            onClick={generarPDFGuardia}
            disabled={!guardadoExitoso}
            className={`w-full py-5 rounded-2xl text-lg font-black shadow-xl transition-all uppercase flex items-center justify-center gap-2 ${
              guardadoExitoso 
                ? "bg-slate-800 text-white hover:bg-slate-900 active:scale-95 cursor-pointer" 
                : "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300"
            }`}
          >
            📄 Generar PDF de Guardia
          </button>
        </div>

      </div>
    </main>
  );
}