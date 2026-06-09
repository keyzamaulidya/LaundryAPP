import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarShowLabel: false,
      tabBarStyle: { position: 'absolute', bottom: 30, marginHorizontal: 115, borderRadius: 50, backgroundColor: '#fff', height: 65, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 8, borderTopWidth: 0},
      tabBarItemStyle: { margin: 13, borderRadius: 24, gap: 10 },
    }}>
      <Tabs.Screen name="index" options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="login" options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="welcome" options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="modal" options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="edit-profile" options={{ href: null, tabBarStyle: { display: 'none' } }} />
      <Tabs.Screen name="home" options={{
        tabBarIcon: ({ focused }) => (
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: focused ? '#1A6BFF' : 'transparent', justifyContent: 'center', alignItems: 'center' }}>
            <Feather name="home" size={20} color={focused ? '#fff' : '#9CA3AF'} />
          </View>
        )
      }} />
      <Tabs.Screen name="profile" options={{
        tabBarIcon: ({ focused }) => (
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: focused ? '#1A6BFF' : 'transparent', justifyContent: 'center', alignItems: 'center' }}>
            <Feather name="user" size={20} color={focused ? '#fff' : '#9CA3AF'} />
          </View>
        )
      }} />
    </Tabs>
  );
}