// The public settings of the Pomario web app in Firebase project big4-app. They are not secrets:
// every website that uses Firebase ships them, and access is decided by the sign-in and the server.
export const firebaseConfig = {
  apiKey: "AIzaSyAINJPOIRZ8buP_xob11l-cRhqBjEWHYjA",
  authDomain: "big4-app.firebaseapp.com",
  projectId: "big4-app",
  appId: "1:412428780736:web:1e204e98257d70159a5925",
} as const;

/** Where the Cloud Functions answer (the same address the Android and Windows apps use). */
export const functionsBase =
  process.env.NEXT_PUBLIC_FUNCTIONS_BASE ?? "https://asia-south1-big4-app.cloudfunctions.net";
