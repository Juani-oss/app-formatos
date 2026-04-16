import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDWpdwkgVZoF8TIp2YsP8Topatzz-cFlgU",
  authDomain: "app-fire-622f6.firebaseapp.com",
  databaseURL: "https://app-fire-622f6-default-rtdb.firebaseio.com",
  projectId: "app-fire-622f6",
  storageBucket: "app-fire-622f6.firebasestorage.app",
  messagingSenderId: "996799714054",
  appId: "1:996799714054:web:cf3d10f747634b044fc487"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);