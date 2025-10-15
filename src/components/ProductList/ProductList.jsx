import './ProductList.css';
import { Link } from 'react-router-dom';
import { Product } from '../Product/Product';
import { Boton } from '../Boton/Boton';
import { useCartContext } from '../../context/useCartContext';

export const ProductList = ({ products = [], tipo = "catalogo" }) => {
    const { agregarCarrito, eliminarProducto } = useCartContext();
    const handleAction = tipo === "catalogo" ? agregarCarrito : eliminarProducto;
    const botonText = tipo === "catalogo" ? "Agregar al Carrito" : "Eliminar";
    const stringBotonEliminar = botonText === "Eliminar";

    return (
        <div className="ecommerce-layout">
            {products.length > 0 ? (
                products.map((prod) => (
                    <section className="product-area" key={prod.id}>
                        <Link to={`/productos/${prod.id}`} className="product-link">
                            <Product {...prod} type={"compras"} />
                        </Link>
                        <div className="button-container">

                            <Boton
                                onclick={() => handleAction(prod)}
                                text={botonText}
                                color={stringBotonEliminar ? "red" : "green"}
                            />
                        </div>
                    </section>
                ))
            ) : (
                <p className="loading-message">
                    {stringBotonEliminar ? "No hay productos en el carrito" : "No hay productos para mostrar"}
                </p>
            )}
        </div>
    );
};
