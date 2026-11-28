export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({
      success: false,
      error: "Telegram ayarları eksik"
    });
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "✅ LUNC takip sistemi bağlantı testi başarılı! Telegram bağlantısı çalışıyor."
        })
      }
    );

    const result = await response.json();

    if (!result.ok) {
      return res.status(500).json({
        success: false,
        error: result.description
      });
    }

    return res.status(200).json({
      success: true,
      message: "Telegram mesajı gönderildi."
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Bağlantı hatası"
    });
  }
}
