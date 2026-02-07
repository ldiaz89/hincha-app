import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, Image, StatusBar, TextInput, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        try {
            await login(email, password);
        } catch (error) {
            Alert.alert('Login Failed', error.message);
        }
    };

    return (
        <LinearGradient
            colors={['#8B0000', '#000000']}
            style={styles.container}
        >
            <StatusBar barStyle="light-content" />

            <View style={styles.logoContainer}>
                {/* Placeholder for Logo */}
                <Text style={styles.title}>HINCHA</Text>
                <Text style={styles.subtitle}>Passion for the game</Text>
            </View>

            <View style={styles.formContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#ccc"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#ccc"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
                    <Text style={styles.loginBtnText}>LOGIN</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.registerBtn}
                    onPress={() => navigation.navigate('Register')}
                >
                    <Text style={styles.registerBtnText}>Create new account</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    logoContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 50,
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#fff',
        letterSpacing: 2,
    },
    subtitle: {
        color: '#ccc',
        fontSize: 14,
        marginTop: 5,
        fontStyle: 'italic',
    },
    formContainer: {
        flex: 1.5,
        paddingHorizontal: 30,
        width: '100%',
    },
    input: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 8,
        color: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 15,
        fontSize: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    loginBtn: {
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 20,
    },
    loginBtnText: {
        color: '#8B0000',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 1,
    },
    registerBtn: {
        alignItems: 'center',
        padding: 10,
    },
    registerBtnText: {
        color: '#fff',
        fontSize: 14,
        textDecorationLine: 'underline',
    }
});
