import nodemailer from "nodemailer";

// Gmail SMTP using an "app password" generated for the cofengo@gmail.com
// Google account. Configure via env vars (see .env.example):
//   SMTP_USER=cofengo@gmail.com
//   SMTP_PASS=<16-char app password>
//   RESET_EMAIL_TO=cofengo@gmail.com
//   APP_URL=https://fengoqr.shnai.cloud
export async function sendPasswordResetEmail(token: string): Promise<void> {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const to = process.env.RESET_EMAIL_TO || "cofengo@gmail.com";
  const appUrl = process.env.APP_URL || "http://localhost:3000";

  if (!smtpUser || !smtpPass) {
    throw new Error(
      "SMTP_USER / SMTP_PASS ortam değişkenleri tanımlı değil. .env dosyasına Gmail uygulama şifresini ekleyin."
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: smtpUser, pass: smtpPass },
  });

  const resetLink = `${appUrl}/admin/reset-password/${token}`;

  await transporter.sendMail({
    from: `FengoQR <${smtpUser}>`,
    to,
    subject: "FengoQR admin şifre sıfırlama",
    text: `Şifrenizi sıfırlamak için bu bağlantıya tıklayın (1 saat geçerlidir): ${resetLink}`,
    html: `<p>Şifrenizi sıfırlamak için aşağıdaki bağlantıya tıklayın. Bağlantı <b>1 saat</b> geçerlidir.</p>
           <p><a href="${resetLink}">${resetLink}</a></p>
           <p>Bu isteği siz yapmadıysanız bu e-postayı yok sayabilirsiniz.</p>`,
  });
}
