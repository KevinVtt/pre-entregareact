import { useCartContext } from "../../context/useCartContext";
import { ProductList } from "../ProductList/ProductList"

export const Carrito = () =>{

    const {carrito} = useCartContext();

    return (
        <>
            <ProductList products={carrito} tipo="carrito" mostrarCarrito={true}/>
        </>
    )

}