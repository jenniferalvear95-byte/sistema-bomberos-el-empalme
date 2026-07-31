"use client";
import { useState } from 'react';

interface PersonalIndicador {
  id: number;
  nombre: string;
  cumplimientoGeneral: number;
  practicas: number;
  intervenciones1: number;
  intervenciones2: number;
  observaciones: string;
}

export default function ControlIndicadores() {
  const [mes, setMes] = useState("2026-07");
  const [guardia, setGuardia] = useState("GUARDIA 1");

  const [listaPersonal] = useState<PersonalIndicador[]>([
    { id: 1, nombre: "SBTE. FREDDY VERA SUAREZ", cumplimientoGeneral: 50.00, practicas: 1, intervenciones1: 5, intervenciones2: 3, observaciones: "" },
    { id: 2, nombre: "BOM. STEVEN VELIZ MORA", cumplimientoGeneral: 49.75, practicas: 1, intervenciones1: 8, intervenciones2: 7, observaciones: "" },
    { id: 3, nombre: "ERICK VERA PLUAS", cumplimientoGeneral: 49.75, practicas: 1, intervenciones1: 4, intervenciones2: 8, observaciones: "" },
    { id: 4, nombre: "SBTE. VICENTE ESPINOZA CONFORME", cumplimientoGeneral: 18.25, practicas: 1, intervenciones1: 3, intervenciones2: 6, observaciones: "Partes de emergencias no están al día, dormitorios de personal y útiles de aseo desorden." },
  ]);

  const calcularCumplimientoPracticas = (practicas: number) => Math.min(practicas * 25, 100);

  const obtenerCalificacion = (porcentaje: number) => {
    if (porcentaje < 50) return { texto: "DEFICIENTE", color: "bg-red-600 text-white" };
    if (porcentaje < 80) return { texto: "REGULAR", color: "bg-yellow-500 text-black" };
    return { texto: "SATISFACTORIO", color: "bg-green-600 text-white" };
  };

  const promedioGeneral = (listaPersonal.reduce((acc, curr) => acc + curr.cumplimientoGeneral, 0) / listaPersonal.length).toFixed(2);
  const promedioPracticas = (listaPersonal.reduce((acc, curr) => acc + calcularCumplimientoPracticas(curr.practicas), 0) / listaPersonal.length).toFixed(2);

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-800 p-4 rounded-2xl text-white">
        <div>
          <h2 className="text-lg font-black uppercase tracking-tight">Control de Indicadores de Cumplimiento</h2>
          <p className="text-xs text-slate-300">Evaluación mensual de desempeño y parte operativo</p>
        </div>

        <div className="flex gap-3">
          <input 
            type="month" 
            value={mes} 
            onChange={(e) => setMes(e.target.value)} 
            className="p-2 bg-slate-700 text-white rounded-xl text-xs font-bold outline-none border border-slate-600"
          />
          <select 
            value={guardia} 
            onChange={(e) => setGuardia(e.target.value)} 
            className="p-2 bg-slate-700 text-white rounded-xl text-xs font-bold outline-none border border-slate-600"
          >
            <option>GUARDIA 1</option>
            <option>GUARDIA 2</option>
            <option>GUARDIA 3</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto bg-white border-2 border-slate-300 rounded-2xl shadow-md">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100 text-slate-800 border-b-2 border-slate-300 uppercase font-black text-[11px]">
              <th className="p-3 border-r">N°</th>
              <th className="p-3 border-r">Nombre del Servidor</th>
              <th className="p-3 border-r text-center">Cumplimiento Mes (%)</th>
              <th className="p-3 border-r text-center">Prácticas Realizadas</th>
              <th className="p-3 border-r text-center">% Prácticas</th>
              <th className="p-3 border-r text-center">Calificación</th>
              <th className="p-3 border-r text-center">Intervenciones</th>
              <th className="p-3">Observaciones</th>
            </tr>
          </thead>
          <tbody>
            {listaPersonal.map((item, idx) => {
              const pctPractica = calcularCumplimientoPracticas(item.practicas);
              const califi = obtenerCalificacion(item.cumplimientoGeneral);

              return (
                <tr key={item.id} className="border-b border-slate-200 hover:bg-slate-50 font-bold">
                  <td className="p-3 border-r text-center">{idx + 1}</td>
                  <td className="p-3 border-r uppercase text-slate-900">{item.nombre}</td>
                  <td className="p-3 border-r text-center text-blue-700 font-extrabold">{item.cumplimientoGeneral.toFixed(2)}%</td>
                  <td className="p-3 border-r text-center">{item.practicas}</td>
                  <td className="p-3 border-r text-center">{pctPractica.toFixed(2)}%</td>
                  <td className="p-3 border-r text-center">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase ${califi.color}`}>
                      {califi.texto}
                    </span>
                  </td>
                  <td className="p-3 border-r text-center">{item.intervenciones1 + item.intervenciones2}</td>
                  <td className="p-3 text-slate-600 text-[11px] font-normal italic">{item.observaciones || "Sin novedades"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 bg-green-100 border-2 border-green-400 rounded-2xl flex justify-between items-center">
          <div>
            <span className="block text-xs font-black text-green-900 uppercase">Promedio Grupal Funciones Asignadas</span>
            <span className="text-3xl font-black text-green-800">{promedioGeneral}%</span>
          </div>
          <span className="text-4xl">📈</span>
        </div>

        <div className="p-5 bg-blue-100 border-2 border-blue-400 rounded-2xl flex justify-between items-center">
          <div>
            <span className="block text-xs font-black text-blue-900 uppercase">Promedio Grupal Entrenamientos</span>
            <span className="text-3xl font-black text-blue-800">{promedioPracticas}%</span>
          </div>
          <span className="text-4xl">🎯</span>
        </div>
      </div>

      <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl text-xs text-amber-900 font-bold">
        ⚠️ <strong>OBSERVACIONES DE EVALUACIÓN:</strong> Si alguien justifica la ausencia (enfermedad, comisión de servicio, permiso) se deja constancia y se evalúa aparte. Los no justificados bajan directamente en el puntaje.
      </div>
    </div>
  );
}