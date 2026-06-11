import { createContext, useContext, useState } from 'react';

const CarritoContext = createContext();

export function CarritoProvider({ children }) {
  const [items, setItems] = useState([]);
  const [abierto, setAbierto] = useState(false);

  const agregar = (item, cantidad = 1) => {
    let exito = true;
    setItems(prev => {
      const existe = prev.find(i => i.id === item.id && i.tipo === item.tipo);
      if (existe) {
        const nuevaCantidad = existe.cantidad + cantidad;
        const maxStock = item.stock ?? 9999;
        if (nuevaCantidad > maxStock) { exito = false; return prev; }
        return prev.map(i => i.id === item.id && i.tipo === item.tipo
          ? { ...i, cantidad: nuevaCantidad }
          : i);
      }
      return [...prev, { ...item, cantidad }];
    });
    return exito;
  };

  const quitar = (id, tipo) => setItems(prev => prev.filter(i => !(i.id === id && i.tipo === tipo)));
  const vaciar = () => setItems([]);
  const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  return (
    <CarritoContext.Provider value={{ items, agregar, quitar, vaciar, total, abierto, setAbierto }}>
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() { return useContext(CarritoContext); }
