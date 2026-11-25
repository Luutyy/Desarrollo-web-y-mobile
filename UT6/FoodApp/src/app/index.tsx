import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import Item from '../components/Item';
import { useCart } from '../CartContext';
import { API_URL, AZUL, HEADERS } from '../config';

export default function Menu() {
  const { carrito, agregar, sacar } = useCart();
  const [menus, setMenus] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);
  const [categoriaId, setCategoriaId] = useState('todas');
  const [error, setError] = useState(false);

  // Recarga al entrar a la pestaña (así el stock se actualiza después de comprar)
  const cargar = useCallback(() => {
    setError(false);
    Promise.all([
      fetch(`${API_URL}/menus`, { headers: HEADERS }).then((r) => r.json()),
      fetch(`${API_URL}/categorias`, { headers: HEADERS }).then((r) => r.json()),
    ])
      .then(([m, c]) => {
        setMenus(m);
        setCategorias(c);
      })
      .catch(() => setError(true));
  }, []);

  useFocusEffect(cargar);

  // Igual que en la web: stock disponible = stock - lo que hay en el carrito
  const productosConStock = menus
    .filter((m) => categoriaId === 'todas' || m.categoriaId === categoriaId)
    .map((m) => {
      const enCarrito = carrito.find((i: any) => i.id === m.id);
      return { ...m, stockDisponible: m.cantidad - (enCarrito ? enCarrito.qty : 0) };
    });

  if (error) {
    return (
      <View style={styles.centro}>
        <Text>No se pudo conectar con el servidor</Text>
        <Button title="Reintentar" onPress={cargar} />
      </View>
    );
  }

  return (
    <View style={styles.pagina}>
      <View style={styles.categorias}>
        <Chip texto="Todas" activo={categoriaId === 'todas'} onPress={() => setCategoriaId('todas')} />
        {categorias.map((c) => (
          <Chip
            key={c.id}
            texto={`${c.icono} ${c.nombre}`}
            activo={categoriaId === c.id}
            onPress={() => setCategoriaId(c.id)}
          />
        ))}
      </View>

      <FlatList
        data={productosConStock}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Item item={item} onAgregar={agregar} onSacar={sacar} />}
      />
    </View>
  );
}

function Chip({ texto, activo, onPress }: { texto: string; activo: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, activo && { backgroundColor: AZUL }]}>
      <Text style={{ color: activo ? 'white' : AZUL }}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pagina: { flex: 1, padding: 10, backgroundColor: 'white' },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  categorias: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  chip: { borderWidth: 1, borderColor: AZUL, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
});
