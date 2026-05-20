import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

// Replace these with your actual Firebase config
// If you leave them empty, the application will gracefully fall back to a Mock OAuth flow
const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

let auth = null;
let provider = null;

try {
  if (firebaseConfig.apiKey) {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    provider = new GoogleAuthProvider();
  } else {
    console.warn("Firebase config is missing. Falling back to Mock Authentication mode.");
  }
} catch (error) {
  console.warn("Firebase initialization failed. Falling back to Mock Authentication mode.", error);
}

export { auth, provider, signInWithPopup, signOut, onAuthStateChanged };
