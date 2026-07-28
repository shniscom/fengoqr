import { getActiveCard } from "@/lib/cards";
import CardView from "@/components/CardView";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const card = getActiveCard();

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-indigo-50 via-white to-white px-4 py-10">
      {card ? (
        <CardView card={card} />
      ) : (
        <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-xl p-8 text-center">
          <div className="text-4xl mb-3">👋</div>
          <p className="text-gray-600">Şu anda yayında bir içerik yok.</p>
        </div>
      )}
    </main>
  );
}
