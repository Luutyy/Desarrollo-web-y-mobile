import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export const API_URL = 'http://10.0.2.2:3001';

const CartContext = createContext<any>(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<any[]>([]); 
  const [coupon, setCoupon] = useState('');
  const [loaded, setLoaded] = useState(false);

  // Cargar al iniciar
  useEffect(() => {
    AsyncStorage.getItem('cart').then((data) => {
      if (data) {
        const saved = JSON.parse(data);
        setItems(saved.items);
        setCoupon(saved.coupon);
      }
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem('cart', JSON.stringify({ items, coupon }));
  }, [items, coupon, loaded]);

  const add = (product: any) => {
    const existe = items.find((i) => i.id === product.id);
    if (existe) {
      setItems(items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i)));
    } else {
      setItems([...items, { ...product, qty: 1 }]);
    }
  };

  const changeQty = (id: string, delta: number) => {
    setItems(
      items
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  };

  const remove = (id: string) => setItems(items.filter((i) => i.id !== id));

  const clear = () => {
    setItems([]);
    setCoupon('');
  };

  const subtotal = items.reduce((suma, i) => suma + i.price * i.qty, 0);
  const descuento = coupon === 'DESC10' ? subtotal * 0.1 : 0;
  const iva = (subtotal - descuento) * 0.22;
  const envio = subtotal === 0 || subtotal >= 600 ? 0 : 120;
  const total = subtotal - descuento + iva + envio;
  const cantidad = items.reduce((suma, i) => suma + i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, coupon, setCoupon, add, changeQty, remove, clear, subtotal, descuento, iva, envio, total, cantidad }}
    >
      {children}
    </CartContext.Provider>
  );
}
