"use client";
import { useState } from "react";
import Link from "next/link";

const preguntas = [
  {
    pregunta: "¿Cuál es el lenguaje que usa React?",
    opciones: ["Python", "JavaScript", "C++"],
    correcta: "JavaScript",
  },
  {
    pregunta: "¿Qué significa CSS?",
    opciones: ["Cascading Style Sheets", "Creative Style System", "Color Style Syntax"],
    correcta: "Cascading Style Sheets",
  },
  {
    pregunta: "¿Qué comando se usa para iniciar un proyecto Next.js?",
    opciones: ["npx next-app", "npx create-next-app", "npm next start"],
    correcta: "npx create-next-app",
  },
];

export default function Trivia() {
  const [indice, setIndice] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const [finalizado, setFinalizado] = useState(false);

  const responder = (opcion: string) => {
    if (opcion === preguntas[indice].correcta) setPuntos(puntos + 1);

    if (indice + 1 < preguntas.length) {
      setIndice(indice + 1);
    } else {
      setFinalizado(true);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-purple-400 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">🧠 Trivia Rápida</h1>

      {!finalizado ? (
        <div className="text-center max-w-md bg-white text-black rounded-2xl p-6 shadow-lg">
          <p className="text-lg font-semibold mb-4">
            {preguntas[indice].pregunta}
          </p>
          <div className="flex flex-col gap-3">
            {preguntas[indice].opciones.map((op) => (
              <button
                key={op}
                onClick={() => responder(op)}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                {op}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center bg-white text-black p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">🎉 ¡Resultado!</h2>
          <p className="text-xl mb-4">
            Obtuviste {puntos} de {preguntas.length} puntos.
          </p>
          <button
            onClick={() => {
              setIndice(0);
              setPuntos(0);
              setFinalizado(false);
            }}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Volver a jugar
          </button>
        </div>
      )}

      <Link href="/" className="mt-6 underline">
        ← Volver al inicio
      </Link>
    </main>
  );
}
