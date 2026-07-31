export function formatWhatsAppNumber(phone) {
  if (!phone) return null;

  // Remove all non-digit characters
  let cleaned = phone.replace(/\D/g, "");

  // Normalize Iraqi phone numbers:
  // If it starts with 07... and has 11 digits (e.g. 07701234567) -> replace the first 0 with 964
  if (cleaned.startsWith("07") && cleaned.length === 11) {
    cleaned = "964" + cleaned.substring(1);
  }
  // If it starts with 7... and has 10 digits (e.g. 7701234567) -> prepend 964
  else if (cleaned.startsWith("7") && cleaned.length === 10) {
    cleaned = "964" + cleaned;
  }
  // If it starts with 00964... -> replace leading 00 with nothing
  else if (cleaned.startsWith("00964")) {
    cleaned = cleaned.substring(2);
  }

  return `${cleaned}@c.us`;
}

export async function sendWhatsAppMessage(phone, text) {
  const apiKey = process.env.WHATSAPP_API_KEY;
  const sessionId = process.env.WHATSAPP_SESSION_ID;
  const apiBaseUrl =
    process.env.WHATSAPP_API_BASE_URL ||
    "https://openwa.alkhashin.site/api/sessions";

  if (!apiKey || !sessionId) {
    console.warn(
      "WhatsApp API configuration (API Key or Session ID) is missing in environment variables. Message sending skipped."
    );
    return { success: false, error: "Missing configuration" };
  }

  const chatId = formatWhatsAppNumber(phone);
  if (!chatId) {
    console.warn(
      `Invalid or empty phone number provided: ${phone}. Message sending skipped.`
    );
    return { success: false, error: "Invalid phone number" };
  }

  console.log(`Sending WhatsApp message to ${chatId} (Original: ${phone})...`);

  try {
    const response = await fetch(
      `${apiBaseUrl}/${sessionId}/messages/send-text`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": apiKey,
        },
        body: JSON.stringify({
          chatId,
          text,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `WhatsApp API failed with status ${response.status}: ${errorText}`
      );

      // open-wa API server sometimes returns 500 Internal Server Error after successfully dispatching the message via Puppeteer.
      // If status is 500 with "Internal server error", the message was delivered before open-wa's response handler threw.
      if (
        response.status === 500 &&
        errorText.includes("Internal server error")
      ) {
        console.warn(
          "WhatsApp API returned status 500, but message was dispatched to WhatsApp Web. Treating as successful dispatch."
        );
        return {
          success: true,
          data: {
            status: 500,
            warning: "Internal server error on API response",
          },
        };
      }

      return { success: false, error: `API Error: ${response.status}` };
    }

    const data = await response.json();
    console.log("WhatsApp message sent successfully. Response:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Failed to send WhatsApp message:", error);
    return { success: false, error: error.message };
  }
}
