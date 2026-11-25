import { Tabs } from 'expo-router';
import { useCart } from '../../CartContext';

export default function TabsLayout() {
  const { cantidad } = useCart();

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: 'Menú' }} />
      <Tabs.Screen
        name="carrito"
        options={{ title: 'Carrito', tabBarBadge: cantidad > 0 ? cantidad : undefined }}
      />
    </Tabs>
  );
}
