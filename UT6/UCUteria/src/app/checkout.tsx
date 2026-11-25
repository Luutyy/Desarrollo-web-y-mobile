import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, ScrollView, Text, TextInput } from 'react-native';
import { useCart } from '../CartContext';

const metodos = ['Efectivo', 'Tarjeta', 'Transferencia'];

export default function Checkout() {
  const router = useRouter();
  const { clear, total } = useCart();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [pago, setPago] = useState('');
  const [terminos, setTerminos] = useState(false);
  const [errores, setErrores] = useState<string[]>([]);

  const enviar = () => {
    const lista: string[] = [];
    if (nombre.trim() === '') lista.push('El nombre es obligatorio');
    if (!/^\S+@\S+\.\S+$/.test(email)) lista.push('Email inválido');
    if (!/^\d+$/.test(telefono)) lista.push('El teléfono debe ser numérico');
    if (direccion.trim() === '') lista.push('La dirección es obligatoria');
    if (pago === '') lista.push('Elegí un método de pago');
    if (!terminos) lista.push('Debés aceptar los términos');
    setErrores(lista);

    if (lista.length === 0) {
      Alert.alert('¡Pedido confirmado!', `Total: $${total.toFixed(2)}`, [
        {
          text: 'OK',
          onPress: () => {
            clear();
            router.dismissAll();
            router.navigate('/');
          },
        },
      ]);
    }
  };

  const input = { borderWidth: 1, padding: 8, marginBottom: 8 };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} style={input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={input} />
      <TextInput placeholder="Teléfono" value={telefono} onChangeText={setTelefono} keyboardType="phone-pad" style={input} />
      <TextInput placeholder="Dirección" value={direccion} onChangeText={setDireccion} style={input} />

      <Text style={{ fontWeight: 'bold', marginVertical: 6 }}>Método de pago</Text>
      {metodos.map((m) => (
        <Text key={m} onPress={() => setPago(m)} style={{ fontSize: 16, paddingVertical: 4 }}>
          {pago === m ? '◉' : '○'} {m}
        </Text>
      ))}

      <Text onPress={() => setTerminos(!terminos)} style={{ fontSize: 16, marginVertical: 12 }}>
        {terminos ? '☑' : '☐'} Acepto los términos
      </Text>

      {errores.map((e) => (
        <Text key={e} style={{ color: 'red' }}>{e}</Text>
      ))}

      <Button title="Confirmar pedido" onPress={enviar} />
    </ScrollView>
  );
}
