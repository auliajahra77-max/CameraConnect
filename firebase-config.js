import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import { getAuth, signInAnonymously } from
"https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// Konfigurasi Firebase
const firebaseConfig = {
   apiKey: "AIzaSyCfhQdzUgXUZ7pTLRrEph3-mys4vim8iu4",
    authDomain: "cameraconnect-81cb8.firebaseapp.com",
    projectId: "cameraconnect-81cb8",
    storageBucket: "cameraconnect-81cb8.firebasestorage.app",
    messagingSenderId: "1073922981691",
    appId: "1:1073922981691:web:cbd7727e4315f80f21811e"
  };

// Mengaktifkan Firebase
const app = initializeApp(firebaseConfig);

// Mengaktifkan Authentication
const auth = getAuth(app);

// Mengaktifkan Firestore
const db = getFirestore(app);

// Login otomatis tanpa akun
signInAnonymously(auth)
    .then(() => {
        console.log("Firebase berhasil terhubung!");
    })
    .catch((error) => {
        console.error("Firebase error:", error);
    });

export { app, auth, db };