import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { getProfile, updateProfile } from '../services/api';
import { Ionicons } from '@expo/vector-icons';

export default function EditProfileScreen() {
    const [user, setUser] = useState(null);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => { loadProfile(); }, []);

    const loadProfile = async () => {
        try {
            const res = await getProfile();
            const data = res.data.user ?? res.data;
            setUser(data);
            setName(data.name ?? '');
            setPhone(data.customer?.phone ?? '');
            setAddress(data.customer?.address ?? '');
        } catch (error) {
            Alert.alert('Error', 'Gagal memuat profile');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await updateProfile({ name, phone, address });
            setUser(res.data.user);
            const userData = await AsyncStorage.getItem('user');
            if (userData) await AsyncStorage.setItem('user', JSON.stringify({ ...JSON.parse(userData), name }));
            Alert.alert('Sukses', 'Profile berhasil diupdate!', [{ text: 'OK', onPress: () => router.back() }]);
        } catch (error) {
            Alert.alert('Error', 'Gagal menyimpan profile');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" color="#1A6BFF" /></View>;

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} contentContainerStyle={{ paddingBottom: 40 }}>

            {/* HEADER */}
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingTop: 60, paddingBottom: 24 }}>
                <TouchableOpacity onPress={() => router.push('/profile')} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center', marginRight: 16 }}>
                    <Ionicons name="arrow-back" size={18} color="#111827" />
                </TouchableOpacity>
                <Text style={{ fontSize: 18, fontWeight: '800', color: '#111827' }}>Edit Profile</Text>
            </View>

            {/* AVATAR */}
            <View style={{ alignItems: 'center', marginBottom: 32 }}>
                <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: '#1A6BFF', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: '#fff', fontSize: 32, fontWeight: '800' }}>{user?.name?.charAt(0).toUpperCase()}</Text>
                </View>
            </View>

            {/* FORM */}
            <View style={{ paddingHorizontal: 24 }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#4B5563', marginBottom: 6 }}>Nama Lengkap</Text>
                <TextInput style={{ height: 48, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1.8, borderColor: '#F3F4F6', backgroundColor: '#F9FAFB', fontSize: 14, marginBottom: 16 }} value={name} onChangeText={setName} placeholder="Nama lengkap" />

                <Text style={{ fontSize: 13, fontWeight: '600', color: '#4B5563', marginBottom: 6 }}>Email</Text>
                <TextInput style={{ height: 48, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1.8, borderColor: '#F3F4F6', backgroundColor: '#F0F0F0', fontSize: 14, marginBottom: 16, color: '#9CA3AF' }} value={user?.email} editable={false} />

                <Text style={{ fontSize: 13, fontWeight: '600', color: '#4B5563', marginBottom: 6 }}>Nomor HP</Text>
                <TextInput style={{ height: 48, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1.8, borderColor: '#F3F4F6', backgroundColor: '#F9FAFB', fontSize: 14, marginBottom: 16 }} value={phone} onChangeText={setPhone} placeholder="08xxxxxxxxxx" keyboardType="phone-pad" />

                <Text style={{ fontSize: 13, fontWeight: '600', color: '#4B5563', marginBottom: 6 }}>Alamat</Text>
                <TextInput style={{ paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, borderWidth: 1.8, borderColor: '#F3F4F6', backgroundColor: '#F9FAFB', fontSize: 14, marginBottom: 32, minHeight: 80, textAlignVertical: 'top' }} value={address} onChangeText={setAddress} placeholder="Alamat lengkap" multiline />

                <TouchableOpacity style={{ height: 48, backgroundColor: '#1A6BFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center', shadowColor: '#1A6BFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 }} onPress={handleSave} disabled={saving}>
                    {saving ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>Simpan Perubahan</Text>}
                </TouchableOpacity>
            </View>

        </ScrollView>
    );
}