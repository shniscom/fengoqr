# FengoQR

Karekod taratınca açılan, admin panelinden günlük/haftalık içerik
(video, yazı, film önerisi, kampanya) değiştirebildiğiniz mobil uyumlu
sistem.

## Özellikler

- Tek, hiç değişmeyen bir karekod → değişen sadece içerik.
- Admin panelinden yeni içerik eklendiğinde eski içerik otomatik
  arşive düşer, geçmiş kartları görebilirsiniz.
- Kampanya kartlarında indirim kodu + geçerlilik tarihi; süre dolunca
  kod otomatik "süresi doldu" olarak gösterilir.
- Şifreli admin girişi + "şifremi unuttum" (Gmail üzerinden e-posta).

## Yerel geliştirme

```bash
npm install
npm run dev
```

`http://localhost:3000` — karekodun açacağı sayfa
`http://localhost:3000/admin` — admin paneli (ilk şifre: `admin123`,
`.env.example` dosyasındaki değişkenleri `.env`e kopyalayıp e-posta
gönderimini de test edebilirsiniz)

## Canlıya alma

Adım adım Coolify + Hostinger VPS kurulumu için `DEPLOYMENT.md`
dosyasına bakın.
