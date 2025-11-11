import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-green-400 text-white text-center p-8">
      <h1 className="text-4xl font-bold mb-6">🎮 Originalidades Game</h1>
      <p className="mb-8 text-lg">Elige una de las tres experiencias únicas:</p>
      <div className="flex flex-col gap-4">
        <Link href="/clickmania" className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
          🖱️ ClickManía
        </Link>
        <Link href="/trivia" className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
          🧠 Trivia Rápida
        </Link>
        <Link href="/frases" className="bg-white text-pink-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
          🌈 Frase Mágica
        </Link>
      </div>
    </main>
  );
}
