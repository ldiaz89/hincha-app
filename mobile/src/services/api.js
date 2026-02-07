import axios from 'axios';
import { Platform } from 'react-native';
import { auth } from '../config/firebase';

// For physical device testing, use your computer's local LAN IP.
// 10.0.2.2 is ONLY for Android Emulator. localhost is ONLY for iOS Simulator.
const API_URL = 'http://192.168.100.14:8000/api';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use(
    async (config) => {
        const user = auth.currentUser;
        if (user) {
            const token = await user.getIdToken();
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
