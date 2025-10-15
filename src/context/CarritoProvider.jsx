import { createContext, useContext, useState } from "react";
import { useCartContext } from "./useCartContext";
import { CartContext } from "./CartContext";

export const useCarrito = () => useCartContext();

export const CarritoProvider = ({ children }) => {
    const [carrito, setCarrito] = useState([]);

    const agregarCarrito = (producto) => {
        setCarrito((prev) => {
            const existe = prev.find((item) => item.id === producto.id);

            if (!existe) {
                return [...prev, { ...producto, cantidad: 1 }];
            }
            console.log("Producto agregado: " + producto.name)
            return prev;
        });
    };

    const vaciarCarrito = () => {
        setCarrito([]);
    }

    const eliminarProducto = (product) => {
        setCarrito((prev) => prev.filter((item) => item.id !== product.id));
    }

    const totalProductos = carrito.reduce((total, item) => total + item.cantidad, 0);

    return (
        <CartContext.Provider value={{ carrito, agregarCarrito, vaciarCarrito, eliminarProducto, totalProductos}}>
            {children}
        </CartContext.Provider>
    )
}