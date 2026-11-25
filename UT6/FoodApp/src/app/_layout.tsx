import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { AZUL } from '../config';
import { CartProvider, useCart } from '../CartContext';

function Pestanas() {
  const { cantidadTotal } = useCart();

  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: 'left',
        headerTitleStyle: { color: AZUL, fontSize: 28, fontWeight: 'bold' },
        headerStyle: { backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: AZUL },
        tabBarActiveTintColor: AZUL,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Food app', tabBarLabel: 'Menú', tabBarIcon: () => <Text>🍔</Text> }}
      />
      <Tabs.Screen
        name="cuenta"
        options={{
          title: 'Food app',
          tabBarLabel: 'Cuenta',
          tabBarBadge: cantidadTotal > 0 ? cantidadTotal : undefined,
          tabBarIcon: () => <Text>🧾</Text>,
        }}
      />
    </Tabs>
  );
}

export default function RootLayout() {
  return (
    <CartProvider>
      <Pestanas />
    </CartProvider>
  );
}
