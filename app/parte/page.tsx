"use client";
import { useState, useEffect } from 'react';
import { jsPDF } from "jspdf";

export default function FormularioParteEmergencia() {
  const [fechaHoy, setFechaHoy] = useState("");
  const [numParte, setNumParte] = useState("");
  
  // Estado para la guardia activa
  const [guardia, setGuardia] = useState("GUARDIA 1");

  // Estado de control para saber si el parte fue guardado
  const [guardadoExitoso, setGuardadoExitoso] = useState(false);
  
  // Estados para los datos del formulario
  const [base, setBase] = useState("BASE CENTRAL");
  const [tipoEmergencia, setTipoEmergencia] = useState("INCENDIO ESTRUCTURAL");
  const [hora, setHora] = useState("");
  const [radioOperador, setRadioOperador] = useState("");
  const [direccion, setDireccion] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [resultado, setResultado] = useState("");

  const unidadesExistentes = ["B-01", "B-02", "B-03", "B-04", "A-01", "A-02", "R-01", "R-02", "T-01", "M-01", "M-02"];

  useEffect(() => {
    const date = new Date();
    setFechaHoy(date.toISOString().split('T')[0]);
    setNumParte(`PARTE-${date.getFullYear()}-001`);

    // Leer la guardia guardada en sesión
    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    if (guardiaGuardada) {
      setGuardia(guardiaGuardada);
    }
  }, []);

  // FUNCIÓN 1: SOLO GUARDAR REGISTRO
  const guardarParte = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Aquí se conectará más adelante con Firebase / Base de Datos
    console.log("Guardando parte en base de datos...", {
      numParte,
      guardia,
      fechaHoy,
      hora,
      base,
      tipoEmergencia,
      radioOperador,
      direccion,
      descripcion,
      resultado
    });

    // Activa la notificación y el botón de descarga
    setGuardadoExitoso(true);
  };

  // FUNCIÓN 2: SOLO DESCARGAR PDF
  const descargarPDF = () => {
    const doc = new jsPDF();

    // Encabezado
    doc.setFillColor(234, 88, 12); // Naranja
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("PARTE DE INTERVENCIÓN", 20, 18);
    
    doc.setFontSize(10);
    doc.text("CUERPO DE BOMBEROS EL EMPALME", 20, 26);
    doc.setFontSize(11);
    doc.text(`REGISTRO: ${guardia.toUpperCase()}`, 20, 33);
    doc.text(`N°: ${numParte}`, 160, 25);

    // Cuerpo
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

    fila("GUARDIA A CARGO", guardia);
    fila("FECHA", fechaHoy);
    fila("HORA ALERTA", hora || "--:--");
    fila("BASE DE ORIGEN", base);
    fila("TIPO DE EMERGENCIA", tipoEmergencia);
    fila("RADIO OPERADOR", radioOperador || "N/A");
    fila("DIRECCIÓN", direccion || "N/A");

    y += 5;
    doc.setFont("helvetica", "bold");
    doc.text("DESCRIPCIÓN NARRATIVA:", 20, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    const descLineas = doc.splitTextToSize(descripcion || "Sin descripción redactada.", 175);
    doc.text(descLineas, 20, y);
    
    y += (descLineas.length * 6) + 10;
    doc.setFont("helvetica", "bold");
    doc.text("RESULTADO FINAL:", 20, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.text(resultado || "Controlado sin novedades particulares.", 20, y);

    // Evidencia Fotográfica
    y += 15;
    if (y > 230) { doc.addPage(); y = 20; }

    doc.setFont("helvetica", "bold");
    doc.text("EVIDENCIA FOTOGRÁFICA ADJUNTA:", 20, y);
    y += 10;

    doc.setDrawColor(200, 200, 200);
    doc.rect(20, y, 80, 45);
    doc.rect(110, y, 80, 45);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("[ ESPACIO PARA FOTO 1 ]", 45, y + 25);
    doc.text("[ ESPACIO PARA FOTO 2 ]", 135, y + 25);

    // Pie de página
    doc.setTextColor(100, 100, 100);
    doc.text(`Documento Oficial - ${guardia} - Generado el: ${new Date().toLocaleString()}`, 105, 290, { align: "center" });

    doc.save(`Parte_${numParte}_${guardia.replace(" ", "_")}.pdf`);
  };

  return (
    <main className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-5xl mx-auto">
        
        {/* ENCABEZADO */}
        <header className="bg-orange-600 p-6 rounded-t-3xl text-white shadow-lg flex justify-between items-center">
          <div>
            <div className="inline-block bg-orange-800 text-yellow-300 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider mb-1">
              🛡️ {guardia}
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tighter italic">Parte de Intervención</h1>
            <p className="text-orange-100 text-[10px] font-bold uppercase tracking-widest">Cuerpo de Bomberos El Empalme</p>
          </div>
          <div className="text-right">
            <label className="block text-[10px] font-black uppercase opacity-70 mb-1">N° de Parte</label>
            <input type="text" value={numParte} readOnly className="bg-orange-800 text-white border-none rounded-lg p-2 text-sm font-bold w-36 text-center outline-none" />
          </div>
        </header>

        <div className="bg-white p-8 rounded-b-3xl shadow-xl space-y-8">
          
          {/* FORMULARIO */}
          <section className="grid grid-cols-1 md:grid-cols-4 gap-6 border-b pb-6">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Base de Origen</label>
              <select value={base} onChange={(e)=>setBase(e.target.value)} className="p-3 bg-gray-50 border-2 border-gray-100 rounded-xl font-bold text-red-600 outline-none">
                <option>BASE CENTRAL</option>
                <option>BASE SAN BASILIO</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Fecha</label>
              <input type="date" value={fechaHoy} onChange={(e)=>setFechaHoy(e.target.value)} className="p-3 bg-gray-50 border-2 border-gray-100 rounded-xl font-bold text-gray-700 outline-none" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Hora Alerta</label>
              <input type="time" value={hora} onChange={(e)=>setHora(e.target.value)} className="p-3 bg-gray-50 border-2 border-gray-100 rounded-xl font-bold text-gray-700 outline-none" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tipo Emergencia</label>
              <select value={tipoEmergencia} onChange={(e)=>setTipoEmergencia(e.target.value)} className="p-3 bg-gray-50 border-2 border-gray-100 rounded-xl font-bold text-gray-700 outline-none">
                <option>INCENDIO ESTRUCTURAL</option>
                <option>ACCIDENTE DE TRÁNSITO</option>
                <option>AUXILIO MÉDICO</option>
              </select>
            </div>
          </section>

          {/* RADIO OPERADOR, DIRECCIÓN Y DESCRIPCIÓN */}
          <section className="space-y-6">
            <div className="flex flex-col gap-1 max-w-sm">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Radio Operador de Turno</label>
              <input type="text" value={radioOperador} onChange={(e)=>setRadioOperador(e.target.value)} placeholder="Nombre del despachador..." className="p-3 bg-gray-50 border-2 border-gray-100 rounded-xl outline-none" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Dirección Exacta</label>
              <input type="text" value={direccion} onChange={(e)=>setDireccion(e.target.value)} placeholder="Ubicación del incidente..." className="p-3 bg-gray-50 border-2 border-gray-100 rounded-xl outline-none" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Descripción</label>
              <textarea value={descripcion} onChange={(e)=>setDescripcion(e.target.value)} className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl h-44 outline-none text-sm" placeholder="Relate las novedades..."></textarea>
            </div>
            <div className="bg-orange-50 p-6 rounded-3xl border-2 border-orange-100">
              <label className="text-[10px] font-black text-orange-800 uppercase tracking-widest mb-2 block">Resultado de la Emergencia</label>
              <input type="text" value={resultado} onChange={(e)=>setResultado(e.target.value)} placeholder="Ej: Controlado sin novedades" className="w-full p-3 bg-white border-2 border-orange-200 rounded-xl font-bold outline-none" />
            </div>
          </section>

          {/* EVIDENCIA FOTOGRÁFICA */}
          <section className="mt-8 space-y-4">
            <h3 className="text-sm font-black text-gray-800 uppercase border-l-4 border-orange-600 pl-3">Evidencia Fotográfica</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="border-2 border-dashed border-gray-200 rounded-2xl h-32 flex flex-col items-center justify-center bg-gray-50 text-gray-400 hover:text-orange-600 hover:border-orange-300 transition-all cursor-pointer group">
                  <span className="text-2xl group-hover:scale-110 transition-transform">📷</span>
                  <span className="text-[10px] font-bold mt-1 uppercase">Subir Foto {i}</span>
                </div>
              ))}
            </div>
          </section>

          {/* MENSAJE DE CONFIRMACIÓN */}
          {guardadoExitoso && (
            <div className="bg-emerald-50 border-2 border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 animate-fade-in">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-black text-xs uppercase tracking-tight">Parte Guardado Exitosamente</p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase">Registrado bajo el control de la {guardia}</p>
              </div>
            </div>
          )}

          {/* BLOQUE DE BOTONES SEPARADOS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            
            {/* BOTÓN 1: SOLO GUARDAR */}
            <button 
              onClick={guardarParte} 
              className="w-full bg-orange-600 text-white py-5 rounded-2xl text-lg font-black shadow-xl hover:bg-orange-700 active:scale-95 transition-all uppercase"
            >
              💾 Guardar Parte ({guardia})
            </button>

            {/* BOTÓN 2: DESCARGAR PDF */}
            <button 
              onClick={descargarPDF} 
              disabled={!guardadoExitoso}
              className={`w-full py-5 rounded-2xl text-lg font-black shadow-xl transition-all uppercase flex items-center justify-center gap-2 ${
                guardadoExitoso 
                  ? "bg-slate-800 text-white hover:bg-slate-900 active:scale-95 cursor-pointer" 
                  : "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300"
              }`}
            >
              📄 Descargar PDF
            </button>

          </div>

        </div>
      </div>
    </main>
  );
}