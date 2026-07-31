"use client";
import { useState, useEffect } from 'react';
import { personalPorGuardia } from '../data/personal';

interface BomberoEntrenamiento {
  id: number;
  nombre: string;
}

interface RegistroEntrenamiento {
  id: string;
  fecha: string;
  tema: string;
  participantes: string[];
  guardia: string;
}

export default function RegistroEntrenamientosPage() {
  const [guardiaActiva, setGuardiaActiva] = useState("GUARDIA 1");
  const [personalGuardia, setPersonalGuardia] = useState<BomberoEntrenamiento[]>([]);
  const [fechaEntrenamiento, setFechaEntrenamiento] = useState("");
  const [temaEntrenamiento, setTemaEntrenamiento] = useState("");
  const [participantesSeleccionados, setParticipantesSeleccionados] = useState<string[]>([]);
  const [historialEntrenamientos, setHistorialEntrenamientos] = useState<RegistroEntrenamiento[]>([]);
  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  useEffect(() => {
    const date = new Date();
    setFechaEntrenamiento(date.toISOString().split('T')[0]);

    // Detectar la guardia que inició sesión
    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    const gActiva = guardiaGuardada || "GUARDIA 1";
    setGuardiaActiva(gActiva);

    // Cargar dinámicamente el personal correspondiente a la guardia activa
    const personalCargado = personalPorGuardia[gActiva] || [];
    setPersonalGuardia(personalCargado);

    // Cargar historial de entrenamientos de la guardia activa
    const historialGuardado = localStorage.getItem(`entrenamientos_${gActiva}`);
    if (historialGuardado) {
      setHistorialEntrenamientos(JSON.parse(historialGuardado));
    }
  }, []);

  const toggleParticipante = (nombre: string) => {
    setParticipantesSeleccionados(prev => 
      prev.includes(nombre) 
        ? prev.filter(n => n !== nombre) 
        : [...prev, nombre]
    );
  };

  const seleccionarTodos = () => {
    if (participantesSeleccionados.length === personalGuardia.length) {
      setParticipantesSeleccionados([]);
    } else {
      setParticipantesSeleccionados(personalGuardia.map(b => b.nombre));
    }
  };

  const obtenerEntrenamientosMesActual = (nombre: string) => {
    const mesActual = new Date().getMonth();
    const anioActual = new Date().getFullYear();

    return historialEntrenamientos.filter(ent => {
      const fechaEnt = new Date(ent.fecha);
      return (
        fechaEnt.getMonth() === mesActual &&
        fechaEnt.getFullYear() === anioActual &&
        ent.participantes.includes(nombre)
      );
    }).length;
  };

  const guardarEntrenamiento = (e: React.FormEvent) => {
    e.preventDefault();
    if (!temaEntrenamiento.trim() || participantesSeleccionados.length === 0) return;

    const nuevoRegistro: RegistroEntrenamiento = {
      id: Date.now().toString(),
      fecha: fechaEntrenamiento,
      tema: temaEntrenamiento.toUpperCase(),
      participantes: participantesSeleccionados,
      guardia: guardiaActiva
    };

    const nuevoHistorial = [nuevoRegistro, ...historialEntrenamientos];
    setHistorialEntrenamientos(nuevoHistorial);
    localStorage.setItem(`entrenamientos_${guardiaActiva}`, JSON.stringify(nuevoHistorial));

    setGuardadoExitoso(true);
    setTemaEntrenamiento("");
    setParticipantesSeleccionados([]);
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
              🚒 CONTROL DE CAPACITACIONES • {guardiaActiva}
            </div>
            <h1 className="text-xl font-black uppercase tracking-tight text-white">Registro de Entrenamientos Mensuales</h1>
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-1">Meta Obligatoria: 4 Entrenamientos por Bombero al Mes</p>
          </div>
          <span className="text-4xl">🏋️‍♂️</span>
        </header>

        <form onSubmit={guardarEntrenamiento} className="bg-white p-6 md:p-8 rounded-b-3xl shadow-xl space-y-8 border-2 border-slate-300">
          
          {/* SECCIÓN 1: PROGRESO Y META DEL MES */}
          <section className="space-y-4">
            <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
              Estado de Cumplimiento Mensual del Personal ({personalGuardia.length} Bomberos)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {personalGuardia.map((b) => {
                const realizados = obtenerEntrenamientosMesActual(b.nombre);
                const completado = realizados >= 4;

                return (
                  <div key={b.id} className="p-3.5 rounded-2xl border-2 border-slate-300 bg-slate-50 flex items-center justify-between gap-3">
                    <div>
                      <p style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">{b.nombre}</p>
                    </div>

                    <div className="text-right">
                      <span 
                        style={{
                          backgroundColor: completado ? '#16a34a' : '#0f172a',
                          color: '#ffffff'
                        }}
                        className="text-xs font-black px-3 py-1 rounded-xl inline-block mb-1"
                      >
                        {realizados} / 4 Sesiones
                      </span>
                      <p style={{ color: completado ? '#15803d' : '#d97706', fontWeight: '900' }} className="text-[10px] uppercase">
                        {completado ? "✅ Meta Cumplida" : `Faltan ${4 - realizados}`}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* SECCIÓN 2: REGISTRO DE NUEVA SESIÓN */}
          <section className="space-y-4 border-t-2 border-slate-200 pt-6">
            <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
              Registrar Entrenamiento del Día
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5 md:col-span-1">
                <label style={estiloLabel}>Fecha del Entrenamiento</label>
                <input 
                  type="date" 
                  value={fechaEntrenamiento} 
                  onChange={(e) => setFechaEntrenamiento(e.target.value)} 
                  style={estiloInput}
                  className="p-3 rounded-xl text-xs outline-none"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label style={estiloLabel}>Tema / Instrucción Impartida</label>
                <input 
                  type="text" 
                  value={temaEntrenamiento} 
                  onChange={(e) => setTemaEntrenamiento(e.target.value)} 
                  placeholder="Ej: Manejo de Mangueras / Entrada Forzada / Uso de ERA..." 
                  style={estiloInput}
                  className="p-3 rounded-xl text-xs outline-none placeholder:text-slate-400"
                  required
                />
              </div>
            </div>
          </section>

          {/* SECCIÓN 3: SELECCIONAR PARTICIPANTES */}
          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <label style={estiloLabel}>Seleccionar Personal que Entrenó Hoy</label>
              <button 
                type="button" 
                onClick={seleccionarTodos}
                style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
                className="text-[10px] px-3 py-1.5 rounded-lg uppercase shadow-sm cursor-pointer"
              >
                {participantesSeleccionados.length === personalGuardia.length ? "Desmarcar Todos" : "Marcar Todos"}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {personalGuardia.map((b) => {
                const estaSeleccionado = participantesSeleccionados.includes(b.nombre);

                return (
                  <div 
                    key={b.id}
                    onClick={() => toggleParticipante(b.nombre)}
                    style={{
                      borderColor: estaSeleccionado ? '#dc2626' : '#cbd5e1',
                      backgroundColor: estaSeleccionado ? '#fef2f2' : '#ffffff',
                      borderWidth: '2px'
                    }}
                    className="p-3 rounded-xl cursor-pointer flex items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        checked={estaSeleccionado}
                        onChange={() => {}} 
                        className="w-5 h-5 accent-red-600 cursor-pointer"
                      />
                      <div>
                        <p style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">{b.nombre}</p>
                      </div>
                    </div>

                    <span 
                      style={{ color: estaSeleccionado ? '#dc2626' : '#94a3b8', fontWeight: '900' }}
                      className="text-xs uppercase"
                    >
                      {estaSeleccionado ? "ASISTIÓ" : "NO ASISTIÓ"}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* MENSAJE DE ÉXITO */}
          {guardadoExitoso && (
            <div style={{ backgroundColor: '#ecfdf5', borderColor: '#6ee7b7', color: '#064e3b' }} className="border-2 p-4 rounded-2xl flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-black text-xs uppercase tracking-tight">Entrenamiento Registrado Correctamente</p>
                <p style={{ color: '#047857' }} className="text-[10px] font-bold uppercase">
                  Se ha sumado la asistencia al acumulado mensual para el informe de Talento Humano
                </p>
              </div>
            </div>
          )}

          {/* BOTÓN DE ACCIÓN */}
          <div className="pt-2">
            <button 
              type="submit" 
              style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
              className="w-full py-5 rounded-2xl text-lg shadow-xl hover:bg-slate-900 active:scale-95 transition-all uppercase cursor-pointer"
            >
              💾 Registrar Entrenamiento
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}