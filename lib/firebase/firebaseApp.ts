import { initializeApp, getApps, getApp } from "firebase/app";

function requireEnv(name: string) {
  const value = process.env[name];
  // console.log(`Env var ${name}:`, value ? "FOUND" : "MISSING");
  if (!value) {
    throw new Error(`Missing env var: ${name}`);
  }
  return value;
}

// const firebaseConfig = {
//   apiKey: requireEnv("NEXT_PUBLIC_FIREBASE_API_KEY"),
//   authDomain: requireEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN"),
//   projectId: requireEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID"),
//   storageBucket: requireEnv("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET"),
//   messagingSenderId: requireEnv("NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID"),
//   appId: requireEnv("NEXT_PUBLIC_FIREBASE_APP_ID"),
//   //measurementId: requireEnv("NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID")

// };



const firebaseConfig = {
  apiKey: 'AIzaSyALMJ2x6Qsnkpc9Hf_N5K2Dt2kAOxcvops',
  authDomain: 'cc-booking-karma.firebaseapp.com',
  projectId: 'cc-booking-karma',
  storageBucket:'cc-booking-karma.firebasestorage.app',
  messagingSenderId: '784887879247',
  appId: '1:784887879247:web:24965c764fe5f31596bc3a',
  //measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};



export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
