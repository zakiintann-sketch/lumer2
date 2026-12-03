
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBJyi4vz2otfveppjzRmWaSYAN1Fayf4E4",
  authDomain: "shopku-ad6e3.firebaseapp.com",
  projectId: "shopku-ad6e3",
  storageBucket: "shopku-ad6e3.firebasestorage.app",
  messagingSenderId: "1094908762865",
  appId: "1:1094908762865:web:46e5a7d5050ee93910a750"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.dbSHOPKU = db;
window.collectionSHOPKU = collection;
window.addDocSHOPKU = addDoc;
window.getDocsSHOPKU = getDocs;
getDocs(collection(db, "products"))
.then((hasil) => {
    console.log("Firebase berhasil dihubungkan!");
    console.log("Jumlah produk:", hasil.size);
})
.catch((error) => {
    console.error("Koneksi Firebase gagal:", error);
});