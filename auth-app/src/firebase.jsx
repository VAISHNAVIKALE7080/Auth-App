
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyCiShML3fD-zOMSCtBdZU_5cEBt6OA8_C8",
  authDomain: "auth-app-2eb85.firebaseapp.com",
  projectId: "auth-app-2eb85",
  storageBucket: "auth-app-2eb85.firebasestorage.app",
  messagingSenderId: "543576355840",
  appId: "1:543576355840:web:75c9f439b4a5e72a8d14e5",
  measurementId: "G-EKFT6QSQFS"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app); 
