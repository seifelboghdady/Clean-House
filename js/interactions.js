/* ==========================================================================
   Clean House - UI Interactions Module
   ========================================================================== */

const WHATSAPP_PLACEHOLDER_NUMBER = "201000000000";
const WHATSAPP_DEFAULT_MESSAGE = "مرحبًا Clean House، أود الاستفسار عن خدمات غسيل وكي الملابس.";

function buildWhatsAppUrl(phoneNumber, messageText) {
    const cleanNumber = String(phoneNumber || "").replace(/\D/g, "");
    const encodedMessage = encodeURIComponent(messageText || "");
    return "https://wa.me/" + cleanNumber + (encodedMessage ? "?text=" + encodedMessage : "");
}

function initWhatsAppButton() {
    const whatsappBtn = document.getElementById("whatsapp-btn");
    if (!whatsappBtn) {
        return;
    }

    const whatsappUrl = buildWhatsAppUrl(WHATSAPP_PLACEHOLDER_NUMBER, WHATSAPP_DEFAULT_MESSAGE);
    whatsappBtn.setAttribute("href", whatsappUrl);
}

function initInteractions() {
    initWhatsAppButton();
}