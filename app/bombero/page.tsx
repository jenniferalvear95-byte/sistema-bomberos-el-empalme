export default function FichaBombero() {
  // Estos datos luego vendrán de Firebase, por ahora son de prueba
  const bombero = {
    nombre: "Juan Pérez",
    rango: "Cabo (B1)",
    cedula: "1312345678",
    equipo: "Equipo A",
    estado: "En Cuartel", // Activo, Frecuencia, Libre
    tipoSangre: "O+",
    fechaIngreso: "12/05/2018"
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      {/* Botón Volver */}
      <div className="w-full max-w-md mb-6">
        <a href="/" className="text-red-600 font-medium flex items-center gap-2">
          ← Volver al Panel
        </a>
      </div>

      {/* Tarjeta de Perfil */}
      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden w-full max-w-md border-t-8 border-red-600">
        <div className="p-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{bombero.nombre}</h2>
              <p className="text-red-600 font-semibold tracking-widest uppercase text-sm">
                {bombero.rango}
              </p>
            </div>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
              {bombero.estado}
            </div>
          </div>

          <hr className="my-6 border-gray-100" />

          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Cédula de Identidad</span>
              <span className="font-mono font-medium">{bombero.cedula}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Pelotón / Equipo</span>
              <span className="font-bold text-gray-700">{bombero.equipo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Tipo de Sangre</span>
              <span className="text-red-600 font-bold">{bombero.tipoSangre}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Fecha de Ingreso</span>
              <span className="font-medium text-gray-700">{bombero.fechaIngreso}</span>
            </div>
          </div>
        </div>

        {/* Footer de la tarjeta con código de barras simulado o botón */}
        <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
            <button className="w-full bg-gray-800 text-white py-3 rounded-xl font-bold hover:bg-gray-700 transition">
              Ver Historial de Calificaciones
            </button>
        </div>
      </div>
      
      <p className="mt-8 text-gray-400 text-xs uppercase tracking-widest">
        Documento Digital Operativo - Cuerpo de Bomberos
      </p>
    </main>
  );
}