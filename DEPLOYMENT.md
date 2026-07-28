# FengoQR — Coolify ile Canlıya Alma Rehberi

Bu doküman, kod hazır olduktan sonra `fengoqr.shnai.cloud` adresinde,
kendi Hostinger VPS'inizde Coolify üzerinden nasıl yayına alacağınızı
adım adım anlatır.

## 0) Ön koşullar

- Hostinger VPS üzerinde Coolify kurulu olmalı (Coolify'ın kendi
  kurulum scripti tek komutla kurar; VPS'e SSH ile bağlanıp
  `curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash`
  çalıştırmanız yeterli — bunu birlikte yapabiliriz).
- `fengoqr.shnai.cloud` alt alan adının DNS'te VPS'inizin IP adresine
  A kaydı ile yönlendirilmiş olması gerekir (Hostinger DNS panelinden).
- Bir GitHub hesabı.

## 1) Kodu GitHub'a yükleyin

1. GitHub'da yeni, **boş** bir repo oluşturun (ör. `fengoqr`), README
   eklemeden.
2. Proje klasöründe terminalde:
   ```bash
   cd fengoqr
   git init
   git add .
   git commit -m "İlk sürüm"
   git branch -M main
   git remote add origin https://github.com/<kullanici-adiniz>/fengoqr.git
   git push -u origin main
   ```

## 2) Gmail "uygulama şifresi" oluşturun

Şifre sıfırlama e-postaları `cofengo@gmail.com` üzerinden gönderilecek.
Gmail normal şifrenizle SMTP göndermeyi kabul etmez, "uygulama şifresi"
gerekir:

1. `myaccount.google.com/security` adresine gidin.
2. "2 Adımlı Doğrulama" açık değilse önce onu açın (uygulama şifresi
   için zorunlu).
3. "Uygulama Şifreleri" bölümüne girin, yeni bir şifre oluşturun
   (adı önemli değil, ör. "fengoqr").
4. Google size 16 haneli bir kod verecek (ör. `abcd efgh ijkl mnop`) —
   bunu kaydedin, bir daha gösterilmez.

## 3) Coolify'da yeni uygulama oluşturun

1. Coolify panelinde **New Resource → Application → Public/Private
   Git Repository** seçin, GitHub reponuzu bağlayın (private ise
   GitHub App/Deploy Key ile yetki verin).
2. **Build Pack** olarak **Dockerfile** seçin (repodaki `Dockerfile`
   otomatik algılanır).
3. **Port** alanına `3000` yazın (Dockerfile bu portu açıyor).
4. **Domains** alanına `https://fengoqr.shnai.cloud` yazın — Coolify
   Let's Encrypt ile otomatik SSL sertifikası alır.

## 4) Ortam değişkenlerini girin

Uygulamanın **Environment Variables** sekmesine şunları ekleyin:

| Değişken | Değer |
|---|---|
| `APP_URL` | `https://fengoqr.shnai.cloud` |
| `ADMIN_INITIAL_PASSWORD` | `admin123` (sadece ilk kurulumda kullanılır) |
| `SMTP_USER` | `cofengo@gmail.com` |
| `SMTP_PASS` | Adım 2'de aldığınız 16 haneli uygulama şifresi |
| `RESET_EMAIL_TO` | `cofengo@gmail.com` |

`.env.example` dosyasında da bu değişkenlerin listesi var.

## 5) Kalıcı depolama (veritabanı) ekleyin

Kartlarınızın ve admin şifrenizin her deploy'da silinmemesi için bir
**Persistent Volume** eklemeniz gerekir:

1. Uygulamanın **Storages** (veya **Persistent Storage**) sekmesine
   gidin.
2. Yeni bir volume ekleyin: **Container Path** = `/app/data`.
3. Coolify bu yolu diskte kalıcı bir klasöre bağlar; SQLite veritabanı
   dosyası (`fengoqr.db`) orada saklanır ve yeniden deploy etseniz bile
   silinmez.

## 6) Deploy edin

**Deploy** butonuna basın. Coolify reponuzu çekip Dockerfile'ı build
eder (birkaç dakika sürebilir). Build bitince `https://fengoqr.shnai.cloud`
adresine girip karekod sayfasını görebilmeniz gerekir.

## 7) İlk admin girişi

1. `https://fengoqr.shnai.cloud/admin/login` adresine gidin.
2. Şifre olarak `admin123` girin.
3. İçeri girdikten sonra ilk işiniz **Şifremi Unuttum**'u kullanarak
   kendinize ait bir şifre belirlemek olsun (`cofengo@gmail.com`'a
   gelen bağlantıyla).

## 8) Karekodu oluşturun

Karekodun kendisi hiç değişmeyecek — sadece
`https://fengoqr.shnai.cloud` adresini bir QR koda çeviriyorsunuz.
Ücretsiz bir QR üretici (ör. qr-code-generator.com, Google'da
"qr code generator" araması) ile bu linki karekoda çevirip
bastırabilir/paylaşabilirsiniz.

## Sonraki her değişiklikte

Koda yeni bir özellik eklediğinizde: `git push` yapın, Coolify'da
**Deploy**'a tekrar basın (veya GitHub webhook ile otomatik deploy
ayarlarsınız). İçerik kartlarını değiştirmek için ise kod değişikliği
gerekmez — sadece `/admin` panelinden yeni kart eklemeniz yeterli.
