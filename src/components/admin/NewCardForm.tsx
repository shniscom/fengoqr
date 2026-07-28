"use client";

import { useState } from "react";
import { createCardAction } from "@/app/admin/actions";
import type { CardType } from "@/lib/cards";

const TYPES: { value: CardType; label: string }[] = [
  { value: "video", label: "🎬 Video (YouTube)" },
  { value: "yazi", label: "📝 Yazı" },
  { value: "film", label: "🍿 Film Önerisi" },
  { value: "kampanya", label: "🎁 Kampanya / İndirim" },
];

export default function NewCardForm() {
  const [type, setType] = useState<CardType>("video");

  return (
    <form action={createCardAction} className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
      <h2 className="font-bold text-gray-900">Yeni İçerik Ekle</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tür</label>
        <select
          name="type"
          value={type}
          onChange={(e) => setType(e.target.value as CardType)}
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5"
        >
          {TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Başlık</label>
        <input
          name="title"
          required
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5"
          placeholder="Örn. Bugünün videosu: ..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
        <textarea
          name="description"
          rows={3}
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5"
          placeholder="Kart üzerinde gösterilecek kısa metin"
        />
      </div>

      {(type === "video" || type === "film" || type === "yazi" || type === "kampanya") && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {type === "video" ? "YouTube linki" : type === "kampanya" ? "Kampanya linki (opsiyonel)" : "Bağlantı"}
          </label>
          <input
            name="link_url"
            type="url"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5"
            placeholder="https://..."
          />
        </div>
      )}

      {type === "kampanya" && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">İndirim kodu</label>
            <input
              name="code"
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 font-mono"
              placeholder="Örn. FENGO10"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Başlangıç</label>
              <input name="valid_from" type="date" className="w-full border border-gray-300 rounded-xl px-4 py-2.5" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Son geçerlilik</label>
              <input name="valid_until" type="date" className="w-full border border-gray-300 rounded-xl px-4 py-2.5" />
            </div>
          </div>
        </>
      )}

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors"
      >
        Yayınla (aktif kart olur)
      </button>
    </form>
  );
}
