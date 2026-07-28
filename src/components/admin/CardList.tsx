import type { Card } from "@/lib/cards";
import { isCampaignExpired } from "@/lib/cards";
import { activateCardAction, deleteCardAction } from "@/app/admin/actions";

const TYPE_LABEL: Record<Card["type"], string> = {
  video: "🎬 Video",
  yazi: "📝 Yazı",
  film: "🍿 Film",
  kampanya: "🎁 Kampanya",
};

export default function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return <p className="text-gray-500 text-sm">Henüz içerik eklenmedi.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {cards.map((card) => {
        const expired = isCampaignExpired(card);
        return (
          <div
            key={card.id}
            className={`bg-white rounded-2xl shadow p-4 flex items-start justify-between gap-4 ${
              card.is_active ? "ring-2 ring-indigo-500" : ""
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-xs font-semibold text-gray-500">{TYPE_LABEL[card.type]}</span>
                {card.is_active ? (
                  <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                    Aktif
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                    Arşiv
                  </span>
                )}
                {card.type === "kampanya" && expired && (
                  <span className="text-xs font-semibold text-red-700 bg-red-100 px-2 py-0.5 rounded-full">
                    Süresi doldu
                  </span>
                )}
              </div>
              <p className="font-semibold text-gray-900 truncate">{card.title}</p>
              {card.type === "kampanya" && card.code && (
                <p className="text-xs text-gray-500 font-mono mt-0.5">
                  Kod: {card.code} {card.valid_until ? `· son gün: ${card.valid_until}` : ""}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-1">{card.created_at}</p>
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              {!card.is_active && (
                <form action={activateCardAction}>
                  <input type="hidden" name="id" value={card.id} />
                  <button
                    type="submit"
                    className="text-xs font-semibold text-indigo-600 border border-indigo-200 hover:bg-indigo-50 px-3 py-1.5 rounded-lg whitespace-nowrap"
                  >
                    Aktif Yap
                  </button>
                </form>
              )}
              <form action={deleteCardAction}>
                <input type="hidden" name="id" value={card.id} />
                <button
                  type="submit"
                  className="text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 px-3 py-1.5 rounded-lg whitespace-nowrap"
                >
                  Sil
                </button>
              </form>
            </div>
          </div>
        );
      })}
    </div>
  );
}
