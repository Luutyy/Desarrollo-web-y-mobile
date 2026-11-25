import { createContext, ReactNode, useContext, useState } from 'react';

const CartContext = createContext<any>(null);
export const useCart = () => useContext(CartContext);

// Mismo estado y funciones que App.js de la web.
// Ojo: en el backend "cantidad" es el STOCK del menú; la cantidad en el carrito es "qty".
export function CartProvider({ children }: { children: ReactNode }) {
  const [carrito, setCarrito] = useState<any[]>([]);

  function agregar(menu: any) {
    setCarrito((anterior) => {
      const existe = anterior.find((p) => p.id === menu.id);
      const qtyActual = existe ? existe.qty : 0;

      if (qtyActual >= menu.cantidad) return anterior; // no hay stock

      if (existe) {
        return anterior.map((i) => (i.id === menu.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...anterior, { ...menu, qty: 1 }];
    });
  }

  function sacar(menu: any) {
    setCarrito((anterior) =>
      anterior
        .map((i) => (i.id === menu.id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0),
    );
  }

  function eliminar(menu: any) {
    setCarrito((anterior) => anterior.filter((i) => i.id !== menu.id));
  }

  function vaciar() {
    setCarrito([]);
  }

  const total = carrito.reduce((acc, i) => acc + Number(i.precio) * i.qty, 0);
  const cantidadTotal = carrito.reduce((acc, i) => acc + i.qty, 0);

  return (
    <CartContext.Provider value={{ carrito, agregar, sacar, eliminar, vaciar, total, cantidadTotal }}>
      {children}
    </CartContext.Provider>
  );
}
