import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, ActivityIndicator, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { getProfile } from '../services/api';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadProfile(); }, []);

  const loadProfile = async () => {
    try {
      const res = await getProfile();
      const data = res.data.user ?? res.data;
      setUser(data);
    } catch (error) {
      Alert.alert('Error', 'Gagal memuat profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    router.replace('/login');
  };

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" color="#1A6BFF" /></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F7FA' }} contentContainerStyle={{ paddingBottom: 40 }}>

      {/* HEADER */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 65, paddingBottom: 40, backgroundColor: '#F5F7FA' }}>
        <Text style={{ fontSize: 20, fontWeight: '800', color: '#111827' }}>Profile</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={{ color: '#EF4444', fontWeight: '600', fontSize: 14 }}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* AVATAR + NAMA */}
      <View style={{ alignItems: 'center', paddingBottom: 35 }}>
        <View style={{ alignItems: 'center', marginBottom: 12 }}>
          <View style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: '#1A6BFF', justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 34, fontWeight: '800' }}>{user?.name?.charAt(0).toUpperCase()}</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/edit-profile')} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, marginTop: -12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
            <Ionicons name="pencil-outline" size={11} color="#1A6BFF" />
            <Text style={{ fontSize: 11, color: '#1A6BFF', fontWeight: '700', marginLeft: 4 }}>Edit</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ fontSize: 23, fontWeight: '800', color: '#111827', marginTop: 2 }}>{user?.name}</Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: '#FEF3C7' }}>
          <Ionicons name="ribbon-outline" size={14} color="#B45309" />
          <Text style={{ fontSize: 12, fontWeight: '700', color: '#B45309', marginLeft: 6 }}>Laundry Member</Text>
        </View>
      </View>

      {/* INFORMASI PRIBADI */}
      <View style={{ paddingHorizontal: 24 }}>
        <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 12 }}>Informasi Pribadi</Text>

        <View style={{ backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 20, paddingVertical: 4 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
            <View style={{ width: 40, height: 40, borderRadius: 50, backgroundColor: '#EFF6FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 }}>
              <Ionicons name="mail-outline" size={18} color="#1A6BFF" />
            </View>
            <View>
              <Text style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 2 }}>Email</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>{user?.email}</Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
            <View style={{ width: 40, height: 40, borderRadius: 50, backgroundColor: '#EFF6FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 }}>
              <Ionicons name="call-outline" size={18} color="#1A6BFF" />
            </View>
            <View>
              <Text style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 2 }}>Nomor HP</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>{user?.customer?.phone ?? '-'}</Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 16 }}>
            <View style={{ width: 40, height: 40, borderRadius: 50, backgroundColor: '#EFF6FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 }}>
              <Ionicons name="location-outline" size={18} color="#1A6BFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 2 }}>Alamat</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>{user?.customer?.address ?? '-'}</Text>
            </View>
          </View>
        </View>
      </View>

    </ScrollView>
  );
}