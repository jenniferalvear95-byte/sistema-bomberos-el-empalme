"use client";
import { useState, useEffect } from 'react';

export default function AuditoriaAdministrativa() {
  const [fecha, setFecha] = useState("");
  
  const itemsAuditoria = [
    "Lista de asistencia completa y firmada",
    "Uniforme completo y correcto del personal",
    "Bitácora actualizada del turno anterior",
    "Equipos de protección individual verificados",
    "Inventario de herramientas y equipos",
    "Limpieza de unidades y áreas comunes",
    "Comunicación de novedades internas",
    "Ensayo/entrenamiento realizado (Si aplica)",
    "Reporte de incidentes elaborado (Si aplica)",
    "Coordinación con entidades externas (Si aplica)"
  ];

  useEffect(() => {
    const date = new Date();
    setFecha(date.toISOString().split('T')[0]);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* ENCABEZADO ADMINISTRATIVO */}
        <header className="bg-slate-800 p-6 rounded-t-3xl text-white shadow-lg flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tighter italic">Formato de lista ade chequeo Insi tu</h1>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Control de Calidad de Guardia</p>
          </div>
          <div className="text-right">
            <span className="block text-[10px] font-black uppercase opacity-60">Fecha Auditoría</span>
            <span className="font-bold text-sm">{fecha}</span>
          </div>
        </header>

        <div className="bg-white p-6 rounded-b-3xl shadow-xl">
          
          {/* DATOS DEL AUDITOR */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-slate-500 uppercase">Responsable de la auditoría</label>
              <input type="text" placeholder="Nombre de quien califica..." className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-slate-800 font-bold text-sm" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-slate-500 uppercase">Guardia a Evaluar</label>
              <select className="p-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 outline-none focus:border-slate-800">
                <option>GUARDIA 1</option>
                <option>GUARDIA 2</option>
                <option>GUARDIA 3</option>
               
              </select>
            </div>
          </section>

          {/* TABLA DE CALIFICACIÓN */}
          <section className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-100 text-[10px] font-black uppercase text-slate-400">
                  <th className="py-4 px-2 w-1/2">Ítem de Evaluación</th>
                  <th className="py-4 px-2 text-center">Estado</th>
                  <th className="py-4 px-2">Observaciones</th>
                </tr>
              </thead>
              <tbody>
                {itemsAuditoria.map((item, index) => (
                  <tr key={index} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-2">
                      <span className="text-xs font-bold text-slate-700 uppercase leading-tight">{item}</span>
                    </td>
                    <td className="py-4 px-2">
                      <div className="flex justify-center gap-2">
                        <label className="flex flex-col items-center cursor-pointer group">
                          <input type="radio" name={`item-${index}`} className="hidden peer" />
                          <div className="w-16 py-1 text-[8px] font-black text-center rounded-lg border-2 border-slate-100 text-slate-400 peer-checked:bg-green-600 peer-checked:border-green-600 peer-checked:text-white transition-all">CUMPLE</div>
                        </label>
                        <label className="flex flex-col items-center cursor-pointer group">
                          <input type="radio" name={`item-${index}`} className="hidden peer" />
                          <div className="w-16 py-1 text-[8px] font-black text-center rounded-lg border-2 border-slate-100 text-slate-400 peer-checked:bg-red-600 peer-checked:border-red-600 peer-checked:text-white transition-all">NO CUMPLE</div>
                        </label>
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <input 
                        type="text" 
                        placeholder="Nota opcional..." 
                        className="w-full p-2 bg-transparent border-b border-slate-100 text-xs outline-none focus:border-slate-400 transition-colors"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* ACCIÓN FINAL */}
          <div className="mt-12">
            <button className="w-full bg-slate-800 text-white py-5 rounded-2xl text-xl font-black shadow-2xl hover:bg-slate-900 transition-all uppercase tracking-widest">
              Finalizar
                          </button>
            <p className="text-center text-slate-400 text-[10px] mt-4 font-bold uppercase tracking-widest">
              
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}