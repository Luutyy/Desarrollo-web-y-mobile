import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { API_URL, useCart } from '../../CartContext';

const categorias = ['Todas', 'Café', 'Té', 'Pastelería', 'Sándwiches'];

export default function Menu() {
  const router = useRouter();
  const { add } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [categoria, setCategoria] = useState('Todas');
  const [orden, setOrden] = useState('az');

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => alert('No se pudo conectar con el servidor'));
  }, []);

  const lista = products.filter(
    (p) =>
      (categoria === 'Todas' || p.category === categoria) &&
      (p.name + p.desc).toLowerCase().includes(search.toLowerCase()),
  );

  // Ordenar
  if (orden === 'az') lista.sort((a, b) => a.name.localeCompare(b.name));
  if (orden === 'za') lista.sort((a, b) => b.name.localeCompare(a.name));
  if (orden === 'precio-asc') lista.sort((a, b) => a.price - b.price);
  if (orden === 'precio-desc') lista.sort((a, b) => b.price - a.price);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <TextInput
        placeholder="Buscar..."
        value={search}
        onChangeText={setSearch}
        style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}
      />

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
        {categorias.map((c) => (
          <Button key={c} title={c} onPress={() => setCategoria(c)} color={c === categoria ? 'saddlebrown' : 'gray'} />
        ))}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginVertical: 8 }}>
        <Button title="A-Z" onPress={() => setOrden('az')} color={orden === 'az' ? 'saddlebrown' : 'gray'} />
        <Button title="Z-A" onPress={() => setOrden('za')} color={orden === 'za' ? 'saddlebrown' : 'gray'} />
        <Button title="Precio ↑" onPress={() => setOrden('precio-asc')} color={orden === 'precio-asc' ? 'saddlebrown' : 'gray'} />
        <Button title="Precio ↓" onPress={() => setOrden('precio-desc')} color={orden === 'precio-desc' ? 'saddlebrown' : 'gray'} />
      </View>

      <FlatList
        data={lista}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/producto/${item.id}`)}
            style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 8, gap: 10 }}
          >
            <Text style={{ fontSize: 36 }}>{item.img}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: 'bold' }}>{item.name}</Text>
              <Text>{item.category}</Text>
              <Text>${item.price}</Text>
            </View>
            <Button title="Agregar" onPress={() => add(item)} />
          </Pressable>
        )}
      />
    </View>
  );
}
