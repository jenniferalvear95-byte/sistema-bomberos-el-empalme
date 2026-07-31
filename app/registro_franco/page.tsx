"use client";
import { useState, useEffect } from 'react';
import { personalPorGuardia, Bombero } from '../data/personal';

interface ActivacionFranco {
  id: string;
  fecha: string;
  motivo: string;
  horaLlamado: string;
  horaPresentacion: string;
  horaCulminacion: string;
  horasServicio: string;
  nombrePersonal: string;
  grupoGuardia: string;
  observaciones: string;
}

export default function Anexo8RegistroFrancosPage() {
  const [mes, setMes] = useState("JULIO");
  const [anio, setAnio] = useState("2026");
  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  // LISTA COMPLETA DE TODOS LOS BOMBEROS INSTITUCIONALES (TODAS LAS GUARDIAS)
  const [todosLosBomberos, setTodosLosBomberos] = useState<string[]>([]);

  // LISTA DINÁMICA DE ACTIVACIONES REGISTRADAS
  const [activaciones, setActivaciones] = useState<ActivacionFranco[]>([]);

  // ESTADO DEL FORMULARIO ACTUAL (UNA SOLA ACTIVACIÓN A LA VEZ)
  const [fecha, setFecha] = useState("");
  const [motivo, setMotivo] = useState("");
  const [horaLlamado, setHoraLlamado] = useState("");
  const [horaPresentacion, setHoraPresentacion] = useState("");
  const [horaCulminacion, setHoraCulminacion] = useState("");
  const [nombrePersonal, setNombrePersonal] = useState("");
  const [grupoGuardia, setGrupoGuardia] = useState("GUARDIA 1");
  const [observaciones, setObservaciones] = useState("");

  useEffect(() => {
    const meses = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];
    const fechaActual = new Date();
    setMes(meses[fechaActual.getMonth()]);
    setAnio(fechaActual.getFullYear().toString());
    setFecha(fechaActual.toISOString().split('T')[0]);

    // Consolida todo el personal de todas las guardias sin duplicados
    const listaCompleta: string[] = [];
    Object.values(personalPorGuardia).forEach((lista: Bombero[]) => {
      lista.forEach((b: Bombero) => {
        if (!listaCompleta.includes(b.nombre)) {
          listaCompleta.push(b.nombre);
        }
      });
    });
    setTodosLosBomberos(listaCompleta);
  }, []);

  // Cálculo automático de horas de servicio
  const calcularHorasServicio = (inicio: string, fin: string) => {
    if (!inicio || !fin) return "";
    const [h1, m1] = inicio.split(":").map(Number);
    const [h2, m2] = fin.split(":").map(Number);

    let t1 = h1 * 60 + m1;
    let t2 = h2 * 60 + m2;

    if (t2 < t1) t2 += 24 * 60; // Cruce de medianoche

    const difMinutos = t2 - t1;
    const hrs = Math.floor(difMinutos / 60);
    const mins = difMinutos % 60;

    return `${hrs}h ${mins > 0 ? `${mins}m` : ''}`.trim();
  };

  const horasCalculadasActuales = calcularHorasServicio(horaPresentacion, horaCulminacion);

  // AGREGAR ACTIVACIÓN A LA LISTA
  const agregarActivacion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!motivo.trim() || !nombrePersonal.trim()) return;

    const nuevaActivacion: ActivacionFranco = {
      id: Date.now().toString(),
      fecha,
      motivo: motivo.toUpperCase(),
      horaLlamado,
      horaPresentacion,
      horaCulminacion,
      horasServicio: horasCalculadasActuales || "0h",
      nombrePersonal: nombrePersonal.toUpperCase(),
      grupoGuardia,
      observaciones: observaciones.toUpperCase()
    };

    setActivaciones(prev => [...prev, nuevaActivacion]);
    setGuardadoExitoso(false);

    // LIMPIAR CAMPOS PARA LA SIGUIENTE ACTIVACIÓN
    setMotivo("");
    setHoraLlamado("");
    setHoraPresentacion("");
    setHoraCulminacion("");
    setNombrePersonal("");
    setObservaciones("");
  };

  const eliminarActivacion = (id: string) => {
    setActivaciones(prev => prev.filter(a => a.id !== id));
  };

  const guardarRegistroGeneral = () => {
    if (activaciones.length === 0) return;
    // Guardar lista en localStorage para consulta de Talento Humano
    localStorage.setItem(`anexo8_${mes}_${anio}`, JSON.stringify(activaciones));
    setGuardadoExitoso(true);
  };

  const estiloLabel = { color: '#000000', fontWeight: '900', fontSize: '11px', textTransform: 'uppercase' as const };
  const estiloInput = { color: '#000000', backgroundColor: '#ffffff', borderColor: '#94a3b8', borderWidth: '2px', fontWeight: 'bold' };

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* ENCABEZADO */}
        <header style={{ backgroundColor: '#0f172a' }} className="p-6 rounded-t-3xl text-white shadow-lg flex justify-between items-center">
          <div>
            <div style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }} className="inline-block text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              📜 REGISTRO OPERATIVO
            </div>
            <h1 className="text-xl font-black uppercase tracking-tight text-white">
              Anexo 8. Registro de Activación del Personal Franco Disponible
            </h1>
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-1">
              Control de Convocatorias y Horas de Servicio
            </p>
          </div>
          <span className="text-4xl">🚨</span>
        </header>

        <div className="bg-white p-6 md:p-8 rounded-b-3xl shadow-xl space-y-8 border-2 border-slate-300">
          
          {/* SECCIÓN CABECERA: MES Y AÑO */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b-2 border-slate-200 pb-4">
            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Mes de Control</label>
              <select 
                value={mes} 
                onChange={(e) => setMes(e.target.value)}
                style={estiloInput}
                className="p-3 rounded-xl text-xs outline-none cursor-pointer uppercase font-black"
              >
                {["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"].map(m => (
                  <option key={m} value={m} style={{ color: '#000000' }}>{m}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Año</label>
              <input 
                type="text" 
                value={anio} 
                onChange={(e) => setAnio(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl text-xs outline-none"
                required
              />
            </div>
          </section>

          {/* FORMULARIO INTERACTIVO DE REGISTRO PASO A PASO */}
          <form onSubmit={agregarActivacion} className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-300 space-y-4">
            <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
              ➕ Registrar Nueva Activación
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Fecha de Activación</label>
                <input 
                  type="date" 
                  value={fecha} 
                  onChange={(e) => setFecha(e.target.value)} 
                  style={estiloInput}
                  className="p-2.5 rounded-xl text-xs outline-none"
                  required
                />
              </div>

              {/* DESPLEGABLE CON LA LISTA COMPLETA INSTITUCIONAL */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label style={estiloLabel}>Nombre del Personal Convocado</label>
                <select 
                  value={nombrePersonal} 
                  onChange={(e) => setNombrePersonal(e.target.value)} 
                  style={estiloInput}
                  className="p-2.5 rounded-xl text-xs outline-none cursor-pointer uppercase"
                  required
                >
                  <option value="" style={{ color: '#000000' }}>-- Seleccionar Bombero Convocado --</option>
                  {todosLosBomberos.map((nombre) => (
                    <option key={nombre} value={nombre} style={{ color: '#000000' }}>
                      {nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label style={estiloLabel}>Motivo / Tipo de Activación</label>
                <input 
                  type="text" 
                  placeholder="Ej: Incendio Estructural Nocturno / Apoyo Búsqueda y Rescate..."
                  value={motivo} 
                  onChange={(e) => setMotivo(e.target.value)} 
                  style={estiloInput}
                  className="p-2.5 rounded-xl text-xs outline-none"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Grupo de Guardia Pertenece</label>
                <select 
                  value={grupoGuardia} 
                  onChange={(e) => setGrupoGuardia(e.target.value)}
                  style={estiloInput}
                  className="p-2.5 rounded-xl text-xs outline-none cursor-pointer font-black"
                >
                  <option value="GUARDIA 1">GUARDIA 1</option>
                  <option value="GUARDIA 2">GUARDIA 2</option>
                  <option value="GUARDIA 3">GUARDIA 3</option>
                </select>
              </div>
            </div>

            {/* HORARIOS Y HORAS DE SERVICIO CALCULADAS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Hora Llamado</label>
                <input 
                  type="time" 
                  value={horaLlamado} 
                  onChange={(e) => setHoraLlamado(e.target.value)} 
                  style={estiloInput}
                  className="p-2.5 rounded-xl text-xs outline-none text-center"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Hora Presentación</label>
                <input 
                  type="time" 
                  value={horaPresentacion} 
                  onChange={(e) => setHoraPresentacion(e.target.value)} 
                  style={estiloInput}
                  className="p-2.5 rounded-xl text-xs outline-none text-center"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label style={estiloLabel}>Hora Culminación</label>
                <input 
                  type="time" 
                  value={horaCulminacion} 
                  onChange={(e) => setHoraCulminacion(e.target.value)} 
                  style={estiloInput}
                  className="p-2.5 rounded-xl text-xs outline-none text-center"
                />
              </div>

              <div className="flex flex-col gap-1.5 bg-slate-200 p-2 rounded-xl text-center border border-slate-300">
                <span className="text-[10px] font-black uppercase text-slate-600">Total Horas</span>
                <span style={{ color: '#dc2626', fontWeight: '900' }} className="text-base">
                  {horasCalculadasActuales || "0h"}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label style={estiloLabel}>Observaciones / Detalle de la Actividad</label>
              <input 
                type="text" 
                placeholder="Detalle o novedad breve del servicio..."
                value={observaciones} 
                onChange={(e) => setObservaciones(e.target.value)} 
                style={estiloInput}
                className="p-2.5 rounded-xl text-xs outline-none"
              />
            </div>

            <button 
              type="submit" 
              style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
              className="w-full py-4 rounded-xl text-sm shadow-md hover:bg-slate-900 active:scale-95 transition-all uppercase flex items-center justify-center gap-2 cursor-pointer"
            >
              ➕ Agregar Activación a la Lista
            </button>
          </form>

          {/* LISTA DINÁMICA DE ACTIVACIONES REGISTRADAS */}
          <section className="space-y-4">
            <div className="flex justify-between items-center border-b-2 border-slate-200 pb-2">
              <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase flex items-center gap-2">
                📋 Activaciones Agregadas en el Mes
              </h2>
              <span className="bg-slate-800 text-white text-xs font-black px-3 py-1 rounded-full uppercase">
                {activaciones.length} Registradas
              </span>
            </div>

            {activaciones.length === 0 ? (
              <div className="text-center p-8 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl">
                <span className="text-3xl block mb-1">📭</span>
                <p style={{ color: '#64748b', fontWeight: '800' }} className="text-xs uppercase">
                  No hay activaciones agregadas aún. Ingrese una arriba y presione "Agregar Activación".
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {activaciones.map((act, idx) => (
                  <div key={act.id} className="p-4 rounded-2xl border-2 border-slate-300 bg-white shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center font-black text-[10px]">
                          {idx + 1}
                        </span>
                        <span style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">{act.nombrePersonal}</span>
                        <span style={{ backgroundColor: '#0f172a', color: '#ffffff' }} className="text-[10px] font-black px-2 py-0.5 rounded uppercase">
                          {act.grupoGuardia}
                        </span>
                      </div>
                      <p className="text-xs text-slate-800 font-bold">📌 {act.motivo}</p>
                      <p className="text-[10px] text-slate-500 font-extrabold uppercase">
                        📅 {act.fecha} | Llamado: {act.horaLlamado || '-'} | Presentación: {act.horaPresentacion || '-'} | Culminación: {act.horaCulminacion || '-'}
                      </p>
                      {act.observaciones && (
                        <p className="text-[10px] text-slate-600 font-semibold">📝 {act.observaciones}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 self-end md:self-center">
                      <span style={{ color: '#dc2626', fontWeight: '900' }} className="text-sm bg-red-50 px-3 py-1 rounded-xl border border-red-200">
                        ⏱️ {act.horasServicio}
                      </span>
                      <button 
                        onClick={() => eliminarActivacion(act.id)}
                        className="bg-red-100 text-red-700 hover:bg-red-200 p-2 rounded-xl text-xs font-black transition-all cursor-pointer"
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* MENSAJE DE CONFIRMACIÓN */}
          {guardadoExitoso && (
            <div style={{ backgroundColor: '#ecfdf5', borderColor: '#6ee7b7', color: '#064e3b' }} className="border-2 p-4 rounded-2xl flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-black text-xs uppercase tracking-tight">Registro Guardado Exitosamente</p>
                <p style={{ color: '#047857' }} className="text-[10px] font-bold uppercase">
                  Información registrada para la consolidación e informe de Talento Humano
                </p>
              </div>
            </div>
          )}

          {/* BOTÓN ÚNICO DE GUARDADO */}
          <div className="pt-4 border-t-2 border-slate-200">
            <button 
              type="button"
              onClick={guardarRegistroGeneral}
              disabled={activaciones.length === 0}
              style={{
                backgroundColor: activaciones.length > 0 ? '#0f172a' : '#e2e8f0',
                color: activaciones.length > 0 ? '#ffffff' : '#94a3b8',
                fontWeight: '900'
              }}
              className={`w-full py-5 rounded-2xl text-lg shadow-xl transition-all uppercase flex items-center justify-center gap-2 ${
                activaciones.length > 0 ? "hover:bg-slate-900 active:scale-95 cursor-pointer" : "cursor-not-allowed border border-slate-300"
              }`}
            >
              💾 Guardar Registro
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}