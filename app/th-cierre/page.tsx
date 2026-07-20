export default function PrototipoCierreTH() {
  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 border-b border-gray-200 pb-4 flex justify-between items-center">
            <h1 className="text-3xl font-extrabold text-gray-800 tracking-tighter">CIERRE ADMINISTRATIVO</h1>
            <a href="/th-dashboard" className="text-gray-500 hover:text-red-600">Volver</a>
        </header>
        
        {/* Resumen de Operatividad (Lectura) */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
            <h2 className="text-lg font-bold text-gray-600 uppercase mb-4 tracking-wider">RESUMEN OPERATIVO - EQUIPO A (24 Abr)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-sm text-gray-500">Personal Activo</p>
                    <p className="text-2xl font-bold text-gray-800">12</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-sm text-gray-500">Novedades de Frecuencia</p>
                    <p className="text-2xl font-bold text-gray-800">1 <span className="text-sm text-gray-400">(Refuerzo Forestal)</span></p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-sm text-gray-500">Promedio Tropa (Jefe)</p>
                    <p className="text-2xl font-bold text-green-600">8.5 / 10</p>
                </div>
            </div>
        </section>

        {/* Sección de Acción de TH */}
        <section className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-gray-800 mb-12 space-y-10">
            {/* Punto 2: Calificación al Jefe */}
            <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">1. Calificación al Jefe de Guardia (Tnte. Luis Arce)</h2>
                <p className="text-sm text-gray-500 mb-5">Evalúe el liderazgo, la gestión del reporte y cumplimiento administrativo.</p>
                <div className="flex flex-col gap-1 w-full max-w-xs">
                    <label className="text-sm font-medium text-gray-600">Nota (1-10)</label>
                    <input type="number" placeholder="Ej: 9" className="p-3 border border-gray-200 rounded-lg bg-gray-50"/>
                </div>
            </div>

            {/* Punto 3: Calificación Global */}
            <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">2. Calificación Global de la Guardia (Equipo A)</h2>
                <p className="text-sm text-gray-500 mb-5">Evalúe el orden general del cuartel y la respuesta operativa del equipo.</p>
                <div className="flex flex-col gap-1 w-full max-w-xs">
                    <label className="text-sm font-medium text-gray-600">Nota (1-10)</label>
                    <input type="number" placeholder="Ej: 8" className="p-3 border border-gray-200 rounded-lg bg-gray-50"/>
                </div>
            </div>

            <textarea placeholder="Comentarios finales y observaciones administrativas..." className="w-full mt-5 p-3 border border-gray-200 rounded-lg bg-gray-50 h-28"></textarea>
        </section>

        <button className="w-full bg-gray-800 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-900 transition shadow-lg flex items-center justify-center gap-2">
           📋 CERRAR Y AUDITAR GUARDIA
        </button>
      </div>
    </main>
  );
}