import Link from "next/link";
import { forgotPasswordAction } from "../actions";

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-xl font-bold text-gray-900 mb-1 text-center">Şifremi Unuttum</h1>
        <p className="text-sm text-gray-500 mb-6 text-center">
          Sıfırlama bağlantısı kayıtlı e-posta adresine gönderilecek.
        </p>

        {params.sent === "1" && (
          <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            Sıfırlama bağlantısı gönderildi, e-postanızı kontrol edin (1 saat geçerli).
          </p>
        )}
        {params.error === "1" && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            E-posta gönderilemedi. Sunucudaki SMTP ayarlarını kontrol edin.
          </p>
        )}

        <form action={forgotPasswordAction}>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Sıfırlama Bağlantısı Gönder
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link href="/admin/login" className="text-sm text-indigo-600 hover:underline">
            Girişe dön
          </Link>
        </div>
      </div>
    </main>
  );
}
