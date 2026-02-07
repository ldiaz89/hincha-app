import React, { createContext, useState, useEffect } from 'react';
import { auth } from '../config/firebase';
import api from '../services/api';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    const idToken = await firebaseUser.getIdToken();
                    // We assume api interceptor handles the token if user is set, 
                    // but here user state might not be ready. 
                    // Ideally api.interceptors.request uses auth.currentUser which is synchronous in Firebase SDK v9+ usually
                    // but let's be safe and wait for the interceptor or just make the call.
                    const response = await api.get('/users/me/');
                    setUser({ ...firebaseUser, ...response.data.user });
                } catch (error) {
                    console.log("Error fetching profile on restore:", error);
                    setUser(firebaseUser);
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const login = async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log("Firebase Login Success:", userCredential.user.email);

            // Backend Sync
            const response = await api.get('/users/me/');
            console.log("Backend Profile Response:", response.data);

            // Merge Firebase user with Backend user data
            const mergedUser = { ...userCredential.user, ...response.data.user };
            setUser(mergedUser);

            return userCredential;
        } catch (error) {
            console.error("Login Error:", error);
            throw error;
        }
    };

    const logout = () => {
        return signOut(auth);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
