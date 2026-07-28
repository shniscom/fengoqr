import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/session";
import { listCards } from "@/lib/cards";
import { logoutAction } from "./actions";
import NewCardForm from "@/components/admin/NewCardForm";
import CardList from "@/components/admin/CardList";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  const cards = listCards();

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="font-bold text-gray-900">FengoQR Admin</h1>
          <form action={logoutAction}>
            <button type="submit" className="text-sm text-gray-500 hover:text-gray-800">
              Çıkış yap
            </button>
          </form>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-6 flex flex-col gap-6">
        <NewCardForm />

        <div>
          <h2 className="font-bold text-gray-900 mb-3">İçerik Geçmişi</h2>
          <CardList cards={cards} />
        </div>
      </div>
    </main>
  );
}
