import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// ⚠️ REPLACE WITH YOUR FIREBASE CONFIG KEYS
const firebaseConfig = {
  apiKey: "AIzaSyDzR0fkgDh9cGh1cwOGx8wT6RAnu4a5E8Q",
  authDomain: "hincha-app-dev.firebaseapp.com",
  projectId: "hincha-app-dev",
  storageBucket: "hincha-app-dev.firebasestorage.app",
  messagingSenderId: "518577063847",
  appId: "1:518577063847:web:71e5b964d01ce047641882"
};

const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export { auth };
