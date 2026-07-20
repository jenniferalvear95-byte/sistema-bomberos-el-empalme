export default function PrototipoDashboardTH() {
  const guardiasPendientes = [
    { fecha: "24 Abr 2026", equipo: "A", turno: "Diurno", jefe: "Tnte. Luis Arce", estado: "Pendiente" },
    { fecha: "23 Abr 2026", equipo: "C", turno: "Nocturno", jefe: "Cptn. Ana Vera", estado: "Revisado" },
    { fecha: "23 Abr 2026", equipo: "B", turno: "Diurno", jefe: "Tnte. Luis Arce", estado: "Revisado" },
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-800 tracking-tighter">PORTAL DE TALENTO HUMANO</h1>
            <p className="text-gray-500">Revisión y Cierre de Guardias Operativas</p>
          </div>
          <span className="text-sm font-medium text-gray-400">Total Guardias: 3</span>
        </header>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Buzón de Revisiones</h2>
          
          <div className="space-y-4">
            {guardiasPendientes.map((guardia, index) => (
              <div key={index} className="flex flex-col md:flex-row md:items-center justify-between p-5 border border-gray-100 rounded-xl hover:bg-gray-50 gap-4 transition">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${guardia.equipo === 'A' ? 'bg-red-100 text-red-700' : guardia.equipo === 'B' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                    <span className="font-extrabold text-xl">{guardia.equipo}</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-gray-800">{guardia.fecha} - Turno {guardia.turno}</p>
                    <p className="text-sm text-gray-500">Jefe a cargo: {guardia.jefe}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${guardia.estado === 'Pendiente' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                    {guardia.estado}
                  </span>
                  <button className="bg-gray-800 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-gray-700">
                    {guardia.estado === 'Pendiente' ? 'REVISAR Y CALIFICAR' : 'VER DETALLE'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}