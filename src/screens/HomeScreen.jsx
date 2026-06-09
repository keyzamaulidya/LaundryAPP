import { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert, TouchableOpacity, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getStatusLaundry } from '../services/api';

const STATUS_COLOR = { 'antrian': '#d80000', 'dicuci': '#ffba39', 'disetrika': '#ffdd00', 'siap diambil': '#2f9a21', 'diambil': '#1A6BFF' };
const STATUS_BG = { 'antrian': '#FEF2F2', 'dicuci': '#FFF7ED', 'disetrika': '#FEFCE8', 'siap diambil': '#F0FDF4', 'diambil': '#EFF6FF' };
const STATUS_LABEL = { 'antrian': 'Antrian', 'dicuci': 'Sedang Dicuci', 'disetrika': 'Sedang Disetrika', 'siap diambil': 'Siap Diambil', 'diambil': 'Sudah Diambil' };

export default function HomeScreen() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        try {
            const userData = await AsyncStorage.getItem('user');
            if (userData) setUser(JSON.parse(userData));
            const res = await getStatusLaundry();
            setTransactions(res.data.data ?? res.data);
        } catch (error) {
            Alert.alert('Error', 'Gagal memuat data');
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

    const renderItem = ({ item }) => (
        <View style={{ backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 }}>
            {/* Baris atas - nama layanan + ikon bayar */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <Text style={{ fontSize: 15, fontWeight: '700', color: '#111827', flex: 1 }}>{item.service?.service_name}</Text>
                <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: item.payment_status === 'paid' ? '#1A6BFF' : '#E5E7EB', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 13, fontWeight: '800', color: item.payment_status === 'paid' ? '#fff' : '#9CA3AF' }}>{item.payment_status === 'paid' ? '✓' : '!'}</Text>
                </View>
            </View>

            {/* Total harga */}
            <Text style={{ fontSize: 13, color: '#6B7280', marginBottom: 12 }}>{formatPrice(item.total_price)}</Text>

            {/* Garis */}
            <View style={{ height: 1, backgroundColor: '#F3F4F6', marginBottom: 12 }} />

            {/* Status */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: STATUS_COLOR[item.status] ?? '#6B7280', marginRight: 8 }} />
                <Text style={{ fontSize: 13, fontWeight: '600', color: STATUS_COLOR[item.status] ?? '#6B7280' }}>{STATUS_LABEL[item.status] ?? item.status}</Text>
                <Text style={{ fontSize: 12, color: '#9CA3AF', marginLeft: 'auto' }}>{item.invoice_code}</Text>
            </View>
        </View>
    );

    if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" color="#1A6BFF" /></View>;

    return (
        <View style={{ flex: 1, backgroundColor: '#F5F7FA' }}>

            {/* HEADER BIRU */}
            <View style={{ backgroundColor: '#1A6BFF', paddingTop: 110, paddingBottom: 50, paddingHorizontal: 28, overflow: 'hidden' }}>
                {/* Polkadot */}
                {[...Array(8)].map((_, row) =>
                    [...Array(10)].map((_, col) => (
                        <View key={`${row}-${col}`} style={{ position: 'absolute', width: 3, height: 3, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.25)', top: row * 28 + 14, left: col * 38 + 10 }} />
                    ))
                )}
                {/* Isi header */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View>
                        <Text style={{ fontSize: 32, fontWeight: '800', color: '#fff' }}>Hallo, {user?.name ?? 'Customer'}</Text>
                        <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>Pantau status cucianmu di sini</Text>
                    </View>
                </View>
            </View>

            {/* CARD PUTIH OVERLAP */}
            <View style={{ backgroundColor: '#F5F7FA', borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -20, flex: 1, paddingHorizontal: 20, paddingTop: 20 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 16 }}>Cucian Kamu</Text>

                {transactions.length === 0 ? (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 60 }}>
                        <Text style={{ fontSize: 32, marginBottom: 12 }}>👕</Text>
                        <Text style={{ color: '#9CA3AF', fontSize: 14, fontWeight: '600' }}>Belum ada transaksi</Text>
                    </View>
                ) : (
                    <FlatList data={transactions} keyExtractor={(item) => item.id.toString()} renderItem={renderItem} showsVerticalScrollIndicator={false} />
                )}
            </View>

        </View>
    );
}