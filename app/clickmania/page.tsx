"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function ClickMania() {
  const [timeLeft, setTimeLeft] = useState(10);
  const [clicks, setClicks] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setActive(false);
    }
  }, [timeLeft, active]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-yellow-300 text-black p-6">
      <h1 className="text-3xl font-bold mb-4">🖱️ ClickManía</h1>
      {!active ? (
        <>
          <p className="mb-4 text-lg">Haz clic lo más rápido posible en 10 segundos.</p>
          <button
            onClick={() => {
              setTimeLeft(10);
              setClicks(0);
              setActive(true);
            }}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            ¡Comenzar!
          </button>
        </>
      ) : (
        <>
          <p className="text-xl mb-2">Tiempo restante: {timeLeft}s</p>
          <button
            onClick={() => setClicks(clicks + 1)}
            className="bg-red-500 text-white text-lg px-8 py-4 rounded-xl active:scale-95 transition"
          >
            ¡Haz clic!
          </button>
          <p className="mt-4 text-lg">Clics: {clicks}</p>
        </>
      )}
      {!active && timeLeft === 0 && (
        <p className="mt-6 text-2xl font-semibold">🎉 Hiciste {clicks} clics!</p>
      )}
      <Link href="/" className="mt-8 underline">← Volver al inicio</Link>
    </main>
  );
}
