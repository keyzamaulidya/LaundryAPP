import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { login } from '../services/api';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Email dan password wajib diisi!');
            return;
        }
        setLoading(true);
        try {
            console.log('Mencoba login...');
            const res = await login(email, password);
            console.log('Response:', JSON.stringify(res.data));
            const token = res.data.token;
            await AsyncStorage.setItem('token', token);
            await AsyncStorage.setItem('user', JSON.stringify(res.data.user));
            router.replace('/home');
        } catch (error) {
            Alert.alert('Login Gagal', 'Email atau password salah!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>

            {/* BAGIAN ATAS - BIRU SEPEREMPAT LAYAR */}
            <View style={{ height: '25%', backgroundColor: '#1A6BFF', justifyContent: 'center', alignItems: 'center' }}>
                {/* Polkadot grid rapi */}
                {[...Array(8)].map((_, row) =>
                    [...Array(10)].map((_, col) => (
                        <View key={`${row}-${col}`} style={{ position: 'absolute', width: 3, height: 3, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.25)', top: row * 50 + 14, left: col * 38 + 20 }} />
                    ))
                )}
            </View>

            {/* CARD LOGIN */}
            <View style={{ flex: 1, backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -40, paddingHorizontal: 24, paddingTop: 40 }}>
                <Text style={{ fontSize: 28, fontWeight: '800', color: '#1A6BFF', marginBottom: 40, textAlign: 'center' }}>Log In</Text>

                {/* Input Email */}
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#4B5563', marginBottom: 6 }}>Email</Text>
                <TextInput style={{ height: 48, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1.8, borderColor: '#F3F4F6', backgroundColor: '#F9FAFB', fontSize: 14, color: '#111827', marginBottom: 22 }} placeholder="contoh@email.com" placeholderTextColor="#D1D5DB" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

                {/* Input Password */}
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#4B5563', marginBottom: 6 }}>Password</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', height: 48, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1.8, borderColor: '#F3F4F6', backgroundColor: '#F9FAFB', marginBottom: 22 }}>
                    <TextInput style={{ flex: 1, fontSize: 14, color: '#111827' }} placeholder="Masukkan password" placeholderTextColor="#D1D5DB" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Text style={{ fontSize: 12, color: '#9CA3AF' }}>{showPassword ? 'Hide' : 'Show'}</Text>
                    </TouchableOpacity>
                </View>

                {/* Helper text */}
                <Text style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 22, lineHeight: 16 }}>
                    Dengan masuk, kamu menyetujui{' '}
                    <Text style={{ color: '#1A6BFF', fontWeight: '600' }}>Kebijakan Privasi</Text>
                    {' '}dan{' '}
                    <Text style={{ color: '#1A6BFF', fontWeight: '600' }}>Ketentuan Penggunaan</Text>
                    {' '}platform kami.
                </Text>

                {/* Tombol Login */}
                <TouchableOpacity style={{ height: 48, backgroundColor: '#1A6BFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center', shadowColor: '#1A6BFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 }} onPress={handleLogin} disabled={loading}>
                    {loading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>Masuk</Text>}
                </TouchableOpacity>

            </View>
        </View>
    );
}