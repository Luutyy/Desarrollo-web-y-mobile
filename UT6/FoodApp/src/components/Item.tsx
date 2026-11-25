import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function Item({ item, onAgregar, onSacar }: any) {
  const stock = item.stockDisponible;

  return (
    <View style={styles.item}>
      <View>
        <Image style={[styles.imagen, stock === 0 && { opacity: 0.5 }]} source={{ uri: item.imagen }} />
        {stock === 0 && (
          <View style={styles.centro}>
            <Text style={styles.agotado}>No stock</Text>
          </View>
        )}
      </View>

      <View style={styles.fila}>
        <View style={{ flex: 1 }}>
          <Text style={styles.nombre}>{item.nombre}</Text>
          <Text style={styles.precio}>${item.precio}</Text>
        </View>

        <View style={styles.botonesStock}>
          <View>
            <Pressable
              style={[styles.boton, styles.arriba]}
              onPress={() => onAgregar(item)}
              disabled={stock <= 0}
            >
              <Text style={styles.flecha}>⬆️</Text>
            </Pressable>
            <Pressable style={[styles.boton, styles.abajo]} onPress={() => onSacar(item)}>
              <Text style={styles.flecha}>⬇️</Text>
            </Pressable>
          </View>
          <View style={[styles.stock, stock === 0 && styles.stockAgotado]}>
            <Text style={styles.stockTexto}>{stock}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 40,
    backgroundColor: '#eee',
    padding: 8,
    marginBottom: 10,
  },
  imagen: { width: '100%', height: 200, borderRadius: 32 },
  centro: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, justifyContent: 'center', alignItems: 'center' },
  agotado: { fontSize: 24, opacity: 0.8 },
  fila: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  nombre: { fontSize: 18, fontWeight: 'bold' },
  precio: { fontSize: 16 },
  botonesStock: { flexDirection: 'row', alignItems: 'stretch' },
  boton: { borderWidth: 1, borderColor: 'black', paddingHorizontal: 8, paddingVertical: 4, alignItems: 'center' },
  arriba: { borderTopLeftRadius: 6, borderTopRightRadius: 6, backgroundColor: '#5c5a' },
  abajo: { borderBottomLeftRadius: 6, borderBottomRightRadius: 6, backgroundColor: '#c55a' },
  flecha: { fontSize: 16 },
  stock: {
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 50,
    backgroundColor: '#cfc',
    paddingHorizontal: 12,
    marginLeft: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stockAgotado: { backgroundColor: '#fcc' },
  stockTexto: { fontSize: 18 },
});
