import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ItemCarrito({ item, eliminar }: any) {
  return (
    <View style={styles.itemCarrito}>
      <View style={styles.inicio}>
        <Image style={styles.imagenLista} source={{ uri: item.imagen }} />
        <View>
          <Text style={styles.nombre}>{item.nombre}</Text>
          <Text style={styles.cantidad}>x {item.qty}</Text>
        </View>
      </View>
      <View style={styles.final}>
        <Text style={styles.precio}>${Number(item.precio) * item.qty}</Text>
        <Pressable style={styles.sacar} onPress={() => eliminar(item)}>
          <Text style={styles.sacarTexto}>X</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  itemCarrito: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  inicio: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  final: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  imagenLista: { width: 56, height: 56, borderRadius: 8 },
  nombre: { fontSize: 16, fontWeight: 'bold' },
  cantidad: { fontSize: 18 },
  precio: { fontSize: 20 },
  sacar: { padding: 8, borderRadius: 100 },
  sacarTexto: { color: 'red', fontSize: 28 },
});
