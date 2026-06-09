import { View, Text, Image, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function WelcomeScreen() {
  return (
    <TouchableOpacity activeOpacity={1} onPress={() => router.push('/login')} style={{ flex: 1, backgroundColor: '#1A6BFF' }}>
      {/* Polkadot grid */}
      {[...Array(20)].map((_, row) =>
        [...Array(10)].map((_, col) => (
          <View key={`${row}-${col}`} style={{ position: 'absolute', width: 3, height: 3, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.25)', top: row * 50 + 14, left: col * 38 + 20 }} />
        ))
      )}

      {/* Tengah - Ilustrasi */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Image source={require('../../assets/images/laundry.png')} style={{ width: 280, height: 280, resizeMode: 'contain', marginBottom: -100 }} />
      </View>

      {/* Teks bawah */}
      <View style={{ paddingHorizontal: 30, paddingBottom: 60 }}>
        <Text style={{ fontSize: 28, fontWeight: '800', color: '#fff', lineHeight: 36 }}>Noda out,{'\n'}puas all out.</Text>
        <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 12, lineHeight: 20 }}>Kelola transaksi laundry dengan mudah dan pantau status cucian secara langsung — kapan saja, di mana saja.</Text>
        <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 50, textAlign: 'center' }}>Tap di mana saja untuk mulai</Text>
      </View>

    </TouchableOpacity>
  );
}