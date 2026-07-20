"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { jsPDF } from "jspdf";

interface Parte {
  id: string;
  numParte: string;
  guardia: string;
  fecha: string;
  hora: string;
  tipo: string;
  base: string;
  direccion: string;
  resultado: string;
}

export default function PartesRegistrados() {
  const [guardiaActiva, setGuardiaActiva] = useState("GUARDIA 1");
  const [busqueda, setBusqueda] = useState("");

  // Lista simulada de partes registrados en el sistema
  const [listaPartes, setListaPartes] = useState<Parte[]>([
    {
      id: "1",
      numParte: "PARTE-2026-001",
      guardia: "GUARDIA 1",
      fecha: "2026-07-19",
      hora: "14:30",
      tipo: "INCENDIO ESTRUCTURAL",
      base: "BASE CENTRAL",
      direccion: "Av. Guayaquil y Velasco Ibarra",
      resultado: "Controlado sin víctimas registradas."
    },
    {
      id: "2",
      numParte: "PARTE-2026-002",
      guardia: "GUARDIA 1",
      fecha: "2026-07-19",
      hora: "18:15",
      tipo: "ACCIDENTE DE TRÁNSITO",
      base: "BASE SAN BASILIO",
      direccion: "Vía a Quevedo Km 2",
      resultado: "Atención a paciente con heridas leves y limpieza de calzada."
    },
    {
      id: "3",
      numParte: "PARTE-2026-003",
      guardia: "GUARDIA 2",
      fecha: "2026-07-18",
      hora: "09:10",
      tipo: "AUXILIO MÉDICO",
      base: "BASE CENTRAL",
      direccion: "Sector San José, Calle Principal",
      resultado: "Traslado de paciente al Hospital Básico."
    }
  ]);

  useEffect(() => {
    // Leer la guardia activa en sesión
    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    if (guardiaGuardada) {
      setGuardiaActiva(guardiaGuardada);
    }
  }, []);

  // Función para re-generar y descargar el PDF de un parte de la lista
  const regenerarPDF = (parte: Parte) => {
    const doc = new jsPDF();

    doc.setFillColor(234, 88, 12);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("PARTE DE INTERVENCIÓN", 20, 18);
    
    doc.setFontSize(10);
    doc.text("CUERPO DE BOMBEROS EL EMPALME", 20, 26);
    doc.setFontSize(11);
    doc.text(`REGISTRO: ${parte.guardia.toUpperCase()}`, 20, 33);
    doc.text(`N°: ${parte.numParte}`, 160, 25);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    let y = 52;

    const fila = (label: string, valor: string) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${label}:`, 20, y);
      doc.setFont("helvetica", "normal");
      doc.text(`${valor}`, 65, y);
      y += 9;
    };

    fila("GUARDIA A CARGO", parte.guardia);
    fila("FECHA", parte.fecha);
    fila("HORA ALERTA", parte.hora);
    fila("BASE DE ORIGEN", parte.base);
    fila("TIPO DE EMERGENCIA", parte.tipo);
    fila("DIRECCIÓN", parte.direccion);

    y += 5;
    doc.setFont("helvetica", "bold");
    doc.text("RESULTADO FINAL:", 20, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.text(parte.resultado, 20, y);

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.text(`Documento Oficial - ${parte.guardia} - Generado el: ${new Date().toLocaleString()}`, 105, 290, { align: "center" });

    doc.save(`Reimpresion_${parte.numParte}.pdf`);
  };

  // Filtrado de partes según lo que escriba el usuario y la guardia activa
  const partesFiltrados = listaPartes.filter((p) => {
    const coincideTexto = 
      p.numParte.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.tipo.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.direccion.toLowerCase().includes(busqueda.toLowerCase());
    return coincideTexto;
  });

  return (
    <main className="min-h-screen bg-slate-100 font-sans pb-20 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* ENCABEZADO */}
        <header className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📂</span>
            <div>
              <h1 className="text-xl font-black uppercase tracking-tighter italic">Historial de Partes</h1>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Registros de Intervención</p>
            </div>
          </div>
          <div className="bg-slate-800 px-4 py-2 rounded-2xl border border-slate-700 text-center sm:text-right">
            <span className="block text-[8px] font-black uppercase text-slate-400">Sesión Actual</span>
            <span className="font-black text-xs uppercase text-yellow-400">
              🛡️ {guardiaActiva}
            </span>
          </div>
        </header>

        {/* BARRA DE BÚSQUEDA */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3">
          <span className="text-slate-400 text-lg">🔍</span>
          <input 
            type="text" 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por N° de parte, tipo de emergencia o dirección..."
            className="w-full bg-transparent outline-none font-medium text-sm text-slate-700 placeholder:text-slate-400"
          />
          {busqueda && (
            <button onClick={() => setBusqueda("")} className="text-xs font-bold text-slate-400 hover:text-slate-600">
              ✖
            </button>
          )}
        </div>

        {/* LISTA DE TARJETAS DE PARTES */}
        <div className="space-y-4">
          {partesFiltrados.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center border border-slate-200 space-y-2">
              <span className="text-4xl block">📭</span>
              <p className="font-bold text-slate-600 text-sm uppercase">No se encontraron partes guardados</p>
              <p className="text-slate-400 text-xs">Intenta cambiar el término de búsqueda.</p>
            </div>
          ) : (
            partesFiltrados.map((parte) => (
              <div 
                key={parte.id} 
                className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:border-orange-500/50 transition-all space-y-4"
              >
                {/* Cabecera de la Tarjeta */}
                <div className="flex flex-wrap justify-between items-start gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="inline-block bg-orange-100 text-orange-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
                      {parte.tipo}
                    </span>
                    <h3 className="text-lg font-black text-slate-800 tracking-tight">{parte.numParte}</h3>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-black text-slate-400 uppercase">{parte.fecha} &bull; {parte.hora}</span>
                    <span className="inline-block bg-slate-100 text-slate-600 text-[9px] font-bold px-2 py-0.5 rounded-md uppercase mt-0.5">
                      {parte.guardia}
                    </span>
                  </div>
                </div>

                {/* Detalles principales */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">Base de Origen</span>
                    <p className="font-bold text-slate-700">{parte.base}</p>
                  </div>
                  <div>
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">Ubicación / Dirección</span>
                    <p className="font-bold text-slate-700">{parte.direccion}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">Resultado</span>
                    <p className="font-medium text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 mt-1">
                      {parte.resultado}
                    </p>
                  </div>
                </div>

                {/* Acciones de la Tarjeta */}
                <div className="pt-2 flex justify-end gap-3">
                  <button 
                    onClick={() => regenerarPDF(parte)}
                    className="bg-slate-800 text-white px-4 py-2.5 rounded-xl text-xs font-black hover:bg-slate-900 active:scale-95 transition-all flex items-center gap-2 uppercase tracking-wider"
                  >
                    📄 Descargar PDF
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* NAVEGACIÓN DE REGRESO */}
        <div className="pt-4">
          <Link href="/jefe" className="block text-center py-4 bg-slate-200 text-slate-700 font-black text-xs uppercase tracking-widest rounded-2xl border border-slate-300 shadow-inner hover:bg-slate-300 active:scale-[0.99] transition-all">
            ⬅ Volver al Panel de Guardia
          </Link>
        </div>

      </div>
    </main>
  );
}