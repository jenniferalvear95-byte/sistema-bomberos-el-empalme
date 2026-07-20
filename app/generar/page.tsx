"use client";
import { useState } from 'react';
import { jsPDF } from "jspdf";

export default function GeneradorPDF() {
  const [dato1, setDato1] = useState("");
  const [dato2, setDato2] = useState("");

  const generarPDF = () => {
    const doc = new jsPDF();

    // Configuración estética del PDF
    doc.setFontSize(20);
    doc.setTextColor(220, 38, 38); // Color rojo institucional
    doc.text("CUERPO DE BOMBEROS EL EMPALME", 20, 20);

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("REPORTE GENERADO AUTOMÁTICAMENTE", 20, 30);
    
    doc.line(20, 35, 190, 35); // Línea divisoria

    // Insertar los datos del formulario
    doc.setFont("helvetica", "bold");
    doc.text(`Número de Parte:`, 20, 50);
    doc.setFont("helvetica", "normal");
    doc.text(`${dato1}`, 60, 50);

    doc.setFont("helvetica", "bold");
    doc.text(`Radio Operador:`, 20, 60);
    doc.setFont("helvetica", "normal");
    doc.text(`${dato2}`, 60, 60);

    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text(`Fecha de descarga: ${new Date().toLocaleString()}`, 20, 280);

    // Descargar el archivo
    doc.save(`Reporte_${dato1 || "Sin_Nombre"}.pdf`);
  };

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <span className="text-4xl">📄</span>
          <h1 className="text-2xl font-black uppercase tracking-tighter mt-2 text-slate-800">Generar Reporte PDF</h1>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Número de Parte</label>
            <input 
              type="text" 
              value={dato1}
              onChange={(e) => setDato1(e.target.value)}
              placeholder="Ej: 2026-045"
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-red-600 transition-all font-bold"
            />
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Radio Operador</label>
            <input 
              type="text" 
              value={dato2}
              onChange={(e) => setDato2(e.target.value)}
              placeholder="Nombre del operador"
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-red-600 transition-all font-bold"
            />
          </div>

          <button 
            onClick={generarPDF}
            className="w-full bg-red-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl hover:bg-red-700 active:scale-95 transition-all uppercase tracking-tighter"
          >
            Descargar PDF Ahora
          </button>
        </div>
      </div>
    </main>
  );
}