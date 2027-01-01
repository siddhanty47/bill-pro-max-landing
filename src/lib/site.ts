export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.billpromax.com";
/** The app's sign-up page is `/register` (there is no `/signup` route). */
export const SIGNUP_URL = `${APP_URL}/register`;
export const LOGIN_URL = `${APP_URL}/login`;
export const CONTACT_EMAIL = "billpromax.v2@gmail.com";
/** Privacy requests and security reports; also in public/.well-known/security.txt. */
export const PRIVACY_EMAIL = "privacy@billpromax.com";
/** Who runs Bill Pro Max, as named in the legal pages. */
export const OWNER_NAME = "Siddhant Yadav";

export const SITE_URL = "https://billpromax.com";

/** Google OAuth client ID (the one set in Supabase's Google provider). One Tap is off without it. */
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
