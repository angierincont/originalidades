"use client";
import { useState } from "react";
import Link from "next/link";

const frases = [
  "🌟 Cree en ti y en lo que puedes lograr hoy.",
  "🚀 Haz algo que tu yo futuro te agradezca.",
  "🎨 Crea algo nuevo, aunque sea pequeño.",
  "🧘 Respira, sonríe y sigue avanzando.",
  "🔥 Cada error te acerca más al éxito.",
  "💡 Imagina sin límites y actúa con pasión.",
  "🎧 Tómate 5 minutos para escuchar tu canción favorita.",
  "📖 Escribe una idea loca que podrías hacer realidad.",
  "🏃‍♀️ Mueve tu cuerpo, aunque sea bailando en tu habitación.",
  "🌈 Haz que hoy sea un día diferente.",
];

export default function Frases() {
  const [frase, setFrase] = useState<string | null>(null);

  const generarFrase = () => {
    const random = frases[Math.floor(Math.random() * frases.length)];
    setFrase(random);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-pink-300 text-white p-8">
      <h1 className="text-3xl font-bold mb-4">🌈 Frase Mágica</h1>
      <p className="mb-6 text-lg text-center max-w-md">
        Presiona el botón y recibe una frase o reto positivo para inspirarte ✨
      </p>
      <button
        onClick={generarFrase}
        className="bg-white text-pink-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
      >
        Generar frase
      </button>

      {frase && (
        <div className="mt-8 bg-white text-pink-600 text-lg font-medium p-6 rounded-2xl shadow-lg text-center w-80">
          {frase}
        </div>
      )}

      <Link href="/" className="mt-8 underline text-white">
        ← Volver al inicio
      </Link>
    </main>
  );
}
