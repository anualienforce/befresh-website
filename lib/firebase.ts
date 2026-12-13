import { getApp, getApps, initializeApp } from "firebase/app";
import { browserSessionPersistence, getAuth, setPersistence } from "firebase/auth";
import { firebaseConfig } from "@/config/firebase";

/**
 * Sign-in only (this site never creates accounts). The login lasts for this browser tab, so closing
 * the tab on a shared computer signs the person out.
 */
export function webAuth() {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  void setPersistence(auth, browserSessionPersistence);
  return auth;
}
