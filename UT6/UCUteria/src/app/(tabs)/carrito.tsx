import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import { useCart } from '../../CartContext';

export default function Carrito() {
  const router = useRouter();
  const { items, coupon, setCoupon, changeQty, clear, subtotal, descuento, iva, envio, total } = useCart();
  const [codigo, setCodigo] = useState('');

  const aplicarCupon = () => {
    if (codigo.trim().toUpperCase() === 'DESC10') {
      setCoupon('DESC10');
      setCodigo('');
    } else {
      alert('Cupón inválido');
    }
  };

  if (items.length === 0) {
    return <Text style={{ padding: 20, textAlign: 'center' }}>El carrito está vacío</Text>;
  }

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 8, gap: 10 }}>
            <Text style={{ fontSize: 30 }}>{item.img}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: 'bold' }}>{item.name}</Text>
              <Text>Subtotal: ${item.price * item.qty}</Text>
            </View>
            <Button title="-" onPress={() => changeQty(item.id, -1)} />
            <Text>{item.qty}</Text>
            <Button title="+" onPress={() => changeQty(item.id, 1)} />
          </View>
        )}
      />

      <Button title="Vaciar carrito" color="red" onPress={clear} />

      <View style={{ flexDirection: 'row', gap: 8, marginVertical: 10 }}>
        <TextInput
          placeholder="Cupón"
          value={codigo}
          onChangeText={setCodigo}
          autoCapitalize="characters"
          style={{ flex: 1, borderWidth: 1, padding: 8 }}
        />
        <Button title="Aplicar" onPress={aplicarCupon} />
      </View>
      {coupon !== '' && <Text>Cupón {coupon} aplicado (-10%)</Text>}

      <Text>Subtotal: ${subtotal.toFixed(2)}</Text>
      {descuento > 0 && <Text>Descuento: -${descuento.toFixed(2)}</Text>}
      <Text>IVA 22%: ${iva.toFixed(2)}</Text>
      <Text>Envío: ${envio}</Text>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>Total: ${total.toFixed(2)}</Text>

      <Button title="Finalizar compra" onPress={() => router.push('/checkout')} />
    </View>
  );
}
