import { db } from "./db";

export type CardType = "video" | "yazi" | "film" | "kampanya";

export interface Card {
  id: number;
  type: CardType;
  title: string;
  description: string | null;
  link_url: string | null;
  code: string | null;
  valid_from: string | null;
  valid_until: string | null;
  is_active: number;
  created_at: string;
}

export function getActiveCard(): Card | null {
  const row = db
    .prepare("SELECT * FROM cards WHERE is_active = 1 ORDER BY id DESC LIMIT 1")
    .get() as unknown as Card | undefined;
  return row ?? null;
}

export function listCards(): Card[] {
  return db.prepare("SELECT * FROM cards ORDER BY id DESC").all() as unknown as Card[];
}

export function getCard(id: number): Card | null {
  const row = db.prepare("SELECT * FROM cards WHERE id = ?").get(id) as unknown as Card | undefined;
  return row ?? null;
}

export interface NewCardInput {
  type: CardType;
  title: string;
  description?: string | null;
  link_url?: string | null;
  code?: string | null;
  valid_from?: string | null;
  valid_until?: string | null;
}

// Creates a new card and makes it the active one, automatically archiving
// whatever card was active before (is_active = 0), per the "arşivli" model.
export function createCard(input: NewCardInput): Card {
  db.exec("BEGIN");
  try {
    db.prepare("UPDATE cards SET is_active = 0 WHERE is_active = 1").run();
    const result = db
      .prepare(
        `INSERT INTO cards (type, title, description, link_url, code, valid_from, valid_until, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1)`
      )
      .run(
        input.type,
        input.title,
        input.description ?? null,
        input.link_url ?? null,
        input.code ?? null,
        input.valid_from ?? null,
        input.valid_until ?? null
      );
    db.exec("COMMIT");
    return getCard(Number(result.lastInsertRowid))!;
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

// Re-activates an archived card (makes it current again, archives whichever was active).
export function activateCard(id: number): void {
  db.exec("BEGIN");
  try {
    db.prepare("UPDATE cards SET is_active = 0 WHERE is_active = 1").run();
    db.prepare("UPDATE cards SET is_active = 1 WHERE id = ?").run(id);
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export function deleteCard(id: number): void {
  db.prepare("DELETE FROM cards WHERE id = ?").run(id);
}

export function isCampaignExpired(card: Card): boolean {
  if (card.type !== "kampanya" || !card.valid_until) return false;
  const until = new Date(card.valid_until + "T23:59:59");
  return until.getTime() < Date.now();
}
