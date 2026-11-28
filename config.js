// Configuration publique du projet Firebase (ces valeurs ne sont pas secrètes : l'accès est protégé par les règles Firestore).
export const firebaseConfig = {
  apiKey: "AIzaSyCJ2odwi5S-3Ot8D7tKWkCZt4W7WeERxr8",
  authDomain: "carnet-de-cuisine-e5c5a.firebaseapp.com",
  projectId: "carnet-de-cuisine-e5c5a",
  storageBucket: "carnet-de-cuisine-e5c5a.firebasestorage.app",
  messagingSenderId: "1079206527705",
  appId: "1:1079206527705:web:0ed72ce66ddb8425b774c8",
};
// Modèle Gemini utilisé pour lire photos, textes et adresses
export const MODELE_IA = "gemini-flash-latest";
// Modèle de secours quand le principal est saturé
export const MODELE_SECOURS = "gemini-flash-lite-latest";
