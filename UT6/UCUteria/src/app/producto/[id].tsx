import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { API_URL, useCart } from '../../CartContext';

export default function Producto() {
  const { id } = useLocalSearchParams();
  const { items, add, changeQty, remove } = useCart();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_URL}/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  if (!product) return <Text>Cargando...</Text>;

  const enCarrito = items.find((i: any) => i.id === product.id);

  return (
    <View style={{ alignItems: 'center', padding: 20, gap: 8 }}>
      <Text style={{ fontSize: 80 }}>{product.img}</Text>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{product.name}</Text>
      <Text>{product.category}</Text>
      <Text>{product.desc}</Text>
      <Text style={{ fontSize: 20 }}>${product.price}</Text>

      {enCarrito ? (
        <View style={{ alignItems: 'center', gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Button title="-" onPress={() => changeQty(product.id, -1)} />
            <Text style={{ fontSize: 20 }}>{enCarrito.qty}</Text>
            <Button title="+" onPress={() => changeQty(product.id, 1)} />
          </View>
          <Button title="Quitar del carrito" color="red" onPress={() => remove(product.id)} />
        </View>
      ) : (
        <Button title="Agregar al carrito" onPress={() => add(product)} />
      )}
    </View>
  );
}
