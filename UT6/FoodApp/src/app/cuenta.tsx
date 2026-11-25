import { useRouter } from 'expo-router';
import { Alert, Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import ItemCarrito from '../components/ItemCarrito';
import { useCart } from '../CartContext';
import { API_URL, HEADERS } from '../config';

export default function Cuenta() {
  const router = useRouter();
  const { carrito, eliminar, vaciar, total } = useCart();

  async function comprar() {
    try {
      // 1) registrar la compra
      await fetch(`${API_URL}/compras`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({
          items: carrito.map((i: any) => ({ id: i.id, nombre: i.nombre, precio: i.precio, cantidad: i.qty })),
          total,
          fecha: new Date().toISOString(),
        }),
      });

      // 2) descontar el stock de cada menú
      for (const i of carrito) {
        await fetch(`${API_URL}/menus/${i.id}`, {
          method: 'PATCH',
          headers: HEADERS,
          body: JSON.stringify({ cantidad: i.cantidad - i.qty }),
        });
      }

      vaciar();
      Alert.alert('¡Compra realizada!', undefined, [{ text: 'OK', onPress: () => router.navigate('/') }]);
    } catch {
      Alert.alert('Error', 'No se pudo registrar la compra');
    }
  }

  return (
    <ScrollView style={{ backgroundColor: 'white' }} contentContainerStyle={{ padding: 10 }}>
      <View style={styles.carrito}>
        <Text style={styles.titulo}>Cuenta</Text>

        {carrito.length === 0 ? (
          <Text style={styles.vacio}>El carrito esta vacio</Text>
        ) : (
          carrito.map((item: any) => <ItemCarrito key={item.id} item={item} eliminar={eliminar} />)
        )}

        <Text style={styles.titulo}>Total: ${total}</Text>

        {carrito.length > 0 && <Button title="Confirmar compra" onPress={comprar} />}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  carrito: { borderWidth: 1, borderColor: 'black', borderRadius: 40, padding: 20 },
  titulo: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  vacio: { textAlign: 'center', fontSize: 16, marginVertical: 8 },
});
