export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.billpromax.com";
/** The app's sign-up page is `/register` (there is no `/signup` route). */
export const SIGNUP_URL = `${APP_URL}/register`;
export const LOGIN_URL = `${APP_URL}/login`;
export const CONTACT_EMAIL = "billpromax.v2@gmail.com";

export const SITE_URL = "https://billpromax.com";

/** Google OAuth client ID (the one set in Supabase's Google provider). One Tap is off without it. */
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
