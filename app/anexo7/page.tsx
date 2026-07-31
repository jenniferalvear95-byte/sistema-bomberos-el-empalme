"use client";
import { useState } from 'react';

export default function Anexo7FrancoDisponiblePage() {
  const [pestanaActiva, setPestanaActiva] = useState<'normativa' | 'condiciones' | 'procedimiento' | 'responsabilidades'>('normativa');
  const [busqueda, setBusqueda] = useState('');

  const procedimientoPasos = [
    {
      etapa: 1,
      actividad: "Identificar la necesidad operativa (curso, emergencia, traslado, actos cívicos o misión institucional)",
      responsable: "Jefe de Guardia / Radio Operador",
      evidencia: "Parte operativo o comunicación"
    },
    {
      etapa: 2,
      actividad: "Convocar al personal franco disponible correspondiente",
      responsable: "Jefe de Guardia / Talento Humano / Radio Operador",
      evidencia: "Llamada, mensaje o memorando"
    },
    {
      etapa: 3,
      actividad: "Confirmar disponibilidad y hora de presentación",
      responsable: "Servidor convocado",
      evidencia: "Reporte verbal o mensaje"
    },
    {
      etapa: 4,
      actividad: "Registrar la activación del personal convocado",
      responsable: "Jefe de Guardia / Radio Operador",
      evidencia: "Registro de Activación de Francos"
    },
    {
      etapa: 5,
      actividad: "Cumplir la misión o actividad dispuesta",
      responsable: "Servidor convocado",
      evidencia: "Informe o parte de servicio"
    },
    {
      etapa: 6,
      actividad: "Reportar el cumplimiento y cierre de la activación en Bitácora y hoja de control de registro de activación",
      responsable: "Jefe de Guardia",
      evidencia: "Informe de cierre / hoja de control"
    }
  ];

  const condicionesActivacion = [
    {
      titulo: "Capacitaciones Oficiales",
      desc: "Designaciones a cursos, capacitaciones o entrenamientos oficiales dispuestos por la Primera Jefatura o el Departamento de Capacitación."
    },
    {
      titulo: "Emergencias de Gran Magnitud",
      desc: "Emergencias simultáneas o de gran magnitud que demanden la intervención de personal adicional."
    },
    {
      titulo: "Misiones y Traslados",
      desc: "Traslados dentro o fuera del cantón, misiones de auxilio o tareas institucionales asignadas."
    },
    {
      titulo: "Actividades Institucionales",
      desc: "Cumplimiento de misiones institucionales, actividades oficiales, actos cívicos, campañas o disposiciones superiores relacionadas con el servicio bomberil."
    },
    {
      titulo: "Ausencia por Cita Médica (> 2 Horas)",
      desc: "Cuando un servidor laborando deba ausentarse por cita médica por más de 2 horas, designará un reemplazo. Debe informar con anticipación al Jefe de Guardia y mantener comunicación hasta su reincorporación."
    },
    {
      titulo: "Coordinación Compañía San Basilio",
      desc: "El personal de la Compañía San Basilio que deba ausentarse coordinará previamente con su Jefe de Guardia. El reemplazante permanecerá en la central mientras el Jefe asigna un bombero titular para cubrir operativamente San Basilio."
    }
  ];

  const normasLegales = [
    { ref: "Constitución del Ecuador", art: "Art. 227", desc: "La administración pública se rige, entre otros, por el principio de responsabilidad." },
    { ref: "Código Orgánico Administrativo (COA)", art: "Art. 3 y Art. 6", desc: "Principios de gestión administrativa y responsabilidad directa por cumplimiento u omisión de deberes." },
    { ref: "Normas de Control Interno (CGE)", art: "100-01, 600, 600-02, 401-05", desc: "Obligación de mantener registros como evidencia de cumplimiento funcional y seguimiento continuo." },
    { ref: "Ley Orgánica del Servicio Público (LOSEP)", art: "Art. 22 e e) / Art. 25 b)", desc: "Deberes del servidor público y establecimiento de Jornada Especial para garantizar la continuidad del servicio." },
    { ref: "Reglamento a la LOSEP", art: "Art. 25, 215, 217", desc: "Jornada especial continua sin paralización de servicio y evaluación obligatoria del desempeño." },
    { ref: "COESCOP", art: "Art. 252", desc: "Funciones del nivel técnico operativo: informar novedades, notificar infracciones y elaborar partes." },
    { ref: "Resolución Administrativa", art: "N.º 008-YDGR-JCBEE-2025", desc: "Emitida el 10 de noviembre de 2025 por la Jefatura del CBCEE." }
  ];

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* ENCABEZADO INSTITUCIONAL */}
        <header style={{ backgroundColor: '#0f172a' }} className="p-6 rounded-t-3xl text-white shadow-lg flex justify-between items-center">
          <div>
            <div style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }} className="inline-block text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              📜 ANEXO 7 • NORMATIVA INTERNA CBCEE
            </div>
            <h1 className="text-xl font-black uppercase tracking-tight text-white">
              Activación y Control del Personal Franco Disponible
            </h1>
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-1">
              Manual Operativo de Procedimientos y Condiciones
            </p>
          </div>
          <span className="text-4xl">🚨</span>
        </header>

        <div className="bg-white p-6 md:p-8 rounded-b-3xl shadow-xl space-y-6 border-2 border-slate-300">
          
          {/* OBJETIVO Y ALCANCE (TARJETA DESTACADA) */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-300 space-y-1">
              <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase flex items-center gap-2">
                🎯 Objetivo Institucional
              </h3>
              <p style={{ color: '#334155', fontWeight: '600' }} className="text-xs leading-relaxed">
                Establecer el procedimiento para la activación, control y registro del personal operativo en condición de franco disponible, garantizando la continuidad del servicio ante emergencias, capacitaciones o misiones oficiales.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-300 space-y-1">
              <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase flex items-center gap-2">
                📌 Alcance Operativo (Sistema 4x8)
              </h3>
              <p style={{ color: '#334155', fontWeight: '600' }} className="text-xs leading-relaxed">
                Aplica a todo el personal operativo del Cuerpo de Bomberos El Empalme que se encuentre en su período de franco disponible durante los <strong className="text-red-600">primeros cuatro (4) días de descanso</strong>.
              </p>
            </div>
          </section>

          {/* BARRA DE NAVEGACIÓN POR PESTAÑAS */}
          <nav className="flex flex-wrap gap-2 border-b-2 border-slate-200 pb-3">
            {[
              { id: 'normativa', label: '⚖️ Base Legal y Normativa' },
              { id: 'condiciones', label: '📢 Condiciones de Activación' },
              { id: 'procedimiento', label: '⚙️ Flujo del Procedimiento' },
              { id: 'responsabilidades', label: '👥 Responsabilidades y Control' }
            ].map((p) => {
              const activa = pestanaActiva === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setPestanaActiva(p.id as any)}
                  style={{
                    backgroundColor: activa ? '#dc2626' : '#f1f5f9',
                    color: activa ? '#ffffff' : '#000000',
                    fontWeight: '900'
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs uppercase transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  {p.label}
                </button>
              );
            })}
          </nav>

          {/* PESTAÑA 1: BASE LEGAL Y NORMATIVA */}
          {pestanaActiva === 'normativa' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
                  Marco Legal y Sustento Jurídico
                </h2>
                <input 
                  type="text" 
                  placeholder="Buscar norma o artículo..." 
                  value={busqueda} 
                  onChange={(e) => setBusqueda(e.target.value)} 
                  style={{ color: '#000000', borderColor: '#cbd5e1', borderWidth: '2px', fontWeight: 'bold' }}
                  className="p-2 rounded-xl text-xs outline-none w-60 placeholder:text-slate-400"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {normasLegales
                  .filter(n => n.ref.toLowerCase().includes(busqueda.toLowerCase()) || n.desc.toLowerCase().includes(busqueda.toLowerCase()))
                  .map((n, i) => (
                    <div key={i} className="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 space-y-1">
                      <div className="flex justify-between items-center">
                        <span style={{ color: '#dc2626', fontWeight: '900' }} className="text-xs uppercase">{n.ref}</span>
                        <span style={{ backgroundColor: '#0f172a', color: '#ffffff' }} className="px-2 py-0.5 rounded text-[10px] font-black">{n.art}</span>
                      </div>
                      <p style={{ color: '#000000', fontWeight: '700' }} className="text-xs">{n.desc}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* PESTAÑA 2: CONDICIONES DE ACTIVACIÓN */}
          {pestanaActiva === 'condiciones' && (
            <div className="space-y-4">
              <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
                ¿Cuándo se activa al personal Franco Disponible?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {condicionesActivacion.map((c, i) => (
                  <div key={i} className="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center font-black text-xs">
                        {i + 1}
                      </span>
                      <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">{c.titulo}</h3>
                    </div>
                    <p style={{ color: '#334155', fontWeight: '600' }} className="text-xs leading-relaxed pl-8">
                      {c.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PESTAÑA 3: FLUJO DEL PROCEDIMIENTO */}
          {pestanaActiva === 'procedimiento' && (
            <div className="space-y-4 overflow-x-auto">
              <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
                Tabla de Etapas y Trazabilidad del Proceso
              </h2>

              <table className="w-full text-left border-collapse border-2 border-slate-300">
                <thead>
                  <tr className="bg-slate-800 text-white text-[11px] font-black uppercase border-b-2 border-slate-400">
                    <th className="p-3 border-r border-slate-600 text-center w-14" style={{ color: '#ffffff' }}>Etapa</th>
                    <th className="p-3 border-r border-slate-600" style={{ color: '#ffffff' }}>Actividad</th>
                    <th className="p-3 border-r border-slate-600" style={{ color: '#ffffff' }}>Responsable</th>
                    <th className="p-3" style={{ color: '#ffffff' }}>Registro / Evidencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs font-bold text-black">
                  {procedimientoPasos.map((paso) => (
                    <tr key={paso.etapa} className="hover:bg-slate-50">
                      <td style={{ color: '#dc2626' }} className="p-3 border-r border-slate-200 text-center font-black text-sm">
                        {paso.etapa}
                      </td>
                      <td style={{ color: '#000000' }} className="p-3 border-r border-slate-200 font-bold">
                        {paso.actividad}
                      </td>
                      <td className="p-3 border-r border-slate-200">
                        <span style={{ backgroundColor: '#0f172a', color: '#ffffff' }} className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase inline-block">
                          {paso.responsable}
                        </span>
                      </td>
                      <td className="p-3">
                        <span style={{ backgroundColor: '#ecfdf5', color: '#047857', borderColor: '#a7f3d0' }} className="border px-2.5 py-1 rounded-lg text-[10px] font-black uppercase inline-block">
                          📄 {paso.evidencia}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* PESTAÑA 4: RESPONSABILIDADES Y CONTROL */}
          {pestanaActiva === 'responsabilidades' && (
            <div className="space-y-6">
              <h2 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-2">
                Atribuciones por Estructura Organizacional
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { r: "Primera Jefatura", d: "Disponer la aplicación del proceso y supervisar su estricto cumplimiento." },
                  { r: "Jefe de Guardia", d: "Coordinar, convocar y registrar la activación del personal franco disponible." },
                  { r: "Departamento de Talento Humano", d: "Controlar y archivar los registros de activaciones, garantizando la trazabilidad administrativa y evaluación mensual." },
                  { r: "Personal Operativo", d: "Mantener comunicación activa y disponibilidad permanente durante los primeros 4 días de franco." }
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-2xl border-2 border-slate-300 bg-slate-50 space-y-1">
                    <h3 style={{ color: '#dc2626', fontWeight: '900' }} className="text-xs uppercase">
                      {item.r}
                    </h3>
                    <p style={{ color: '#000000', fontWeight: '700' }} className="text-xs">
                      {item.d}
                    </p>
                  </div>
                ))}
              </div>

              {/* DISPOSICIONES FINALES Y FIRMAS OFICIALES */}
              <div className="bg-amber-50 border-2 border-amber-300 p-4 rounded-2xl space-y-2 text-xs">
                <h3 style={{ color: '#b45309', fontWeight: '900' }} className="uppercase flex items-center gap-2">
                  ⚠️ Disposiciones Finales y Régimen Disciplinario
                </h3>
                <p style={{ color: '#78350f', fontWeight: '700' }} className="leading-relaxed">
                  El incumplimiento injustificado a una convocatoria de franco disponible será considerado <strong>falta leve o grave</strong>, conforme al COESCOP y las normas internas institucionales. Cualquier modificación requerirá aprobación formal mediante resolución de la Primera Jefatura.
                </p>
              </div>

              {/* BLOQUE DE RESPONSABLES DE ELABORACIÓN Y APROBACIÓN */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t-2 border-slate-200">
                <div className="p-4 rounded-2xl border-2 border-slate-300 bg-slate-100 text-center space-y-1">
                  <p style={{ color: '#64748b', fontWeight: '900' }} className="text-[10px] uppercase">Elaborado por:</p>
                  <p style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">Sbte. Carlos Choez Bermello</p>
                  <p style={{ color: '#dc2626', fontWeight: '900' }} className="text-[10px] uppercase">JEFE DE LA UATH</p>
                </div>

                <div className="p-4 rounded-2xl border-2 border-slate-300 bg-slate-100 text-center space-y-1">
                  <p style={{ color: '#64748b', fontWeight: '900' }} className="text-[10px] uppercase">Aprobado por:</p>
                  <p style={{ color: '#000000', fontWeight: '900' }} className="text-xs uppercase">TCrnel. Yandri García Rodríguez</p>
                  <p style={{ color: '#dc2626', fontWeight: '900' }} className="text-[10px] uppercase">PRIMER JEFE CBCEE</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}