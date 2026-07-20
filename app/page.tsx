"use client";
import Link from 'next/link';

export default function Home() {
  return (
    <main 
      className="relative flex min-h-screen flex-col items-center justify-center p-4 font-sans bg-cover bg-center"
      style={{ 
        backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.85), rgba(185, 28, 28, 0.4)), url('/fondo.jpeg')` 
      }}
    >
      <div className="text-center z-10 flex flex-col items-center">
        
        {/* ESCUDO INSTITUCIONAL */}
        <img 
          src="/escudo.png" 
          alt="Escudo Cuerpo de Bomberos El Empalme" 
          className="w-28 h-28 object-contain mb-4 drop-shadow-lg"
        />

        <h1 className="text-5xl font-extrabold mb-2 tracking-tighter text-white drop-shadow-md">CUERPO DE BOMBEROS</h1>
        <h1 className="text-5xl font-extrabold mb-2 tracking-tighter text-white drop-shadow-md">EL EMPALME</h1>
        <p className="text-lg opacity-90 mb-10 text-white font-medium">Sistema de Control Operativo</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
  
          {/* BOTÓN JEFE DE GUARDIA */}
          <Link 
            href="/jefe" 
            className="text-red-600 font-black py-5 px-8 rounded-2xl shadow-2xl hover:scale-105 transition-all uppercase border border-white flex flex-col items-center justify-center"
            style={{ backgroundImage: 'linear-gradient(to bottom, #ffffff, #f1f5f9)' }}
          >
            <span className="block text-2xl mb-1">👨‍🚒</span>
            Jefe de Guardia
          </Link>
          
          {/* BOTÓN TALENTO HUMANO (CORREGIDO CON LINK) */}
          <Link 
            href="/talento-humano"
            className="text-white border border-red-500 font-black py-5 px-8 rounded-2xl shadow-2xl hover:scale-105 transition-all uppercase backdrop-blur-sm flex flex-col items-center justify-center"
            style={{ backgroundImage: 'linear-gradient(to bottom, #dc2626, #991b1b)' }}
          >
            <span className="block text-2xl mb-1">📋</span>
            Talento Humano
          </Link>

        </div>
      </div>
      
      <footer className="absolute bottom-4 text-xs opacity-60 text-white z-10">
        © 2026 Sistema de Gestión de Guardias
      </footer>
    </main>
  );
}