import type { Card } from "@/lib/cards";
import { isCampaignExpired } from "@/lib/cards";

const TYPE_LABEL: Record<Card["type"], string> = {
  video: "Video",
  yazi: "Yazı",
  film: "Film Önerisi",
  kampanya: "Kampanya",
};

const TYPE_EMOJI: Record<Card["type"], string> = {
  video: "🎬",
  yazi: "📝",
  film: "🍿",
  kampanya: "🎁",
};

function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      return `https://www.youtube.com/embed/${id}`;
    }
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
      if (u.pathname.startsWith("/embed/")) return url;
    }
    return null;
  } catch {
    return null;
  }
}

export default function CardView({ card }: { card: Card }) {
  const embedUrl = card.type === "video" && card.link_url ? toEmbedUrl(card.link_url) : null;
  const expired = isCampaignExpired(card);

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="px-6 pt-6 pb-4 text-center border-b border-gray-100">
        <div className="text-4xl mb-2">{TYPE_EMOJI[card.type]}</div>
        <span className="inline-block text-xs font-semibold tracking-wide uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          {TYPE_LABEL[card.type]}
        </span>
      </div>

      <div className="px-6 py-6 flex flex-col gap-4">
        <h1 className="text-xl font-bold text-gray-900 text-center leading-snug">
          {card.title}
        </h1>

        {card.description && (
          <p className="text-gray-600 text-[15px] leading-relaxed whitespace-pre-wrap text-center">
            {card.description}
          </p>
        )}

        {card.type === "video" && embedUrl && (
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
            <iframe
              src={embedUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        {(card.type === "video" || card.type === "film" || card.type === "yazi") &&
          card.link_url && (
            <a
              href={card.link_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              {card.type === "video" ? "YouTube'da Aç" : card.type === "film" ? "Filme Git" : "Yazıyı Oku"}
            </a>
          )}

        {card.type === "kampanya" && (
          <div className="rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50 px-4 py-5 text-center">
            {expired ? (
              <p className="text-red-600 font-semibold">
                Bu kampanyanın süresi doldu.
              </p>
            ) : (
              <>
                <p className="text-sm text-gray-500 mb-1">İndirim kodunuz</p>
                <p className="text-2xl font-mono font-bold text-indigo-700 tracking-widest">
                  {card.code}
                </p>
                {card.valid_until && (
                  <p className="text-xs text-gray-400 mt-2">
                    Son geçerlilik: {card.valid_until}
                  </p>
                )}
              </>
            )}
            {card.link_url && !expired && (
              <a
                href={card.link_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                Kampanyaya Git
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
