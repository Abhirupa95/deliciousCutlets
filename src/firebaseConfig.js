import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

const FB_API_KEY = "AIzaSyBq6Ao2j_dRj37JoYLeKuAzd9Qm4TaUhdM";
const FB_AUTH_DOMAIN = "delicious-cutlets.firebaseapp.com";
const FB_PROJECT_ID = "delicious-cutlets";
const FB_STORAGE_BUCKET = "delicious-cutlets.appspot.com";
const FB_MESSAGING_SENDER_ID = "delicious-cutlets.appspot.com";
const FB_APP_ID = "1:250212813498:web:c42d75d29928b650515083";
const FB_MEASUREMENT_ID = "G-DRYHT5QZSN";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: FB_API_KEY,
  authDomain: FB_AUTH_DOMAIN,
  projectId: FB_PROJECT_ID,
  storageBucket: FB_STORAGE_BUCKET,
  messagingSenderId: FB_MESSAGING_SENDER_ID,
  appId: FB_APP_ID,
  measurementId: FB_MEASUREMENT_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const analytics = getAnalytics(app);

export { auth, db, storage, analytics };
