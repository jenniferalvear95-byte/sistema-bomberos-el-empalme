"use client";
import { useState, useEffect } from 'react';
import { jsPDF } from "jspdf";

export default function PrototipoCalificacionJefe() {
  const [guardiaActiva, setGuardiaActiva] = useState("GUARDIA 1");
  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  // 1. ESTADOS PARA CAPTURAR NOTAS Y OBS DE TROPA
  const [notasTropa, setNotasTropa] = useState<{ [key: string]: string }>({});
  const [obsTropa, setObsTropa] = useState<{ [key: number]: string }>({});

  // 2. ESTADOS PARA CAPTURAR UNIDADES Y EQUIPOS
  const listadoUnidades = ["U1", "U2", "U3", "U4", "U5", "U6", "U7", "U8", "U9", "U10", "U11", "R01"];
  const listadoEquipos = [
    "Motosierra", "Motor fuera de borda", "Trazadora", "Motor energía", 
    "Bomba mochila", "Bomba motor", "Extricación", "Cascada"
  ];

  const [unidadesData, setUnidadesData] = useState<{ [key: string]: { recibir: string; entregar: string; nov: string } }>({});
  const [equiposData, setEquiposData] = useState<{ [key: string]: { recibir: string; entregar: string; nov: string } }>({});

  // 3. ESTADOS DE TEXTO LIBRE
  const [actividades, setActividades] = useState("");
  const [novedades, setNovedades] = useState("");

  // Emergencias asistidas durante la guardia
  const [emergenciasAtendidas, setEmergenciasAtendidas] = useState([
    { num: "PARTE-2026-001", tipo: "INCENDIO ESTRUCTURAL", hora: "14:30", ubicacion: "Av. Guayaquil" },
    { num: "PARTE-2026-002", tipo: "ACCIDENTE DE TRÁNSITO", hora: "18:15", ubicacion: "Vía a Quevedo Km 2" }
  ]);

  useEffect(() => {
    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    if (guardiaGuardada) {
      setGuardiaActiva(guardiaGuardada);
    }
  }, []);

  // Handlers para Tropa
  const manejarNota = (bomberoId: number, notaNum: number, valor: string) => {
    setNotasTropa(prev => ({ ...prev, [`${bomberoId}-${notaNum}`]: valor }));
  };
  const manejarObs = (bomberoId: number, valor: string) => {
    setObsTropa(prev => ({ ...prev, [bomberoId]: valor }));
  };

  // Handlers para Unidades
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

  // Handlers para Equipos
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

  // FUNCIÓN 1: SOLO GUARDAR
  const guardarReporte = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Guardando calificación e informe completo de la guardia...", {
      guardia: guardiaActiva,
      notasTropa,
      obsTropa,
      unidadesData,
      equiposData,
      actividades,
      novedades,
      emergencias: emergenciasAtendidas
    });
    setGuardadoExitoso(true);
  };

  // FUNCIÓN 2: GENERAR PDF COMPLETO MULTIPÁGINA
  const generarPDFGuardia = () => {
    const doc = new jsPDF();
    let y = 42;

    const revisarSalto = (espacioNecesario: number) => {
      if (y + espacioNecesario > 270) {
        doc.addPage();
        y = 20;
      }
    };

    // ENCABEZADO
    doc.setFillColor(185, 28, 28);
    doc.rect(0, 0, 210, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("INFORME DE EVALUACIÓN DE GUARDIA", 15, 16);
    doc.setFontSize(9);
    doc.text("CUERPO DE BOMBEROS EL EMPALME", 15, 24);
    doc.text(`TURNO: ${guardiaActiva.toUpperCase()}`, 150, 24);

    // 1. EVALUACIÓN DE TROPA (8 BOMBEROS)
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("1. CALIFICACIÓN DEL PERSONAL (TROPA)", 15, y);
    y += 7;

    doc.setFontSize(8);
    doc.setFillColor(240, 240, 240);
    doc.rect(15, y, 180, 6, 'F');
    doc.text("BOMBERO / RANGO", 18, y + 4.5);
    doc.text("NOTAS (P1 - P6)", 95, y + 4.5);
    doc.text("OBSERVACIÓN", 145, y + 4.5);
    y += 8;

    doc.setFont("helvetica", "normal");
    [1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => {
      revisarSalto(7);
      const n1 = notasTropa[`${i}-1`] || "-";
      const n2 = notasTropa[`${i}-2`] || "-";
      const n3 = notasTropa[`${i}-3`] || "-";
      const n4 = notasTropa[`${i}-4`] || "-";
      const n5 = notasTropa[`${i}-5`] || "-";
      const n6 = notasTropa[`${i}-6`] || "-";
      const obs = obsTropa[i] || "Sin novedades";

      doc.text(`Bombero Ejemplo ${i} (Cabo)`, 18, y);
      doc.text(`[${n1}] [${n2}] [${n3}] [${n4}] [${n5}] [${n6}]`, 95, y);
      doc.text(obs.substring(0, 25), 145, y);
      y += 6;
    });

    y += 5;
    revisarSalto(20);

    // 2. ESTADO DE UNIDADES Y VEHÍCULOS (NUEVO)
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("2. ESTADO DE VEHÍCULOS Y UNIDADES OPERATIVAS", 15, y);
    y += 7;

    doc.setFontSize(8);
    doc.setFillColor(240, 240, 240);
    doc.rect(15, y, 180, 6, 'F');
    doc.text("UNIDAD", 18, y + 4.5);
    doc.text("AL RECIBIR", 55, y + 4.5);
    doc.text("AL ENTREGAR", 95, y + 4.5);
    doc.text("NOVEDADES MECÁNICAS", 135, y + 4.5);
    y += 8;

    doc.setFont("helvetica", "normal");
    listadoUnidades.forEach((u) => {
      revisarSalto(6);
      const rec = unidadesData[u]?.recibir || "OPERATIVO";
      const ent = unidadesData[u]?.entregar || "SIN NOVEDAD";
      const nov = unidadesData[u]?.nov || "Ninguna";

      doc.text(`Unidad ${u}`, 18, y);
      doc.text(rec, 55, y);
      doc.text(ent, 95, y);
      doc.text(nov.substring(0, 30), 135, y);
      y += 6;
    });

    y += 5;
    revisarSalto(20);

    // 3. ESTADO DE EQUIPOS CRÍTICOS Y HERRAMIENTAS (NUEVO)
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("3. HERRAMIENTAS Y EQUIPOS CRÍTICOS", 15, y);
    y += 7;

    doc.setFontSize(8);
    doc.setFillColor(240, 240, 240);
    doc.rect(15, y, 180, 6, 'F');
    doc.text("EQUIPO", 18, y + 4.5);
    doc.text("AL RECIBIR", 65, y + 4.5);
    doc.text("AL ENTREGAR", 105, y + 4.5);
    doc.text("NOVEDAD TÉCNICA", 145, y + 4.5);
    y += 8;

    doc.setFont("helvetica", "normal");
    listadoEquipos.forEach((eq) => {
      revisarSalto(6);
      const rec = equiposData[eq]?.recibir || "OPERATIVO";
      const ent = equiposData[eq]?.entregar || "SIN NOVEDAD";
      const nov = equiposData[eq]?.nov || "Ninguna";

      doc.text(eq, 18, y);
      doc.text(rec, 65, y);
      doc.text(ent, 105, y);
      doc.text(nov.substring(0, 25), 145, y);
      y += 6;
    });

    y += 5;
    revisarSalto(20);

    // 4. EMERGENCIAS ATENDIDAS
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("4. EMERGENCIAS ASISTIDAS EN EL TURNO", 15, y);
    y += 7;
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");

    if (emergenciasAtendidas.length === 0) {
      doc.text("Sin emergencias registradas durante la guardia.", 20, y);
      y += 7;
    } else {
      emergenciasAtendidas.forEach((em) => {
        revisarSalto(6);
        doc.text(`• ${em.num} | ${em.tipo} | ${em.hora} | ${em.ubicacion}`, 20, y);
        y += 6;
      });
    }

    y += 5;
    revisarSalto(20);

    // 5. ACTIVIDADES INTERNAS
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("5. ACTIVIDADES INTERNAS REALIZADAS", 15, y);
    y += 6;
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    const lineasAct = doc.splitTextToSize(actividades || "Sin actividades redactadas.", 180);
    doc.text(lineasAct, 15, y);
    y += (lineasAct.length * 5) + 6;

    revisarSalto(20);

    // 6. NOVEDADES GENERALES DE GUARDIA
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("6. NOVEDADES GENERALES DE LA GUARDIA", 15, y);
    y += 6;
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    const lineasNov = doc.splitTextToSize(novedades || "Sin novedades en personal, unidades ni equipos.", 180);
    doc.text(lineasNov, 15, y);
    y += (lineasNov.length * 5) + 12;

    // PIE DE PÁGINA / FIRMA
    revisarSalto(25);
    doc.setDrawColor(150, 150, 150);
    doc.line(70, y + 10, 140, y + 10);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text(`JEFE DE LA ${guardiaActiva.toUpperCase()}`, 105, y + 15, { align: "center" });
    doc.text("Cuerpo de Bomberos El Empalme", 105, y + 19, { align: "center" });

    doc.save(`Informe_${guardiaActiva.replace(" ", "_")}.pdf`);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header className="border-b-4 border-red-600 pb-4 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">Hoja de Calificación</h1>
            <p className="text-gray-500 font-bold italic">Cuerpo de Bomberos - Registro Operativo</p>
          </div>
          <span className="bg-red-800 text-yellow-300 font-black text-xs px-3 py-1.5 rounded-xl uppercase">
            🛡️ {guardiaActiva}
          </span>
        </header>

        {/* RESUMEN DE EMERGENCIAS ASISTIDAS */}
        <section className="bg-white rounded-3xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-orange-600 p-4 text-white flex justify-between items-center">
            <h2 className="text-lg font-black uppercase tracking-tight">Emergencias Asistidas en Guardia</h2>
            <span className="text-xs bg-orange-800 px-3 py-1 rounded-full font-bold">{emergenciasAtendidas.length} Registradas</span>
          </div>
          <div className="p-4 space-y-2 bg-orange-50/30">
            {emergenciasAtendidas.map((em, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl border border-orange-200 flex justify-between items-center text-xs">
                <div>
                  <span className="font-black text-orange-700 block">{em.num}</span>
                  <span className="font-bold text-gray-800">{em.tipo}</span>
                  <span className="text-gray-500 block">{em.ubicacion}</span>
                </div>
                <span className="bg-gray-100 px-2 py-1 rounded font-bold text-gray-600">{em.hora}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SECCIÓN DE PERSONAL (8 BOMBEROS POR GUARDIA) */}
        <section className="space-y-3">
          <div className="bg-gray-800 p-4 rounded-t-3xl flex justify-between items-center">
            <h2 className="text-xl font-bold text-white uppercase tracking-tighter">Calificación de Tropa</h2>
            <span className="text-xs bg-red-600 text-white px-3 py-1 rounded-full font-bold uppercase">8 Personal Activo</span>
          </div>

          <div className="hidden md:grid grid-cols-12 gap-2 px-6 py-2 bg-gray-200 text-[10px] font-black uppercase text-gray-600">
            <div className="col-span-3">Bombero / Rango</div>
            <div className="col-span-1 text-center">Punt.</div>
            <div className="col-span-1 text-center">Unif.</div>
            <div className="col-span-1 text-center">Disc.</div>
            <div className="col-span-1 text-center">Equip.</div>
            <div className="col-span-1 text-center">Activ.</div>
            <div className="col-span-1 text-center">Aseo</div>
            <div className="col-span-3">Observaciones</div>
          </div>

          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="col-span-3 flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-bold text-xs">
                    {i}
                  </div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm uppercase">Bombero Ejemplo {i}</div>
                    <div className="text-[10px] text-red-600 font-bold uppercase">Cabo</div>
                  </div>
                </div>

                <div className="col-span-6 grid grid-cols-6 gap-1">
                  {[1, 2, 3, 4, 5, 6].map((notaNum) => (
                    <input 
                      key={notaNum}
                      type="number" 
                      placeholder="-"
                      min="1" 
                      max="10"
                      value={notasTropa[`${i}-${notaNum}`] || ""}
                      onChange={(e) => manejarNota(i, notaNum, e.target.value)}
                      className="w-full p-2 text-center bg-gray-50 border border-gray-200 rounded-lg text-sm font-bold focus:border-red-500 outline-none"
                    />
                  ))}
                </div>

                <div className="col-span-3">
                  <input 
                    type="text" 
                    placeholder="Novedades..." 
                    value={obsTropa[i] || ""}
                    onChange={(e) => manejarObs(i, e.target.value)}
                    className="w-full p-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:border-gray-800 outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* INVENTARIO DE UNIDADES (11 UNIDADES + R01) */}
        <section>
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-gray-800 p-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Inventario de Unidades</h2>
                <p className="text-gray-400 text-xs">Total: 12 Unidades Operativas</p>
              </div>
              <div className="text-right text-white">
                <span className="text-xs block opacity-60 uppercase font-bold">Estado General</span>
                <span className="text-green-500 font-bold">12/12 Listas</span>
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
                          className="text-xs p-2 border-b-2 border-gray-100 outline-none font-bold text-gray-700"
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
                          className="text-xs p-2 border-b-2 border-gray-100 outline-none font-bold text-gray-700"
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
                          className="text-xs p-2 border-b-2 border-gray-100 focus:border-red-500 outline-none transition-all"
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
              <span className="text-xs bg-blue-700 text-white px-3 py-1 rounded-full uppercase">Operatividad Técnica</span>
            </div>

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50">
              {listadoEquipos.map((equipo, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-gray-700 uppercase text-sm">{equipo}</h3>
                    <span className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-400 font-bold">HERRAMIENTA</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Al Recibir</label>
                      <select 
                        value={equiposData[equipo]?.recibir || "OPERATIVO"}
                        onChange={(e) => manejarEquipo(equipo, 'recibir', e.target.value)}
                        className="text-xs p-2 border-b-2 border-gray-100 outline-none font-bold text-blue-900 bg-transparent"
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
                        className="text-xs p-2 border-b-2 border-gray-100 outline-none font-bold text-blue-900 bg-transparent"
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
                    className="text-xs p-2 bg-gray-50 border border-gray-100 rounded-lg focus:border-blue-500 outline-none transition-all"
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
                className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl h-40 focus:border-green-600 outline-none transition-all text-gray-700 text-sm"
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
                className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl h-48 focus:border-red-800 outline-none transition-all text-gray-700 text-sm"
                placeholder="Escriba detalladamente cualquier novedad ocurrida en la guardia..."
              ></textarea>
            </div>
          </div>
        </section>

        {/* NOTIFICACIÓN DE GUARDADO */}
        {guardadoExitoso && (
          <div className="bg-emerald-50 border-2 border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <p className="font-black text-xs uppercase">Calificación e Informe Guardados Exitosamente</p>
              <p className="text-[10px] font-bold text-emerald-600 uppercase">Registrado bajo el control de la {guardiaActiva}</p>
            </div>
          </div>
        )}

        {/* BOTONES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-20">
          <button 
            onClick={guardarReporte}
            className="bg-red-600 text-white w-full py-5 rounded-2xl text-lg font-black shadow-xl hover:bg-red-700 active:scale-95 transition-all uppercase"
          >
            💾 Guardar Calificación ({guardiaActiva})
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