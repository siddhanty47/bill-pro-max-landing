export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.billpromax.com";
/** The app's sign-up page is `/register` (there is no `/signup` route). */
export const SIGNUP_URL = `${APP_URL}/register`;
export const LOGIN_URL = `${APP_URL}/login`;
export const CONTACT_EMAIL = "support@billpromax.com";
export const CONTACT_PHONE = "+91 85294 18525";
export const CONTACT_PHONE_HREF = `tel:${CONTACT_PHONE.replace(/ /g, "")}`;
/** Opens a chat with the same number, first line filled in */
export const WHATSAPP_URL = `https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I have a question about Bill Pro Max.")}`;
export const CONTACT_CITY = "Greater Noida, Uttar Pradesh";

export const SITE_URL = "https://billpromax.com";

/** Google OAuth client ID (the one set in Supabase's Google provider). One Tap is off without it. */
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
