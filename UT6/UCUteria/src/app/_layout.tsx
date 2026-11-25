import { Stack } from 'expo-router';
import { CartProvider } from '../CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="producto/[id]" options={{ title: 'Producto' }} />
        <Stack.Screen name="checkout" options={{ presentation: 'modal', title: 'Checkout' }} />
      </Stack>
    </CartProvider>
  );
}
