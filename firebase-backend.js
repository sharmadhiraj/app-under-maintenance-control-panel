import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getDatabase,
  onValue,
  ref,
  update,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

export function createFirebaseBackend({ apiKey, projectId, databaseURL }) {
  const app = initializeApp({
    apiKey,
    projectId,
    authDomain: `${projectId}.firebaseapp.com`,
    databaseURL: databaseURL ?? `https://${projectId}-default-rtdb.firebaseio.com`,
  });
  const auth = getAuth(app);
  const database = getDatabase(app);

  return {
    mode: "firebase",
    onUser: (callback) => onAuthStateChanged(auth, (user) => callback(user?.email ?? null)),
    signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
    signOut: () => signOut(auth),
    onState: (callback, onError) =>
      onValue(
        ref(database),
        (snapshot) => {
          const data = snapshot.val() ?? {};
          callback({
            isUnderMaintenance: data.is_under_maintenance === true,
            message: data.under_maintenance_message ?? "",
          });
        },
        onError,
      ),
    setStatus: (isUnderMaintenance) =>
      update(ref(database), { is_under_maintenance: isUnderMaintenance }),
    setMessage: (message) => update(ref(database), { under_maintenance_message: message }),
  };
}
