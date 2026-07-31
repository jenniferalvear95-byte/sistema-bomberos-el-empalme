"use client";
import { useState, useEffect } from 'react';
import { jsPDF } from "jspdf";

export default function FormularioParteEmergencia() {
  const [fechaHoy, setFechaHoy] = useState("");
  const [numParte, setNumParte] = useState("");
  const [guardia, setGuardia] = useState("GUARDIA 1");
  const [guardadoExitoso, setGuardadoExitoso] = useState(false);
  
  const [base, setBase] = useState("BASE CENTRAL");
  const [hora, setHora] = useState("");
  const [radioOperador, setRadioOperador] = useState("");
  const [direccion, setDireccion] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [resultado, setResultado] = useState("");

  // Estado para almacenar hasta 4 fotos (en formato base64)
  const [fotos, setFotos] = useState<(string | null)[]>([null, null, null, null]);

  const categoriasEmergencia: Record<string, string[]> = {
    "ACCIDENTE DE TRÁNSITO": [
      "CHOQUE / COLISIÓN",
      "VOLCAMIENTO",
      "ATROPELLAMIENTO",
      "ESTRELLAMIENTO",
      "CAÍDA DE PASAJERO"
    ],
    "TRAUMATISMOS_LESIONES_CAIDAS": [
      "CAÍDA DE PROPIA / DIFERENTE ALTURA",
      "HERIDA POR ARMA BLANCA",
      "HERIDA POR ARMA DE FUEGO",
      "GOLPES / CONTUSIONES",
      "FRACTURAS"
    ],
    "EVENTOS_CLINICOS": [
      "PARO CARDIORESPIRATORIO",
      "DIFICULTAD RESPIRATORIA",
      "PERDIDA DEL CONOCIMIENTO / DESMAYO",
      "CONVULSIONES",
      "EMBARAZO / PARTO EN CURSO",
      "INTOXICACIÓN / ENVENENAMIENTO"
    ],
    "INCENDIOS": [
      "INCENDIO ESTRUCTURAL (VIVIENDA / LOCAL)",
      "INCENDIO VEHICULAR",
      "INCENDIO FORESTAL / VEGETACIÓN",
      "CONATO DE INCENDIO",
      "EXPLOSIÓN DE GAS (GLP)"
    ],
    "RESCATE": [
      "RESCATE VEHICULAR (ATRAPADO)",
      "RESCATE ANIMAL",
      "RESCATE EN ALTURA / POZO / ESPACIO CONFINADO",
      "PERSONA EXTRAVIADA / ATRAPADA"
    ],
    "OTROS_SERVICIOS": [
      "BALDEO DE CALZADA / LIMPIEZA DE DERRAME",
      "INUNDACIÓN / ACHIQUE DE AGUA",
      "SUMINISTRO DE AGUA",
      "TALA / RETIRO DE ÁRBOL CAÍDO",
      "CAPACITACIÓN / INSPECCIÓN PREVENTIVA"
    ],
    "FALSA_ALARMA": [
      "FALSA ALARMA POR LLAMADA MALINTENCIONADA",
      "FALSA ALARMA POR VERIFICACIÓN EN SITIO",
      "SIMULACRO DE EMERGENCIA"
    ]
  };

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>("INCENDIOS");
  const [tipoEmergencia, setTipoEmergencia] = useState<string>(categoriasEmergencia["INCENDIOS"][0]);

  const manejarCambioCategoria = (cat: string) => {
    setCategoriaSeleccionada(cat);
    setTipoEmergencia(categoriasEmergencia[cat][0]);
  };

  const personalGuardiaBase = [
    "SBTE. FREDDY VERA SUAREZ",
    "BOM. STEVEN VELIZ MORA",
    "ERICK VERA PLUAS",
    "BOM. PAUL TAISHA ZUMBA",
    "SGTO. ELADIO BRIONES MARTINEZ",
    "CABO. DARWIN VELIZ ALCIVAR",
    "BOM. DANNI GONZALEZ BARRIONUEVO",
    "SBTE. VICENTE ESPINOZA CONFORME"
  ];
  const [personalSeleccionado, setPersonalSeleccionado] = useState<string[]>([]);

  const [voluntarios, setVoluntarios] = useState<string[]>([]);
  const [nuevoVoluntario, setNuevoVoluntario] = useState("");

  const unidadesExistentes = ["B-01", "B-02", "B-03", "B-04", "A-01", "A-02", "R-01", "R-02", "T-01", "M-01", "M-02"];
  const [unidadesSeleccionadas, setUnidadesSeleccionadas] = useState<string[]>([]);

  useEffect(() => {
    const date = new Date();
    setFechaHoy(date.toISOString().split('T')[0]);
    setNumParte(`PARTE-${date.getFullYear()}-001`);

    const guardiaGuardada = localStorage.getItem("guardiaActiva");
    if (guardiaGuardada) {
      setGuardia(guardiaGuardada);
    }
  }, []);

  // Manejo de carga de imágenes
  const manejarSubidaFoto = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const nuevasFotos = [...fotos];
        nuevasFotos[index] = reader.result as string;
        setFotos(nuevasFotos);
      };
      reader.readAsDataURL(file);
    }
  };

  const eliminarFoto = (index: number) => {
    const nuevasFotos = [...fotos];
    nuevasFotos[index] = null;
    setFotos(nuevasFotos);
  };

  const togglePersonal = (nombre: string) => {
    setPersonalSeleccionado(prev => 
      prev.includes(nombre) ? prev.filter(p => p !== nombre) : [...prev, nombre]
    );
  };

  const toggleUnidad = (unidad: string) => {
    setUnidadesSeleccionadas(prev => 
      prev.includes(unidad) ? prev.filter(u => u !== unidad) : [...prev, unidad]
    );
  };

  const agregarVoluntario = () => {
    if (nuevoVoluntario.trim() !== "") {
      setVoluntarios([...voluntarios, nuevoVoluntario.trim().toUpperCase()]);
      setNuevoVoluntario("");
    }
  };

  const eliminarVoluntario = (index: number) => {
    setVoluntarios(voluntarios.filter((_, i) => i !== index));
  };

  const guardarParte = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardadoExitoso(true);
  };

  const descargarPDF = () => {
    const doc = new jsPDF();

    // Encabezado Rojo Institucional
    doc.setFillColor(220, 38, 38);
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

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    let y = 50;

    const fila = (label: string, valor: string) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${label}:`, 20, y);
      doc.setFont("helvetica", "normal");
      doc.text(`${valor}`, 65, y);
      y += 8;
    };

    fila("GUARDIA A CARGO", guardia);
    fila("FECHA", fechaHoy);
    fila("HORA ALERTA", hora || "--:--");
    fila("BASE DE ORIGEN", base);
    fila("CATEGORÍA", categoriaSeleccionada.replace(/_/g, " "));
    fila("TIPO EMERGENCIA", tipoEmergencia);
    fila("RADIO OPERADOR", radioOperador || "N/A");
    fila("DIRECCIÓN", direccion || "N/A");
    fila("UNIDADES EN SITIO", unidadesSeleccionadas.length > 0 ? unidadesSeleccionadas.join(", ") : "Ninguna");

    y += 4;
    doc.setFont("helvetica", "bold");
    doc.text("PERSONAL DE GUARDIA:", 20, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    const textoPersonal = personalSeleccionado.length > 0 ? personalSeleccionado.join(" • ") : "Sin registro de personal de guardia.";
    const lineasPersonal = doc.splitTextToSize(textoPersonal, 170);
    doc.text(lineasPersonal, 20, y);
    y += (lineasPersonal.length * 5) + 4;

    if (voluntarios.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.text("VOLUNTARIOS PARTICIPANTES:", 20, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      doc.text(voluntarios.join(" • "), 20, y);
      y += 8;
    }

    doc.setFont("helvetica", "bold");
    doc.text("DESCRIPCIÓN NARRATIVA:", 20, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    const descLineas = doc.splitTextToSize(descripcion || "Sin descripción redactada.", 170);
    doc.text(descLineas, 20, y);
    
    y += (descLineas.length * 5) + 8;
    doc.setFont("helvetica", "bold");
    doc.text("RESULTADO FINAL:", 20, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.text(resultado || "Controlado sin novedades particulares.", 20, y);

    // Evidencia Fotográfica Real
    y += 12;
    if (y > 200) { doc.addPage(); y = 20; }

    doc.setFont("helvetica", "bold");
    doc.text("EVIDENCIA FOTOGRÁFICA ADJUNTA:", 20, y);
    y += 8;

    const fotosCargadas = fotos.filter(f => f !== null) as string[];
    
    if (fotosCargadas.length > 0) {
      let xPos = 20;
      let imgWidth = 80;
      let imgHeight = 45;

      fotosCargadas.forEach((fotoBase64, index) => {
        if (index === 2) { 
          y += imgHeight + 10; 
          xPos = 20; 
          if (y > 230) { doc.addPage(); y = 20; }
        }
        try {
          doc.addImage(fotoBase64, 'JPEG', xPos, y, imgWidth, imgHeight);
        } catch (e) {
          console.error("Error cargando imagen al PDF", e);
        }
        xPos += 90;
      });
    } else {
      doc.setFontSize(9);
      doc.setFont("helvetica", "italic");
      doc.setTextColor(150, 150, 150);
      doc.text("No se adjuntaron fotografías al registro.", 20, y + 5);
    }

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.text(`Documento Oficial - ${guardia} - Generado el: ${new Date().toLocaleString()}`, 105, 290, { align: "center" });

    doc.save(`Parte_${numParte}_${guardia.replace(" ", "_")}.pdf`);
  };

  const estiloLabel = { color: '#000000', fontWeight: '900', fontSize: '11px' };
  const estiloInput = { color: '#000000', backgroundColor: '#f8fafc', borderColor: '#cbd5e1', borderWidth: '2px', fontWeight: '800' };

  return (
    <main className="min-h-screen bg-slate-200 p-4 md:p-8 font-sans pb-20">
      <div className="max-w-5xl mx-auto">
        
        {/* ENCABEZADO ROJO */}
        <header style={{ backgroundColor: '#dc2626' }} className="p-6 rounded-t-3xl text-white shadow-lg flex justify-between items-center">
          <div>
            <div className="inline-block bg-red-950 text-yellow-300 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider mb-1">
              🛡️ {guardia}
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tighter italic text-white">Parte de Intervención</h1>
            <p className="text-red-100 text-[10px] font-bold uppercase tracking-widest">Cuerpo de Bomberos El Empalme</p>
          </div>
          <div className="text-right">
            <label className="block text-[10px] font-black uppercase opacity-90 text-white mb-1">N° de Parte</label>
            <input 
              type="text" 
              value={numParte} 
              readOnly 
              style={{ color: '#ffffff', backgroundColor: '#991b1b' }}
              className="border-none rounded-lg p-2 text-sm font-extrabold w-36 text-center outline-none" 
            />
          </div>
        </header>

        <div className="bg-white p-8 rounded-b-3xl shadow-xl space-y-8">
          
          {/* DATOS GENERALES Y MENÚS DEPENDIENTES */}
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 border-b pb-6">
            <div className="flex flex-col gap-1">
              <label style={estiloLabel} className="uppercase">Base de Origen</label>
              <select 
                value={base} 
                onChange={(e)=>setBase(e.target.value)} 
                style={{ color: '#dc2626', backgroundColor: '#f8fafc', borderColor: '#cbd5e1', borderWidth: '2px', fontWeight: '900' }}
                className="p-3 rounded-xl outline-none text-xs"
              >
                <option style={{ color: '#000000' }}>BASE CENTRAL</option>
                <option style={{ color: '#000000' }}>BASE SAN BASILIO</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label style={estiloLabel} className="uppercase">Fecha</label>
              <input 
                type="date" 
                value={fechaHoy} 
                onChange={(e)=>setFechaHoy(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl outline-none text-xs" 
              />
            </div>

            <div className="flex flex-col gap-1">
              <label style={estiloLabel} className="uppercase">Hora Alerta</label>
              <input 
                type="time" 
                value={hora} 
                onChange={(e)=>setHora(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl outline-none text-xs" 
              />
            </div>

            {/* SELECCIÓN 1: CATEGORÍA DE EMERGENCIA */}
            <div className="flex flex-col gap-1 sm:col-span-2 md:col-span-1">
              <label style={estiloLabel} className="uppercase">Categoría de Emergencia</label>
              <select 
                value={categoriaSeleccionada} 
                onChange={(e) => manejarCambioCategoria(e.target.value)} 
                style={{ color: '#000000', backgroundColor: '#fee2e2', borderColor: '#fca5a5', borderWidth: '2px', fontWeight: '900' }}
                className="p-3 rounded-xl outline-none text-xs"
              >
                {Object.keys(categoriasEmergencia).map((cat) => (
                  <option key={cat} value={cat} style={{ color: '#000000' }}>
                    {cat.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </div>

            {/* SELECCIÓN 2: TIPO ESPECÍFICO DE EMERGENCIA */}
            <div className="flex flex-col gap-1 sm:col-span-2 md:col-span-2">
              <label style={estiloLabel} className="uppercase">Tipo de Emergencia Específico</label>
              <select 
                value={tipoEmergencia} 
                onChange={(e) => setTipoEmergencia(e.target.value)} 
                style={estiloInput}
                className="p-3 rounded-xl outline-none text-xs"
              >
                {categoriasEmergencia[categoriaSeleccionada].map((tipo) => (
                  <option key={tipo} value={tipo} style={{ color: '#000000' }}>
                    {tipo}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* UNIDADES ASIGNADAS */}
          <section className="space-y-3 border-b pb-6">
            <label style={estiloLabel} className="uppercase block">
              🚒 Unidades / Vehículos que acudieron
            </label>
            <div className="flex flex-wrap gap-2">
              {unidadesExistentes.map((unidad) => {
                const checked = unidadesSeleccionadas.includes(unidad);
                return (
                  <button
                    key={unidad}
                    type="button"
                    onClick={() => toggleUnidad(unidad)}
                    style={{
                      backgroundColor: checked ? '#dc2626' : '#ffffff',
                      color: checked ? '#ffffff' : '#000000',
                      borderColor: checked ? '#b91c1c' : '#94a3b8',
                      borderWidth: '2px',
                      fontWeight: '900'
                    }}
                    className="px-4 py-2 rounded-xl text-xs transition-all shadow-sm"
                  >
                    {checked ? "✓ " : ""}{unidad}
                  </button>
                );
              })}
            </div>
          </section>

          {/* PERSONAL DE LA GUARDIA */}
          <section className="space-y-3 border-b pb-6">
            <div className="flex justify-between items-center">
              <label style={estiloLabel} className="uppercase">
                👨‍🚒 Personal de la {guardia} Interviniente ({personalSeleccionado.length}/8)
              </label>
              <span style={{ color: '#475569', fontWeight: '800', fontSize: '10px' }} className="uppercase">Marque quienes asistieron</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {personalGuardiaBase.map((persona) => {
                const checked = personalSeleccionado.includes(persona);
                return (
                  <label 
                    key={persona} 
                    style={{
                      backgroundColor: checked ? '#fee2e2' : '#ffffff',
                      borderColor: checked ? '#ef4444' : '#cbd5e1',
                      borderWidth: '2px'
                    }}
                    className="p-3 rounded-2xl flex items-center gap-3 cursor-pointer transition-all shadow-sm"
                  >
                    <input 
                      type="checkbox" 
                      checked={checked} 
                      onChange={() => togglePersonal(persona)}
                      className="w-4 h-4 accent-red-600 rounded cursor-pointer"
                    />
                    <span style={{ color: '#000000', fontWeight: '900', fontSize: '11px' }} className="uppercase leading-tight">
                      {persona}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* PERSONAL VOLUNTARIO */}
          <section className="space-y-3 border-b pb-6">
            <label style={estiloLabel} className="uppercase block">
              🤝 Personal Voluntario Participante
            </label>
            
            <div className="flex gap-2 max-w-md">
              <input 
                type="text" 
                value={nuevoVoluntario} 
                onChange={(e) => setNuevoVoluntario(e.target.value)} 
                placeholder="Nombre del bombero voluntario..."
                style={estiloInput}
                className="p-3 rounded-xl text-xs outline-none flex-1 placeholder:text-slate-500"
              />
              <button 
                type="button" 
                onClick={agregarVoluntario}
                style={{ backgroundColor: '#0f172a', color: '#ffffff', fontWeight: '900' }}
                className="px-4 py-3 rounded-xl text-xs uppercase hover:bg-slate-900 active:scale-95 transition-all"
              >
                + Agregar
              </button>
            </div>

            {voluntarios.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {voluntarios.map((vol, index) => (
                  <span key={index} style={{ backgroundColor: '#e2e8f0', borderColor: '#94a3b8', color: '#000000' }} className="border-2 px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-2">
                    {vol}
                    <button 
                      type="button" 
                      onClick={() => eliminarVoluntario(index)} 
                      className="text-red-600 hover:text-red-800 font-black text-sm"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* CAMPOS DE TEXTO */}
          <section className="space-y-6">
            <div className="flex flex-col gap-1 max-w-sm">
              <label style={estiloLabel} className="uppercase">Radio Operador de Turno</label>
              <input 
                type="text" 
                value={radioOperador} 
                onChange={(e)=>setRadioOperador(e.target.value)} 
                placeholder="Nombre del despachador..." 
                style={estiloInput}
                className="p-3 rounded-xl outline-none text-xs placeholder:text-slate-500" 
              />
            </div>

            <div className="flex flex-col gap-1">
              <label style={estiloLabel} className="uppercase">Dirección Exacta</label>
              <input 
                type="text" 
                value={direccion} 
                onChange={(e)=>setDireccion(e.target.value)} 
                placeholder="Ubicación del incidente..." 
                style={estiloInput}
                className="p-3 rounded-xl outline-none text-xs placeholder:text-slate-500" 
              />
            </div>

            <div className="flex flex-col gap-1">
              <label style={estiloLabel} className="uppercase">Descripción</label>
              <textarea 
                value={descripcion} 
                onChange={(e)=>setDescripcion(e.target.value)} 
                style={estiloInput}
                className="w-full p-4 rounded-2xl h-44 outline-none text-xs placeholder:text-slate-500" 
                placeholder="Relate las novedades..."
              ></textarea>
            </div>

            <div style={{ backgroundColor: '#fef2f2', borderColor: '#fca5a5' }} className="p-6 rounded-3xl border-2">
              <label style={{ color: '#991b1b', fontWeight: '900', fontSize: '11px' }} className="uppercase mb-2 block">Resultado de la Emergencia</label>
              <input 
                type="text" 
                value={resultado} 
                onChange={(e)=>setResultado(e.target.value)} 
                placeholder="Ej: Controlado sin novedades" 
                style={{ color: '#000000', backgroundColor: '#ffffff', borderColor: '#ef4444', borderWidth: '2px', fontWeight: '800' }}
                className="w-full p-3 rounded-xl text-xs outline-none placeholder:text-slate-500" 
              />
            </div>
          </section>

          {/* EVIDENCIA FOTOGRÁFICA INTERACTIVA */}
          <section className="mt-8 space-y-4">
            <h3 style={{ color: '#000000', fontWeight: '900' }} className="text-sm uppercase border-l-4 border-red-600 pl-3">Evidencia Fotográfica</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="relative group">
                  {fotos[index] ? (
                    <div className="relative border-2 border-red-400 rounded-2xl overflow-hidden h-36 shadow-md">
                      <img 
                        src={fotos[index]!} 
                        alt={`Evidencia ${index + 1}`} 
                        className="w-full h-full object-cover"
                      />
                      <button 
                        type="button" 
                        onClick={() => eliminarFoto(index)}
                        style={{ backgroundColor: '#dc2626', color: '#ffffff' }}
                        className="absolute top-2 right-2 p-1.5 rounded-full text-xs font-black shadow-lg hover:bg-red-800 transition-all"
                        title="Eliminar foto"
                      >
                        🗑️
                      </button>
                    </div>
                  ) : (
                    <label 
                      style={{ backgroundColor: '#f8fafc', borderColor: '#cbd5e1' }} 
                      className="border-2 border-dashed rounded-2xl h-36 flex flex-col items-center justify-center hover:border-red-500 transition-all cursor-pointer group p-2 text-center"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">📷</span>
                      <span style={{ color: '#000000', fontWeight: '900' }} className="text-[10px] mt-1 uppercase">
                        Subir Foto {index + 1}
                      </span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => manejarSubidaFoto(index, e)}
                        className="hidden" 
                      />
                    </label>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* CONFIRMACIÓN */}
          {guardadoExitoso && (
            <div style={{ backgroundColor: '#ecfdf5', borderColor: '#6ee7b7', color: '#064e3b' }} className="border-2 p-4 rounded-2xl flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-black text-xs uppercase tracking-tight">Parte Guardado Exitosamente</p>
                <p style={{ color: '#047857' }} className="text-[10px] font-bold uppercase">Registrado bajo el control de la {guardia}</p>
              </div>
            </div>
          )}

          {/* BOTONES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <button 
              onClick={guardarParte} 
              style={{ backgroundColor: '#dc2626', color: '#ffffff', fontWeight: '900' }}
              className="w-full py-5 rounded-2xl text-lg shadow-xl hover:bg-red-700 active:scale-95 transition-all uppercase"
            >
              💾 Guardar Parte ({guardia})
            </button>

            <button 
              onClick={descargarPDF} 
              disabled={!guardadoExitoso}
              style={{
                backgroundColor: guardadoExitoso ? '#0f172a' : '#e2e8f0',
                color: guardadoExitoso ? '#ffffff' : '#94a3b8',
                fontWeight: '900'
              }}
              className={`w-full py-5 rounded-2xl text-lg shadow-xl transition-all uppercase flex items-center justify-center gap-2 ${
                guardadoExitoso ? "hover:bg-slate-900 active:scale-95 cursor-pointer" : "cursor-not-allowed border border-slate-300"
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